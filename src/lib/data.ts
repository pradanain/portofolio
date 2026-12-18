import { getEducation } from "@/data/education";
import { getExperiences } from "@/data/experience";
import { getOrganizations } from "@/data/organizations";
import { getProjects } from "@/data/projects";
import { getPublications } from "@/data/publications";
import { getSpeakingSessions } from "@/data/speaking";
import { getTrainings } from "@/data/trainings";
import type { Lang } from "@/types/portfolio";

export type { Lang } from "@/types/portfolio";

export function getLangFromUrl(url: URL): Lang {
  return url.pathname.includes("/en") ? "en" : "id";
}

export function getPortfolioData(lang: Lang) {
  const { projects, featuredProjects } = getProjects(lang);
  return {
    experiences: getExperiences(lang),
    projects,
    featuredProjects,
    education: getEducation(lang),
    organizations: getOrganizations(lang),
    publications: getPublications(lang),
    trainings: getTrainings(lang),
    speaking: getSpeakingSessions(lang),
  };
}
