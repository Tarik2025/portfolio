// Adds the LinkedIn Learning certificates to the database. Safe to run twice.
// Preview: node dist/add-linkedin-certs.js      Write: node dist/add-linkedin-certs.js --apply
require("dotenv").config({ path: process.env.ENV_FILE });
const { neon } = require("@neondatabase/serverless");
const { certifications } = require("@portfolio/common/data");

interface Cert { title: string; issuer: string; summary: string; verificationHref?: string; skills: readonly string[] }

async function main() {
  const sql = neon(process.env.DATABASE_URL);
  const rows: { title: string; order: number }[] = await sql`SELECT title, "order" FROM "Certification"`;
  const have = new Set(rows.map((row) => row.title.toLowerCase()));
  const missing = (certifications as Cert[]).filter((cert) => cert.issuer === "LinkedIn Learning" && !have.has(cert.title.toLowerCase()));
  console.log(`In database: ${rows.length}. To add: ${missing.length}`);
  let order = Math.max(0, ...rows.map((row) => row.order));
  for (const cert of missing) {
    console.log(` + ${cert.title}`);
    if (process.argv.includes("--apply")) {
      await sql`INSERT INTO "Certification" (title, issuer, image, points, tools, "order")
        VALUES (${cert.title}, ${cert.issuer}, ${cert.verificationHref}, ${[cert.summary]}, ${cert.skills.join(", ")}, ${++order})`;
    }
  }
}

main().catch((error) => { console.error("Failed:", error.message); process.exit(1); });
