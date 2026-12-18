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
      en: "First Expert Computer Administrator",
    },
    employmentType: { id: "Purnawaktu", en: "Full-time" },
    period: { id: "Des 2024 - Saat ini", en: "Dec 2024 - Present" },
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
        "Menjaga dan mendukung infrastruktur TI kantor.",
        "Menyusun dan mempublikasikan laporan statistik berbasis data yang telah diproses.",
        "Memberikan asistensi teknis dan pendampingan Statistik Sektoral kepada stakeholder eksternal.",
        "Kolaborasi dengan K/L dan pemda untuk memastikan diseminasi data yang akurat dan terkoordinasi.",
      ],
      en: [
        "Maintaining and supporting office IT infrastructure.",
        "Compiling and publishing statistical reports based on processed data.",
        "Providing technical assistance and Sectoral Statistics guidance to external stakeholders.",
        "Collaborating with ministries/agencies and local governments to ensure accurate and coordinated data dissemination.",
      ],
    },
    tech: ["Data Engineering", "Public Speaking", "IT Support", "Sectoral Statistics"],
    logo: logoBps,
  },
  {
    company: "iClass",
    role: { id: "Full-stack Developer", en: "Full-stack Developer" },
    employmentType: { id: "Paruh Waktu", en: "Part-time" },
    period: { id: "Feb 2023 - Jul 2023", en: "Feb 2023 - Jul 2023" },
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
    period: { id: "Feb 2021 - Mei 2021", en: "Feb 2021 - May 2021" },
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
    location: item.location[lang],
    summary: item.summary[lang],
    highlights: item.highlights[lang],
    tech: item.tech,
    logo: item.logo,
    certificateUrl: item.certificateUrl,
  }));
}
