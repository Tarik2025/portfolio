import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

// AES-256-GCM for personal data stored in the database. Stored form: enc:v1:iv:tag:data.
// Without DATA_ENCRYPTION_KEY values are stored as sent, so the contact form keeps working.
const PREFIX = "enc:v1:";
const secret = process.env.DATA_ENCRYPTION_KEY;
const key = secret ? createHash("sha256").update(secret).digest() : null;
if (!key) console.warn("DATA_ENCRYPTION_KEY is not set: contact messages are NOT encrypted.");

function encrypt(text: string): string {
  if (!key) return text;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const data = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return PREFIX + [iv, cipher.getAuthTag(), data].map((part) => part.toString("base64")).join(":");
}

// Older plain-text rows are returned unchanged.
function decrypt(value: string): string {
  if (!value.startsWith(PREFIX)) return value;
  try {
    const [iv, tag, data] = value.slice(PREFIX.length).split(":").map((part) => Buffer.from(part, "base64"));
    const decipher = createDecipheriv("aes-256-gcm", key!, iv, { authTagLength: 16 });
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return "[cannot decrypt: check DATA_ENCRYPTION_KEY]";
  }
}

module.exports = { encrypt, decrypt };
