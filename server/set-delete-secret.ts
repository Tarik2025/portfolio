// Run once: node dist/set-delete-secret.js  (type the values; they are not saved in any file)
require("dotenv").config({ path: process.env.ENV_FILE });
const { createInterface } = require("node:readline/promises");
const { neon } = require("@neondatabase/serverless");
const { encodeSecret } = require("./secret-code");
const { encrypt } = require("./field-crypto");

async function main() {
  if (!process.env.DATA_ENCRYPTION_KEY) throw new Error("Set DATA_ENCRYPTION_KEY first (the same value as in Render).");
  const input = createInterface({ input: process.stdin, output: process.stdout });
  const password = await input.question("Secret password: ");
  const question = await input.question("Secret question: ");
  const answer = (await input.question("Answer: ")).trim().toLowerCase();
  input.close();
  if (!password || !question || !answer) throw new Error("All three values are required.");

  const sql = neon(process.env.DATABASE_URL);
  await sql`CREATE TABLE IF NOT EXISTS "DeleteSecret" (id INT PRIMARY KEY, question TEXT NOT NULL, password TEXT NOT NULL, answer TEXT NOT NULL)`;
  await sql`INSERT INTO "DeleteSecret" (id, question, password, answer) VALUES (1, ${question}, ${encrypt(encodeSecret(password))}, ${encrypt(encodeSecret(answer))})
    ON CONFLICT (id) DO UPDATE SET question = EXCLUDED.question, password = EXCLUDED.password, answer = EXCLUDED.answer`;
  console.log("Saved.");
}

main().catch((error) => { console.error("Failed:", error.message); process.exit(1); });
