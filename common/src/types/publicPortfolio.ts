export interface HomeContent {
  id?: string;
  greeting: string;
  typingText: string;
  subtitle: string;
  description: string;
  profileImage: string;
}

export interface ProjectRecord {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  skills: string;
  githubUrl: string;
  liveUrl: string;
  order: number;
}

export interface SkillRecord {
  id: string;
  category: string;
  icon: string;
  items: string[];
  order: number;
}

export interface EducationRecord {
  id: string;
  school: string;
  degree: string;
  period: string;
  cgpa: string;
  logo: string;
  image: string;
  highlights: string[];
  coursework: string[];
  order: number;
}

export interface InternshipRecord {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  logo: string;
  points: string[];
  skills: string[];
  certificate: string;
  order: number;
}

export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  image: string;
  points: string[];
  tools: string;
  order: number;
}

export interface AchievementRecord {
  id: string;
  text: string;
  order: number;
}

export interface SearchResult {
  type: string;
  title: string;
  desc: string;
  link: string;
}

export interface SearchResponse {
  results: SearchResult[];
  source: "graphql" | "rest" | "local" | "none";
}

export interface HomeSearchData {
  projects: ProjectRecord[];
  skills: SkillRecord[];
  education: EducationRecord[];
  internships: InternshipRecord[];
  certifications: CertificationRecord[];
}
