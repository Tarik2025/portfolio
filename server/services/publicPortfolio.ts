import type { NeonQueryFunction } from "@neondatabase/serverless";
import { SEARCH_CATEGORIES } from "@portfolio/common";
import type { SearchResult } from "@portfolio/common";

const sql = require("../db") as NeonQueryFunction<false, false>;

export type PublicPortfolioRow = Record<string, unknown>;

function getStringField(row: PublicPortfolioRow, field: string): string {
  const value = row[field];
  if (typeof value !== "string") {
    throw new Error("Search result contained an invalid field.");
  }
  return value;
}

export async function getHomeContent(): Promise<PublicPortfolioRow | null> {
  const rows: PublicPortfolioRow[] = await sql`SELECT * FROM "HomeContent" LIMIT 1`;
  return rows[0] ?? null;
}

export async function getProjects(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Project" ORDER BY "order" ASC, "createdAt" DESC`;
}

export async function getSkills(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Skill" ORDER BY "order" ASC`;
}

export async function getEducation(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Education" ORDER BY "order" ASC`;
}

export async function getInternships(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Internship" ORDER BY "order" ASC`;
}

export async function getCertifications(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Certification" ORDER BY "order" ASC`;
}

export async function getAchievements(): Promise<PublicPortfolioRow[]> {
  return sql`SELECT * FROM "Achievement" ORDER BY "order" ASC`;
}

export async function searchPublicPortfolio(query: string, limit: number): Promise<SearchResult[]> {
  const escapedQuery = query.replace(/[!%_]/g, "!$&");
  const pattern = `%${escapedQuery}%`;

  const rows: PublicPortfolioRow[] = await sql`
    SELECT ${SEARCH_CATEGORIES.project} AS type, title, description AS desc, '/projects/' || id AS link,
      CASE WHEN title ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      "order" AS sort_order
    FROM "Project"
    WHERE title ILIKE ${pattern} ESCAPE '!'
      OR description ILIKE ${pattern} ESCAPE '!'
      OR skills ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(tech, ' ') ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.skill} AS type, category AS title,
      COALESCE(array_to_string(items, ', '), '') AS desc, '/skills' AS link,
      CASE WHEN category ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      "order" AS sort_order
    FROM "Skill"
    WHERE category ILIKE ${pattern} ESCAPE '!'
      OR icon ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(items, ' ') ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.education} AS type, school AS title, degree AS desc, '/education' AS link,
      CASE WHEN school ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      "order" AS sort_order
    FROM "Education"
    WHERE school ILIKE ${pattern} ESCAPE '!'
      OR degree ILIKE ${pattern} ESCAPE '!'
      OR cgpa ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(highlights, ' ') ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(coursework, ' ') ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.experience} AS type, company || ' - ' || role AS title, description AS desc,
      '/experience/' || id AS link,
      CASE WHEN company ILIKE ${pattern} ESCAPE '!' OR role ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      "order" AS sort_order
    FROM "Internship"
    WHERE company ILIKE ${pattern} ESCAPE '!'
      OR role ILIKE ${pattern} ESCAPE '!'
      OR period ILIKE ${pattern} ESCAPE '!'
      OR description ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(points, ' ') ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(skills, ' ') ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.certification} AS type, title, issuer AS desc, '/certifications' AS link,
      CASE WHEN title ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      "order" AS sort_order
    FROM "Certification"
    WHERE title ILIKE ${pattern} ESCAPE '!'
      OR issuer ILIKE ${pattern} ESCAPE '!'
      OR image ILIKE ${pattern} ESCAPE '!'
      OR tools ILIKE ${pattern} ESCAPE '!'
      OR array_to_string(points, ' ') ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.achievement} AS type, text AS title, text AS desc, '/achievements' AS link,
      0 AS rank, "order" AS sort_order
    FROM "Achievement"
    WHERE text ILIKE ${pattern} ESCAPE '!'
    UNION ALL
    SELECT ${SEARCH_CATEGORIES.about} AS type, COALESCE(greeting, '') AS title,
      COALESCE(description, '') AS desc, '/' AS link,
      CASE WHEN greeting ILIKE ${pattern} ESCAPE '!' THEN 0 ELSE 1 END AS rank,
      0 AS sort_order
    FROM "HomeContent"
    WHERE greeting ILIKE ${pattern} ESCAPE '!'
      OR "typingText" ILIKE ${pattern} ESCAPE '!'
      OR subtitle ILIKE ${pattern} ESCAPE '!'
      OR description ILIKE ${pattern} ESCAPE '!'
    ORDER BY rank, sort_order, type, title
    LIMIT ${limit}
  `;

  return rows.map((row) => ({
    type: getStringField(row, "type"),
    title: getStringField(row, "title"),
    desc: getStringField(row, "desc"),
    link: getStringField(row, "link"),
  }));
}
