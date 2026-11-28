export type ThemeName = "morning" | "afternoon" | "night";

export interface Skill {
  slug: string;
  name: string;
  category: string;
  context?: string;
  usage?: string;
  projectSlugs: readonly string[];
  experienceSlugs: readonly string[];
  color: string;
}

export interface Experience {
  slug: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  contributions: readonly string[];
  stack: readonly string[];
  image: string;
  imageAlt: string;
  externalUrl?: string;
  companyOverview?: string;
  sourceLinks?: readonly { label: string; href: string }[];
}

export interface Project {
  slug: string;
  title: string;
  kind: "Personal project" | "Research project" | "Professional experience" | "Project";
  summary: string;
  problem: string;
  approach: readonly string[];
  results: readonly string[];
  lessons: readonly string[];
  stack: readonly string[];
  experienceSlugs: readonly string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Certification {
  id?: string;
  title: string;
  issuer: string;
  period?: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  verificationHref?: string;
  skills: readonly string[];
}

export interface Achievement {
  id?: string;
  value: number | null;
  suffix: string;
  label: string;
  detail: string;
}

export interface ContactResponse {
  success: boolean;
  msg: string;
}
