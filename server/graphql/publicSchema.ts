import { GraphQLError, buildSchema, type ValidationRule } from "graphql";
import { SEARCH_CONFIG } from "@portfolio/common";
import {
  getAchievements,
  getCertifications,
  getEducation,
  getHomeContent,
  getInternships,
  getProjects,
  getSkills,
  searchPublicPortfolio,
} from "../services/publicPortfolio";

const MAX_SEARCH_RESULTS = SEARCH_CONFIG.maxResults;

interface GraphQLContext {
  requestId: string;
}

interface SearchArguments {
  query: string;
  limit?: number | null;
}

function logReadFailure(field: string, requestId: string, error: unknown): void {
  const errorName = error instanceof Error ? error.name : "UnknownError";
  console.error(JSON.stringify({
    event: "graphql.public_read_failed",
    field,
    requestId,
    errorName,
  }));
}

function readSafely<T>(field: string, requestId: string, read: () => Promise<T>): Promise<T> {
  return read().catch((error: unknown) => {
    logReadFailure(field, requestId, error);
    throw new GraphQLError("Unable to load public portfolio data.", {
      extensions: { code: "INTERNAL_SERVER_ERROR" },
    });
  });
}

function validateSearchArguments({ query, limit }: SearchArguments): { query: string; limit: number } {
  const normalizedQuery = query.trim();
  const resultLimit = limit ?? MAX_SEARCH_RESULTS;

  if (
    normalizedQuery.length < SEARCH_CONFIG.minQueryLength
    || normalizedQuery.length > SEARCH_CONFIG.maxQueryLength
  ) {
    throw new GraphQLError(
      `Search terms must be between ${SEARCH_CONFIG.minQueryLength} and ${SEARCH_CONFIG.maxQueryLength} characters.`,
      {
      extensions: { code: "BAD_USER_INPUT" },
      },
    );
  }
  if (!Number.isInteger(resultLimit) || resultLimit < 1 || resultLimit > MAX_SEARCH_RESULTS) {
    throw new GraphQLError(
      `Search result limit must be between 1 and ${MAX_SEARCH_RESULTS}.`,
      { extensions: { code: "BAD_USER_INPUT" } },
    );
  }

  return { query: normalizedQuery, limit: resultLimit };
}

const MAX_SELECTED_FIELDS = 50;

const maxSelectedFieldsRule: ValidationRule = (context) => {
  let selectedFields = 0;

  return {
    Field(node) {
      selectedFields += 1;
      if (selectedFields === MAX_SELECTED_FIELDS + 1) {
        context.reportError(new GraphQLError("The request selects too many fields.", {
          nodes: node,
          extensions: { code: "QUERY_TOO_COMPLEX" },
        }));
      }
    },
  };
};

export const publicPortfolioSchema = buildSchema(`
  type Query {
    home: HomeContent
    projects: [ProjectRecord!]!
    skills: [SkillRecord!]!
    education: [EducationRecord!]!
    internships: [InternshipRecord!]!
    certifications: [CertificationRecord!]!
    achievements: [AchievementRecord!]!
    search(query: String!, limit: Int = 20): [SearchResult!]!
  }

  type HomeContent {
    id: ID!
    greeting: String!
    typingText: String!
    subtitle: String!
    description: String!
    profileImage: String!
  }

  type ProjectRecord {
    id: ID!
    title: String!
    description: String!
    image: String!
    tech: [String!]!
    skills: String!
    githubUrl: String!
    liveUrl: String!
    order: Int!
  }

  type SkillRecord {
    id: ID!
    category: String!
    icon: String!
    items: [String!]!
    order: Int!
  }

  type EducationRecord {
    id: ID!
    school: String!
    degree: String!
    period: String!
    cgpa: String!
    logo: String!
    image: String!
    highlights: [String!]!
    coursework: [String!]!
    order: Int!
  }

  type InternshipRecord {
    id: ID!
    company: String!
    role: String!
    period: String!
    description: String!
    logo: String!
    points: [String!]!
    skills: [String!]!
    certificate: String!
    order: Int!
  }

  type CertificationRecord {
    id: ID!
    title: String!
    issuer: String!
    image: String!
    points: [String!]!
    tools: String!
    order: Int!
  }

  type AchievementRecord {
    id: ID!
    text: String!
    order: Int!
  }

  type SearchResult {
    type: String!
    title: String!
    desc: String!
    link: String!
  }
`);

export const publicPortfolioRoot = {
  home: (_args: unknown, context: GraphQLContext) =>
    readSafely("home", context.requestId, getHomeContent),
  projects: (_args: unknown, context: GraphQLContext) =>
    readSafely("projects", context.requestId, getProjects),
  skills: (_args: unknown, context: GraphQLContext) =>
    readSafely("skills", context.requestId, getSkills),
  education: (_args: unknown, context: GraphQLContext) =>
    readSafely("education", context.requestId, getEducation),
  internships: (_args: unknown, context: GraphQLContext) =>
    readSafely("internships", context.requestId, getInternships),
  certifications: (_args: unknown, context: GraphQLContext) =>
    readSafely("certifications", context.requestId, getCertifications),
  achievements: (_args: unknown, context: GraphQLContext) =>
    readSafely("achievements", context.requestId, getAchievements),
  search: (args: SearchArguments, context: GraphQLContext) => {
    const validated = validateSearchArguments(args);
    return readSafely("search", context.requestId, () =>
      searchPublicPortfolio(validated.query, validated.limit));
  },
};

export const publicPortfolioValidationRules: readonly ValidationRule[] = [
  maxSelectedFieldsRule,
];
