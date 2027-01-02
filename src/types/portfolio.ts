import type { ImageMetadata } from "astro";

export type Lang = "id" | "en";

export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "arrow-up"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "close"
  | "menu"
  | "eye"
  | "download"
  | "expand"
  | "gallery"
  | "image"
  | "mail"
  | "code"
  | "terminal"
  | "database"
  | "mic"
  | "graduation-cap"
  | "award"
  | "file-text"
  | "users"
  | "github"
  | "linkedin"
  | "whatsapp"
  | "x"
  | "instagram";

export type LocalizedText = Record<Lang, string>;

export type LocalizedList = Record<Lang, string[]>;

export type ProjectCategory = "Web" | "Data" | "Automation" | "Mobile" | "Infrastructure";

export type ProjectGalleryItem = {
  image: ImageMetadata;
  label: string;
};

export type Project = {
  title: string;
  description: string;
  impact?: string;
  year?: string;
  category: ProjectCategory;
  context?: string;
  access?: string;
  stack: string[];
  image?: ImageMetadata;
  gallery?: ProjectGalleryItem[];
  demoUrl?: string;
  repoUrl?: string;
};

export type Experience = {
  company: string;
  role: string;
  employmentType: string;
  period: string;
  startDate?: string;
  endDate?: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
  logo: ImageMetadata;
  certificateUrl?: string;
};

export type Education = {
  school: string;
  program: string;
  period: string;
  description: string;
  gpa?: string;
  logo: ImageMetadata;
  url?: string;
};

export type Training = {
  provider: string;
  program: string;
  year: string;
  skills: string[];
  logo: ImageMetadata;
  url?: string;
};

export type OrganizationExperience = {
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  skills: string[];
  logo: ImageMetadata;
};

export type Publication = {
  title: string;
  platform: string;
  year: string;
  link: string;
  certificateUrl?: string;
  summary?: string;
};

export type SpeakingSession = {
  title: string;
  role: string;
  organizer: string;
  period: string;
  location?: string;
  summary: string;
  topics: string[];
  photos?: ImageMetadata[];
  certificateUrl?: string;
  url?: string;
};
