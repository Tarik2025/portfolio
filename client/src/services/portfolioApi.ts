import api from "../api";
import { SEARCH_CATEGORIES, SEARCH_CONFIG } from "@portfolio/common";
import type {
  ApiResponse,
  AchievementRecord,
  CertificationRecord,
  EducationRecord,
  HomeContent,
  InternshipRecord,
  ProjectRecord,
  SearchResponse,
  SearchResult,
  SkillRecord,
} from "../api-types";
import type {
  Achievement,
  Certification,
  Experience,
  Project,
  Skill,
} from "../universal-portfolio/data/types";
import {
  fallbackAchievements,
  fallbackCertifications,
  fallbackEducation,
  fallbackExperiences,
  fallbackHomeContent,
  fallbackProjects,
  fallbackSkills,
} from "../universal-portfolio/data/apiFallbacks";

interface GraphQLResponse<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

interface GraphQLHomePayload {
  home: HomeContent | null;
}

interface GraphQLProjectsPayload {
  projects: ProjectRecord[];
}

interface GraphQLSkillsPayload {
  skills: SkillRecord[];
}

interface GraphQLEducationPayload {
  education: EducationRecord[];
}

interface GraphQLInternshipsPayload {
  internships: InternshipRecord[];
}

interface GraphQLCertificationsPayload {
  certifications: CertificationRecord[];
}

interface GraphQLAchievementsPayload {
  achievements: AchievementRecord[];
}

interface GraphQLSearchPayload {
  search: SearchResult[];
}

interface SearchDocument {
  result: SearchResult;
  searchableText: string;
}

const skillColors = [
  "#3b82f6",
  "#2563eb",
  "#eab308",
  "#65a30d",
  "#c026d3",
  "#16a34a",
  "#ea580c",
  "#0284c7",
];

async function getData<T>(path: string, label: string): Promise<T> {
  const response = await api.get<ApiResponse<T>>(path);
  if (!response.data.success || response.data.data === undefined) {
    throw new Error(response.data.msg || `Unable to load ${label}.`);
  }
  return response.data.data;
}

async function getGraphQLField<TResponse extends object, TField extends keyof TResponse>(
  query: string,
  field: TField,
  variables?: Record<string, unknown>,
): Promise<TResponse[TField]> {
  const response = await api.post<GraphQLResponse<TResponse>>(
    "/graphql",
    { query, variables },
    { timeout: SEARCH_CONFIG.graphqlTimeoutMs },
  );
  const payload = response.data.data;

  if (response.data.errors?.length || payload === undefined || payload === null || !(field in payload)) {
    throw new Error("GraphQL request failed.");
  }
  return payload[field];
}

async function graphqlThenRest<TResponse extends object, TField extends keyof TResponse>(
  query: string,
  field: TField,
  rest: () => Promise<TResponse[TField]>,
): Promise<TResponse[TField]> {
  try {
    return await getGraphQLField<TResponse, TField>(query, field);
  } catch {
    return rest();
  }
}

export function getHomeContent(): Promise<HomeContent | null> {
  return graphqlThenRest<GraphQLHomePayload, "home">(
    "query PortfolioHome { home { id greeting typingText subtitle description profileImage } }",
    "home",
    () => getData<HomeContent | null>("/api/home", "home content"),
  );
}

export async function getSkills(): Promise<Skill[]> {
  const records = await graphqlThenRest<GraphQLSkillsPayload, "skills">(
    "query PortfolioSkills { skills { id category icon items order } }",
    "skills",
    () => getData<SkillRecord[]>("/api/skills", "skills"),
  );
  return records.flatMap((record) =>
    record.items.map((name, index) => ({
      slug: `${record.id}-${index}`,
      name,
      category: record.category,
      projectSlugs: [],
      experienceSlugs: [],
      color: skillColors[index % skillColors.length] ?? "#3b82f6",
    })),
  );
}

export async function getProjects(): Promise<Project[]> {
  const records = await graphqlThenRest<GraphQLProjectsPayload, "projects">(
    "query PortfolioProjects { projects { id title description image tech skills githubUrl liveUrl order } }",
    "projects",
    () => getData<ProjectRecord[]>("/api/projects", "projects"),
  );
  return records.map((record) => ({
    slug: record.id,
    title: record.title,
    kind: "Project",
    summary: record.description,
    problem: record.description,
    approach: [],
    results: [],
    lessons: [],
    stack: record.tech,
    experienceSlugs: [],
    image: record.image,
    imageAlt: record.title,
    githubUrl: record.githubUrl || undefined,
    liveUrl: record.liveUrl || undefined,
  }));
}

export async function getExperiences(): Promise<Experience[]> {
  const records = await graphqlThenRest<GraphQLInternshipsPayload, "internships">(
    "query PortfolioInternships { internships { id company role period description logo points skills certificate order } }",
    "internships",
    () => getData<InternshipRecord[]>("/api/internships", "experience"),
  );
  return records.map((record) => ({
    slug: record.id,
    company: record.company,
    role: record.role,
    period: record.period,
    summary: record.description,
    contributions: record.points,
    stack: record.skills,
    image: record.logo,
    imageAlt: record.company,
  }));
}

export function getEducation(): Promise<EducationRecord[]> {
  return graphqlThenRest<GraphQLEducationPayload, "education">(
    "query PortfolioEducation { education { id school degree period cgpa logo image highlights coursework order } }",
    "education",
    () => getData<EducationRecord[]>("/api/education", "education"),
  );
}

interface CertificationResponse {
  certifications: CertificationRecord[];
  achievements: AchievementRecord[];
}

async function getCertificationResponse(): Promise<CertificationResponse> {
  return getData("/api/certifications", "certifications");
}

export async function getCertifications(): Promise<Certification[]> {
  const certifications = await graphqlThenRest<GraphQLCertificationsPayload, "certifications">(
    "query PortfolioCertifications { certifications { id title issuer image points tools order } }",
    "certifications",
    async () => (await getCertificationResponse()).certifications,
  );
  return certifications.map((record) => ({
    id: record.id,
    title: record.title,
    issuer: record.issuer,
    summary: record.points.join(" "),
    // A PDF cannot be shown in an <img>; it is opened through verificationHref instead.
    image: record.image && !record.image.toLowerCase().endsWith(".pdf") ? record.image : undefined,
    imageAlt: record.title,
    verificationHref: record.image || undefined,
    skills: record.tools
      ? record.tools.split(",").map((tool) => tool.trim()).filter(Boolean)
      : [],
  }));
}

export async function getAchievements(): Promise<Achievement[]> {
  const achievements = await graphqlThenRest<GraphQLAchievementsPayload, "achievements">(
    "query PortfolioAchievements { achievements { id text order } }",
    "achievements",
    async () => (await getCertificationResponse()).achievements,
  );
  return achievements.map((record) => ({
    id: record.id,
    value: null,
    suffix: "",
    label: record.text,
    detail: "",
  }));
}

function createSearchDocument(
  type: string,
  title: string,
  desc: string,
  link: string,
  searchableFields: readonly string[],
): SearchDocument {
  return {
    result: { type, title, desc, link },
    searchableText: [title, desc, ...searchableFields].join(" ").toLocaleLowerCase(),
  };
}

function matchingResults(query: string, documents: readonly SearchDocument[]): SearchResult[] {
  const normalizedQuery = query.toLocaleLowerCase();
  return documents
    .filter((document) => document.searchableText.includes(normalizedQuery))
    .slice(0, SEARCH_CONFIG.maxResults)
    .map((document) => document.result);
}

function searchLocalPortfolio(query: string): SearchResult[] {
  const documents = [
    createSearchDocument(SEARCH_CATEGORIES.about, fallbackHomeContent.greeting, fallbackHomeContent.description, "/", [
      fallbackHomeContent.typingText,
      fallbackHomeContent.subtitle,
    ]),
    ...fallbackProjects.map((project) =>
      createSearchDocument(SEARCH_CATEGORIES.project, project.title, project.summary, `/projects/${project.slug}`, [
        project.problem,
        ...project.approach,
        ...project.results,
        ...project.lessons,
        ...project.stack,
      ]),
    ),
    ...fallbackSkills.map((skill) =>
      createSearchDocument(SEARCH_CATEGORIES.skill, skill.name, skill.category, "/skills", [
        skill.context ?? "",
        skill.usage ?? "",
      ]),
    ),
    ...fallbackEducation.map((education) =>
      createSearchDocument(SEARCH_CATEGORIES.education, education.school, education.degree, "/education", [
        education.period,
        education.cgpa,
        ...education.highlights,
        ...education.coursework,
      ]),
    ),
    ...fallbackExperiences.map((experience) =>
      createSearchDocument(
        SEARCH_CATEGORIES.experience,
        `${experience.company} - ${experience.role}`,
        experience.summary,
        `/experience/${experience.slug}`,
        [experience.period, ...experience.contributions, ...experience.stack],
      ),
    ),
    ...fallbackCertifications.map((certification) =>
      createSearchDocument(SEARCH_CATEGORIES.certification, certification.title, certification.issuer, "/certifications", [
        certification.summary,
        ...certification.skills,
      ]),
    ),
    ...fallbackAchievements.map((achievement) =>
      createSearchDocument(SEARCH_CATEGORIES.achievement, achievement.label, achievement.detail, "/achievements", []),
    ),
  ];

  return matchingResults(query, documents);
}

async function loadRestSearchDocuments<T>(
  path: string,
  label: string,
  fallback: () => T,
  toDocuments: (data: T) => SearchDocument[],
): Promise<{ documents: SearchDocument[]; usedLocalFallback: boolean }> {
  try {
    return {
      documents: toDocuments(await getData<T>(path, label)),
      usedLocalFallback: false,
    };
  } catch {
    return {
      documents: toDocuments(fallback()),
      usedLocalFallback: true,
    };
  }
}

function projectSearchDocuments(records: ProjectRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(SEARCH_CATEGORIES.project, record.title, record.description, `/projects/${record.id}`, [
      ...record.tech,
      record.skills,
    ]),
  );
}

function skillSearchDocuments(records: SkillRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(SEARCH_CATEGORIES.skill, record.category, record.items.join(", "), "/skills", [
      record.icon,
      ...record.items,
    ]),
  );
}

function educationSearchDocuments(records: EducationRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(SEARCH_CATEGORIES.education, record.school, record.degree, "/education", [
      record.period,
      record.cgpa,
      ...record.highlights,
      ...record.coursework,
    ]),
  );
}

function internshipSearchDocuments(records: InternshipRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(
      SEARCH_CATEGORIES.experience,
      `${record.company} - ${record.role}`,
      record.description,
      `/experience/${record.id}`,
      [record.period, ...record.points, ...record.skills],
    ),
  );
}

function certificationSearchDocuments(records: CertificationRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(SEARCH_CATEGORIES.certification, record.title, record.issuer, "/certifications", [
      record.image,
      record.tools,
      ...record.points,
    ]),
  );
}

function achievementSearchDocuments(records: AchievementRecord[]): SearchDocument[] {
  return records.map((record) =>
    createSearchDocument(SEARCH_CATEGORIES.achievement, record.text, record.text, "/achievements", []),
  );
}

export async function searchPortfolio(query: string): Promise<SearchResponse> {
  const normalizedQuery = query.trim();
  if (normalizedQuery.length < SEARCH_CONFIG.minQueryLength) {
    return { results: [], source: "none" };
  }
  if (normalizedQuery.length > SEARCH_CONFIG.maxQueryLength) {
    throw new Error(`Search terms must be no more than ${SEARCH_CONFIG.maxQueryLength} characters.`);
  }

  try {
    const results = await getGraphQLField<GraphQLSearchPayload, "search">(
      "query PortfolioSearch($query: String!, $limit: Int!) { search(query: $query, limit: $limit) { type title desc link } }",
      "search",
      { query: normalizedQuery, limit: SEARCH_CONFIG.maxResults },
    );
    return { results, source: "graphql" };
  } catch {
    const [home, projects, skills, education, internships, certifications] = await Promise.all([
      loadRestSearchDocuments(
        "/api/home",
        "home content",
        () => fallbackHomeContent,
        (content) => content
          ? [createSearchDocument(SEARCH_CATEGORIES.about, content.greeting, content.description, "/", [
            content.typingText,
            content.subtitle,
          ])]
          : [],
      ),
      loadRestSearchDocuments(
        "/api/projects",
        "projects",
        () => fallbackProjects.map((project) => ({
          id: project.slug,
          title: project.title,
          description: project.summary,
          image: project.image,
          tech: [...project.stack],
          skills: "",
          githubUrl: "",
          liveUrl: "",
          order: 0,
        })),
        projectSearchDocuments,
      ),
      loadRestSearchDocuments(
        "/api/skills",
        "skills",
        () => fallbackSkills.reduce<SkillRecord[]>((records, skill) => {
          const record = records.find((item) => item.category === skill.category);
          if (record) {
            record.items.push(skill.name);
          } else {
            records.push({
              id: skill.slug,
              category: skill.category,
              icon: "",
              items: [skill.name],
              order: records.length,
            });
          }
          return records;
        }, []),
        skillSearchDocuments,
      ),
      loadRestSearchDocuments(
        "/api/education",
        "education",
        () => fallbackEducation,
        (records) => records.map((record) =>
          createSearchDocument(SEARCH_CATEGORIES.education, record.school, record.degree, "/education", [
            record.period,
            record.cgpa,
            ...record.highlights,
            ...record.coursework,
          ]),
        ),
      ),
      loadRestSearchDocuments(
        "/api/internships",
        "experience",
        () => fallbackExperiences.map((experience) => ({
          id: experience.slug,
          company: experience.company,
          role: experience.role,
          period: experience.period,
          description: experience.summary,
          logo: experience.image,
          points: [...experience.contributions],
          skills: [...experience.stack],
          certificate: "",
          order: 0,
        })),
        internshipSearchDocuments,
      ),
      (async () => {
        try {
          const response = await getCertificationResponse();
          return {
            documents: [
              ...certificationSearchDocuments(response.certifications),
              ...achievementSearchDocuments(response.achievements),
            ],
            usedLocalFallback: false,
          };
        } catch {
          return {
            documents: [
              ...certificationSearchDocuments(fallbackCertifications.map((certification) => ({
                id: certification.id ?? certification.title,
                title: certification.title,
                issuer: certification.issuer,
                image: certification.image ?? "",
                points: [certification.summary],
                tools: certification.skills.join(", "),
                order: 0,
              }))),
              ...achievementSearchDocuments(fallbackAchievements.map((achievement) => ({
                id: achievement.id ?? achievement.label,
                text: achievement.label,
                order: 0,
              }))),
            ],
            usedLocalFallback: true,
          };
        }
      })(),
    ]);

    const documents = [
      ...home.documents,
      ...projects.documents,
      ...skills.documents,
      ...education.documents,
      ...internships.documents,
      ...certifications.documents,
    ];
    const usedLocalFallback = [
      home,
      projects,
      skills,
      education,
      internships,
      certifications,
    ].some((result) => result.usedLocalFallback);

    return {
      results: matchingResults(normalizedQuery, documents),
      source: usedLocalFallback ? "local" : "rest",
    };
  }
}
