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
      id: "Aplikasi Web",
      en: "Web Applications",
    },
    description: {
      id: "Membangun aplikasi web secara menyeluruh dari antarmuka, database, API, hingga deployment ke server. Cakupannya meliputi operasional kantor harian, kegiatan nasional seperti sensus, hingga pengembangan portal data daerah.",
      en: "Building web applications from UI, database, and APIs through to server deployment, covering daily office operations, national censuses, and regional data portals.",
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
      id: "Otomatisasi & Self-Hosting",
      en: "Automation & Self-Hosting",
    },
    description: {
      id: "Membuat skrip otomatisasi browser dan aplikasi desktop untuk memangkas pekerjaan input berulang. Selain itu, saya juga mengelola server sendiri untuk menjalankan proyek instansi, organisasi, maupun pribadi.",
      en: "Creating browser automation scripts and desktop apps to cut repetitive data entry, while managing servers to run agency, organizational, and personal projects.",
    },
    tags: {
      id: ["Playwright", "Selenium", "PyQt5", "Docker", "Linux", "Traefik", "Cloudflare Tunnel"],
      en: ["Playwright", "Selenium", "PyQt5", "Docker", "Linux", "Traefik", "Cloudflare Tunnel"],
    },
    spanClass: "md:col-span-5",
    icon: "terminal",
  },
  {
    title: {
      id: "Data & Dashboard",
      en: "Data & Dashboards",
    },
    description: {
      id: "Mengolah data mentah menjadi dashboard yang mudah dipahami untuk kebutuhan laporan dan analisis, memantau progres lapangan, mendeteksi anomali, hingga diseminasi data.",
      en: "Turning raw data into clear dashboards for reporting and analysis, tracking field progress, detecting anomalies, and supporting data dissemination.",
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
      id: "Pelatihan & Pendampingan",
      en: "Training & Mentoring",
    },
    description: {
      id: "Mengajar petugas lapangan pada kegiatan survei maupun sensus, mendampingi instansi daerah dalam statistik sektoral, serta membantu desa mengenal dan mengelola data statistik.",
      en: "Teaching field officers for local surveys and censuses, assisting regional agencies with sectoral statistics, and helping villages understand and manage statistical data.",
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
