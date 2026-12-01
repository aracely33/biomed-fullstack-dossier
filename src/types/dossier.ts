export type Language = "es" | "en";
export interface ContactLink {
  id: "email" | "github" | "linkedin" | "location";
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}

export interface WorkPillar {
  id: "systems" | "ui" | "ownership";
  code: string;
  title: string;
  subtitle: string;
  description: string;
  proofPoints: string[];
}

export interface HowIWorkSectionData {
  eyebrow: string;
  heading: string;
  intro: string;
  pillars: WorkPillar[];
}


export interface IntroVideoConfig {
  buttonLabel: string;
  modalTitle: string;
  modalSubtitle: string;
  durationBadge: string;
  embedUrl: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface HeroSectionData {
  statusBadge: string;
  name: string;
  roleTitle: string;
  tagline: string;
  primaryCta: string;
  secondaryCta: string;
  copiedFeedback: string;
  copyTooltip: string;
  contacts: ContactLink[];
  introVideo: IntroVideoConfig;
}

export interface ProjectActionLink {
  label: string;
  href: string;
  type: "live" | "repo" | "architecture";
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  status: "shipped" | "live-mvp" | "building" | "blueprint";
  statusLabel: string;
  title: string;
  roleContext: string;
  problem: string;
  solution: string;
  architectureFlow?: string[];
  highlights: string[];
  stack: string[];
  links: ProjectActionLink[];
}

export interface CaseStudiesSectionData {
  eyebrow: string;
  heading: string;
  intro: string;
  architectureLabel: string;
  problemLabel: string;
  solutionLabel: string;
  projects: ProjectCaseStudy[];
}

export interface DossierContent {
  hero: HeroSectionData;
  howIWork: HowIWorkSectionData;
  caseStudies: CaseStudiesSectionData;
}