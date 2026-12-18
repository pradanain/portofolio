import type { Lang, LocalizedList, LocalizedText } from "@/types/portfolio";

export type CapabilityIcon = "code" | "terminal" | "database" | "mic";

export interface Capability {
  title: string;
  description: string;
  tags: string[];
  spanClass: string;
  icon: CapabilityIcon;
}

type CapabilityRecord = {
  title: LocalizedText;
  description: LocalizedText;
  tags: LocalizedList;
  spanClass: string;
  icon: CapabilityIcon;
};

const CAPABILITY_RECORDS: CapabilityRecord[] = [
  {
    title: {
      id: "Sistem Informasi & Aplikasi Web",
      en: "Web & Information Systems",
    },
    description: {
      id: "Aplikasi web end-to-end dengan alur kerja terstruktur, kontrol akses, dan arsitektur yang mudah dipelihara.",
      en: "End-to-end web applications with structured workflows, role-based access, and maintainable architecture.",
    },
    tags: {
      id: ["Next.js", "TypeScript", "React", "NestJS", "Laravel", "Tailwind CSS"],
      en: ["Next.js", "TypeScript", "React", "NestJS", "Laravel", "Tailwind CSS"],
    },
    spanClass: "md:col-span-7",
    icon: "code",
  },
  {
    title: {
      id: "Otomatisasi Workflow & Pengujian",
      en: "Workflow & Browser Automation",
    },
    description: {
      id: "Skrip otomatisasi, bot browser, dan utilitas desktop untuk memangkas pekerjaan input yang berulang.",
      en: "Repeatable automation scripts, browser bots, and desktop utilities that eliminate repetitive manual tasks.",
    },
    tags: {
      id: ["Playwright", "Selenium", "PyQt5", "Docker"],
      en: ["Playwright", "Selenium", "PyQt5", "Docker"],
    },
    spanClass: "md:col-span-5",
    icon: "terminal",
  },
  {
    title: {
      id: "Data Engineering & Dashboard",
      en: "Data Engineering & Dashboards",
    },
    description: {
      id: "Pipeline data yang rapi, pengolahan statistik, serta dashboard metrik untuk memantau capaian secara jelas.",
      en: "Clean ETL/ELT pipelines, statistical processing, and KPI dashboards for data-driven decisions.",
    },
    tags: {
      id: ["Python", "FastAPI", "PostgreSQL", "MySQL", "CKAN"],
      en: ["Python", "FastAPI", "PostgreSQL", "MySQL", "CKAN"],
    },
    spanClass: "md:col-span-5",
    icon: "database",
  },
  {
    title: {
      id: "Pembinaan & Komunikasi Teknis",
      en: "Technical Training & Advisory",
    },
    description: {
      id: "Pendampingan Statistik Sektoral lintas instansi, pelatihan teknis, dan penyampaian insight data agar mudah dipahami.",
      en: "Cross-agency sectoral statistics coaching, technical workshops, and clear communication of data insights.",
    },
    tags: {
      id: ["Public Speaking", "Statistik Sektoral", "Mentoring"],
      en: ["Public Speaking", "Sectoral Statistics", "Mentoring"],
    },
    spanClass: "md:col-span-7",
    icon: "mic",
  },
];

export function getCapabilities(lang: Lang): Capability[] {
  return CAPABILITY_RECORDS.map((item) => ({
    title: item.title[lang],
    description: item.description[lang],
    tags: item.tags[lang],
    spanClass: item.spanClass,
    icon: item.icon,
  }));
}
