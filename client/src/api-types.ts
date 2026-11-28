export type {
  AchievementRecord,
  CertificationRecord,
  EducationRecord,
  HomeContent,
  HomeSearchData,
  InternshipRecord,
  ProjectRecord,
  SearchResponse,
  SearchResult,
  SkillRecord,
} from "@portfolio/common";

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  msg?: string;
}

export interface ApiErrorResponse {
  success: boolean;
  msg?: string;
}

export interface ToastMessage {
  msg: string;
  type: "success" | "error";
}

export interface AdminRecord {
  id: string;
  name?: string;
  email?: string;
  message?: string;
  isRead?: boolean;
  createdAt?: string;
  title?: string;
  description?: string;
  image?: string;
  tech?: string[];
  skills?: string | string[];
  githubUrl?: string;
  liveUrl?: string;
  order?: number;
  category?: string;
  icon?: string;
  items?: string[];
  school?: string;
  degree?: string;
  period?: string;
  cgpa?: string;
  logo?: string;
  highlights?: string[];
  coursework?: string[];
  company?: string;
  role?: string;
  points?: string[];
  certificate?: string;
  issuer?: string;
  tools?: string;
  text?: string;
  greeting?: string;
  typingText?: string;
  subtitle?: string;
  profileImage?: string;
}

export type AdminFormValues = Omit<Partial<AdminRecord>, "id"> & { id?: string };

export interface LegacyMessageRecord {
  _id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}
