import type { ImageMetadata } from "astro";
import type { Lang, LocalizedList, LocalizedText, Training } from "@/types/portfolio";

import logoDicoding from "@/assets/logos/logo-dicoding.webp";
import logoLaskarAi from "@/assets/logos/logo-laskar-ai.webp";
import logoGdsc from "@/assets/logos/logo-gdsc-itb.webp";
import logoCfds from "@/assets/logos/logo-cfds-progate.webp";
import logoBps from "@/assets/logos/logo-bps.webp";

type TrainingRecord = {
  provider: LocalizedText;
  program: LocalizedText;
  year: LocalizedText;
  skills: LocalizedList;
  logo: ImageMetadata;
  url?: string;
};

const TRAINING_RECORDS: TrainingRecord[] = [
  {
    provider: { id: "Laskar AI", en: "Laskar AI" },
    program: { id: "AI Engineer Path", en: "AI Engineer Path" },
    year: { id: "Feb 2025 - Jul 2025", en: "Feb 2025 - Jul 2025" },
    skills: {
      id: ["Machine Learning", "Data Science", "Python", "AI Engineering", "Data Visualization"],
      en: ["Machine Learning", "Data Science", "Python", "AI Engineering", "Data Visualization"],
    },
    logo: logoLaskarAi,
    url: "sertifikat/sertifikat-laskar-ai-engineer.pdf",
  },
  {
    provider: { id: "BPS Kabupaten Bulungan", en: "BPS Bulungan Regency" },
    program: { id: "Most Disciplined Officer (MDO)", en: "Most Disciplined Officer (MDO)" },
    year: { id: "2025", en: "2025" },
    skills: {
      id: ["Most Disciplined Officer", "Disiplin Kerja", "BPS Bulungan"],
      en: ["Most Disciplined Officer", "Work Discipline", "BPS Bulungan"],
    },
    logo: logoBps,
    url: "sertifikat/sertifikat-mdo-bps-bulungan-2025.pdf",
  },
  {
    provider: { id: "Dicoding", en: "Dicoding" },
    program: { id: "Learning Path Dicoding", en: "Dicoding Learning Path" },
    year: { id: "2022 - Sekarang", en: "2022 - Present" },
    skills: {
      id: ["Frontend", "Backend", "Data Science", "Machine Learning"],
      en: ["Frontend", "Backend", "Data Science", "Machine Learning"],
    },
    logo: logoDicoding,
    url: "https://www.linkedin.com/in/novanniindipradana/details/certifications/",
  },
  {
    provider: {
      id: "Google Developer Student Club (GDSC) ITB",
      en: "Google Developer Student Club (GDSC) ITB",
    },
    program: {
      id: "GDSC Institut Teknologi Bandung Bootcamp",
      en: "GDSC Institut Teknologi Bandung Bootcamp",
    },
    year: { id: "2021", en: "2021" },
    skills: {
      id: ["GIT", "Android", "Data Science"],
      en: ["GIT", "Android", "Data Science"],
    },
    logo: logoGdsc,
    url: "https://www.linkedin.com/in/novanniindipradana/details/certifications/",
  },
  {
    provider: {
      id: "Center for Digital Society (CfDS) UGM",
      en: "Center for Digital Society (CfDS) UGM",
    },
    program: {
      id: "CfDS Universitas Gadjah Mada x Progate Bootcamp",
      en: "CfDS Universitas Gadjah Mada x Progate Bootcamp",
    },
    year: { id: "2020", en: "2020" },
    skills: {
      id: ["Programming Fundamentals", "HTML", "CSS", "JavaScript"],
      en: ["Programming Fundamentals", "HTML", "CSS", "JavaScript"],
    },
    logo: logoCfds,
    url: "https://www.linkedin.com/in/novanniindipradana/details/certifications/",
  },
];

export function getTrainings(lang: Lang): Training[] {
  return TRAINING_RECORDS.map((item) => ({
    provider: item.provider[lang],
    program: item.program[lang],
    year: item.year[lang],
    skills: item.skills[lang],
    logo: item.logo,
    url: item.url,
  }));
}
