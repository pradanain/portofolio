import type { ImageMetadata } from "astro";
import type { Education, Lang, LocalizedText } from "@/types/portfolio";

import logoStis from "@/assets/logos/logo-stis.webp";
import logoSman from "@/assets/logos/logo-sman-1-kendal.webp";

type EducationRecord = {
  school: string;
  program: LocalizedText;
  period: string;
  description: LocalizedText;
  gpa?: LocalizedText;
  logo: ImageMetadata;
  url?: string;
};

const EDUCATION_RECORDS: EducationRecord[] = [
  {
    school: "Politeknik Statistika STIS",
    program: { id: "D-IV Komputasi Statistik", en: "D-IV Statistical Computing" },
    period: "2020 - 2024",
    description: {
      id: "Konsentrasi pada data engineering, statistik terapan, dan pengembangan aplikasi.",
      en: "Concentrated on data engineering, applied statistics, and application development.",
    },
    gpa: { id: "IPK: 3.71 (Cum Laude)", en: "GPA: 3.71 (Cum Laude)" },
    logo: logoStis,
  },
  {
    school: "SMA Negeri 1 Kendal",
    program: { id: "MIPA", en: "Science and Mathematics" },
    period: "2016 - 2019",
    description: {
      id: "Fokus pada matematika, sains, dan penguatan dasar analitis.",
      en: "Focused on mathematics, science, and strengthening analytical foundations.",
    },
    logo: logoSman,
  },
];

export function getEducation(lang: Lang): Education[] {
  return EDUCATION_RECORDS.map((item) => ({
    school: item.school,
    program: item.program[lang],
    period: item.period,
    description: item.description[lang],
    gpa: item.gpa?.[lang],
    logo: item.logo,
    url: item.url,
  }));
}
