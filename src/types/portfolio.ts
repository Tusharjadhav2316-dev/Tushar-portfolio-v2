export type ProjectStatus = "completed" | "ongoing" | "team";

export type ProjectCategory =
  | "AI"
  | "Full-Stack"
  | "Backend"
  | "Computer Vision"
  | "GenAI"
  | "Voice AI"
  | "Product"
  | "Software Craftsmanship";

export interface TechItem {
  name: string;
  purpose: string;
}

export interface ProjectDecision {
  decision: string;
  rationale: string;
}

export interface ProjectFeature {
  name: string;
  description: string;
  implemented: boolean;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface CompetitionInfo {
  name: string;
  placement: string;
  date: string;
  teamName: string;
  teamSize: number;
  mentorsCount: number;
  members: string[];
  mentors: string[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  targetUsers: string[];
  goals: string[];
  solution: string;
  myContribution: string;
  architectureSummary: string;
  architectureDiagram?: string;
  techStack: TechItem[];
  keyDecisions: ProjectDecision[];
  features: ProjectFeature[];
  customerCapabilities?: string[];
  adminCapabilities?: string[];
  databaseSchemaSummary?: string[];
  authSummary?: string[];
  transactionSafetyNotes?: string[];
  cancellationFlowNotes?: string[];
  testing?: string;
  challenges: ProjectChallenge[];
  results: string[];
  whatILearned: string[];
  relatedProjects: string[];
  competition?: CompetitionInfo;
  isOngoingPlaceholder?: boolean;
  plannedFocusAreas?: string[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  category: ProjectCategory[];
  status: ProjectStatus;
  statusLabel: string;
  githubUrl?: string;
  demoUrl?: string;
  stack: string[];
  highlights: string[];
  featured: boolean;
  priority: number;
  accentColor: string;
  previewSubtitle: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  id: string;
  category: string;
  evidenceLabel: string;
  skills: string[];
  subgroups?: { label: string; items: string[] }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: "contribution" | "training";
  period: string;
  location: string;
  duration?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  badge: string;
  shortOrgCode: string;
  repoUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  description: string;
  badge: string;
  type: "competition" | "participation" | "coordination";
  linkedProjectSlug?: string;
  externalUrl?: string;
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  cgpa: string;
  period: string;
  expectedGraduation: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  program?: string;
  date?: string;
  category: string;
  notes: string;
  shortIssuerCode: string;
  relevance: "high" | "medium";
}

export type DockItemIconName =
  | "Home"
  | "User"
  | "FolderOpen"
  | "Briefcase"
  | "Mail"
  | "Github"
  | "Linkedin"
  | "Send";

export interface DockItem {
  id: string;
  type: "nav" | "social";
  href: string;
  label: string;
  subtitle?: string;
  icon: DockItemIconName;
}

export interface ProfileData {
  name: string;
  initials: string;
  headline: string;
  subheadline: string;
  shortIntro: string;
  availability: string;
  location: string;
  expectedGraduation: string;
  email: string;
  hasPortrait: boolean;
  portraitUrl?: string;
  hasResume: boolean;
  resumeUrl?: string;
  aboutParagraphs: string[];
  philosophyQuote: string;
  targetRoles: string[];
}
