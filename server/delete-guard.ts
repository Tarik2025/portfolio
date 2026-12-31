import { timingSafeEqual, createHash } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

// Every delete needs the secret password and the answer to the secret question.
const sql = require("./db");
const { encodeSecret } = require("./secret-code");
const { decrypt } = require("./field-crypto");
// Stored as AES-256-GCM(encodeSecret(value)), so the database alone reveals nothing.
const matches = (input: string, stored: string) => same(encodeSecret(input), decrypt(stored));
const MAX_TRIES = 5;
const LOCK_MS = 15 * 60 * 1000;
let failures = { count: 0, last: 0 };

const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

async function readSecret() {
  const rows = await sql`SELECT question, password, answer FROM "DeleteSecret" WHERE id = 1`;
  return rows[0];
}

async function getDeleteQuestion(_req: Request, res: Response) {
  try {
    const secret = await readSecret();
    if (!secret) throw new Error("not set");
    res.json({ success: true, question: secret.question });
  } catch {
    res.status(503).json({ success: false, msg: "Delete is locked: the delete secret is not set up." });
  }
}

async function requireDeleteSecret(req: Request, res: Response, next: NextFunction) {
  if (failures.count >= MAX_TRIES && Date.now() - failures.last < LOCK_MS) {
    return res.status(429).json({ success: false, msg: "Too many wrong attempts. Delete is locked for 15 minutes." });
  }
  if (failures.count >= MAX_TRIES) failures = { count: 0, last: 0 };

  const password = String(req.body?.password ?? "");
  const answer = String(req.body?.answer ?? "").trim().toLowerCase();
  try {
    const secret = await readSecret();
    if (!secret || !process.env.DATA_ENCRYPTION_KEY) return res.status(503).json({ success: false, msg: "Delete is locked: the delete secret is not set up." });
    const passwordOk = matches(password, secret.password);
    const answerOk = matches(answer, secret.answer);
    if (!passwordOk || !answerOk) {
      failures = { count: failures.count + 1, last: Date.now() };
      return res.status(403).json({ success: false, msg: "Wrong password or answer." });
    }
  } catch {
    return res.status(503).json({ success: false, msg: "Could not check the delete secret." });
  }
  failures = { count: 0, last: 0 };
  next();
}

module.exports = { getDeleteQuestion, requireDeleteSecret };
