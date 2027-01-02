import type { ImageMetadata } from "astro";
import type { Experience, Lang, LocalizedList, LocalizedText } from "@/types/portfolio";

import logoBps from "@/assets/logos/logo-bps.webp";
import logoIclass from "@/assets/logos/logo-iclass.webp";
import logoPilihJurusan from "@/assets/logos/logo-pilih-jurusan.webp";

type ExperienceRecord = {
  company: string;
  role: LocalizedText;
  employmentType: LocalizedText;
  period: LocalizedText;
  startDate?: string;
  endDate?: string;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  tech: string[];
  logo: ImageMetadata;
  certificateUrl?: string;
};

const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    company: "Badan Pusat Statistik (BPS)",
    role: {
      id: "Pranata Komputer Ahli Pertama",
      en: "IT & Statistical Systems Officer (Pranata Komputer)",
    },
    employmentType: { id: "Purnawaktu", en: "Full-time" },
    period: { id: "Des 2024 - Saat ini", en: "Dec 2024 - Present" },
    startDate: "2024-12",
    location: {
      id: "Bulungan, Kalimantan Utara, Indonesia · Di lokasi",
      en: "Bulungan, North Kalimantan, Indonesia · On-site",
    },
    summary: {
      id: "Diangkat sebagai CPNS per 1 Desember 2024 (PNS per 1 Desember 2025) dan bergabung dalam tim IPDS (Integrasi Pengolahan dan Diseminasi Statistik).",
      en: "Appointed as CPNS as of December 1, 2024 (PNS as of December 1, 2025) and joined the IPDS (Statistical Data Processing and Dissemination Integration) team.",
    },
    highlights: {
      id: [
        "Membangun dan memelihara sistem internal BPS Kab. Bulungan (MENARA SE2026, PASTI 6502, SIGAP) serta skrip otomatisasi input GC berbasis Playwright.",
        "Mengelola infrastruktur TI kantor dan mendukung pengolahan hingga diseminasi publikasi statistik.",
        "Memberikan pembinaan dan pendampingan Statistik Sektoral serta pengembangan portal Satu Data bagi OPD dan desa binaan.",
        "Bertugas sebagai Instruktur Nasional/Daerah (Innas/Inda) pada pelatihan petugas Sensus Ekonomi 2026.",
      ],
      en: [
        "Built and maintained internal BPS Bulungan systems (MENARA SE2026, PASTI 6502, SIGAP) and Playwright-based GC data-entry automation.",
        "Maintained office IT infrastructure and supported statistical data processing and publication dissemination.",
        "Delivered Sectoral Statistics coaching and Satu Data portal development with local government agencies and partner villages.",
        "Served as National/Regional Instructor (Innas/Inda) for 2026 Economic Census field officer training.",
      ],
    },
    tech: ["Data Engineering", "Public Speaking", "IT Support", "Sectoral Statistics"],
    logo: logoBps,
  },
  {
    company: "iClass",
    role: { id: "Full-stack Developer", en: "Full-stack Developer" },
    employmentType: { id: "Paruh Waktu", en: "Part-time" },
    period: { id: "Feb - Jul 2023", en: "Feb - Jul 2023" },
    startDate: "2023-02",
    endDate: "2023-07",
    location: { id: "Jarak jauh", en: "Remote" },
    summary: {
      id: "Berkontribusi pada pengembangan platform pembelajaran online untuk persiapan seleksi Polstat STIS, mencakup fitur pembelajaran, kuis, dan manajemen kelas.",
      en: "Contributed to the development of an online learning platform for Polstat STIS selection preparation, including learning features, quizzes, and class management.",
    },
    highlights: {
      id: [
        "Mengembangkan fitur frontend dan backend menggunakan Laravel dan Tailwind CSS.",
        "Memperbaiki bug dan meningkatkan performa untuk pengalaman belajar yang lebih stabil.",
        "Menjaga kualitas kode dan membantu dukungan pengguna terkait isu teknis.",
      ],
      en: [
        "Developed frontend and backend features using Laravel and Tailwind CSS.",
        "Fixed bugs and improved performance for a more stable learning experience.",
        "Maintained code quality and assisted user support regarding technical issues.",
      ],
    },
    tech: ["Laravel", "Tailwind CSS", "Full-stack"],
    logo: logoIclass,
  },
  {
    company: "Pilih Jurusan",
    role: { id: "Software Engineer in Test", en: "Software Engineer in Test" },
    employmentType: { id: "Magang", en: "Internship" },
    period: { id: "Feb - Mei 2021", en: "Feb - May 2021" },
    startDate: "2021-02",
    endDate: "2021-05",
    location: { id: "Jarak jauh", en: "Remote" },
    summary: {
      id: "Fokus pada otomasi pengujian untuk memastikan fitur website pilihjurusan.id berjalan stabil dan sesuai alur pengguna.",
      en: "Focused on test automation to ensure the pilihjurusan.id website features run smoothly and according to user flow.",
    },
    highlights: {
      id: [
        "Menyusun skenario dan test case berdasarkan flow pengguna.",
        "Membangun script pengujian otomatis menggunakan Selenium Python.",
        "Mendokumentasikan bug dan berkolaborasi dengan tim pengembang untuk perbaikan.",
        "Mengoptimalkan script agar lebih stabil dan efisien.",
      ],
      en: [
        "Created scenarios and test cases based on user flows.",
        "Built automated testing scripts using Selenium Python.",
        "Documented bugs and collaborated with the development team for fixes.",
        "Optimized scripts to be more stable and efficient.",
      ],
    },
    tech: ["Selenium", "Python", "Automation Testing"],
    logo: logoPilihJurusan,
    certificateUrl: "sertifikat/sertifikat-pilih-jurusan.pdf",
  },
];

export function getExperiences(lang: Lang): Experience[] {
  return EXPERIENCE_RECORDS.map((item) => ({
    company: item.company,
    role: item.role[lang],
    employmentType: item.employmentType[lang],
    period: item.period[lang],
    startDate: item.startDate,
    endDate: item.endDate,
    location: item.location[lang],
    summary: item.summary[lang],
    highlights: item.highlights[lang],
    tech: item.tech,
    logo: item.logo,
    certificateUrl: item.certificateUrl,
  }));
}
