import type { ImageMetadata } from "astro";
import type { Lang, LocalizedList, LocalizedText, SpeakingSession } from "@/types/portfolio";

import pss01 from "@/assets/speaking/pss-01.webp";
import pss02 from "@/assets/speaking/pss-02.webp";
import pss03 from "@/assets/speaking/pss-03.webp";
import pss04 from "@/assets/speaking/pss-04.webp";
import pss05 from "@/assets/speaking/pss-05.webp";
import inda01 from "@/assets/speaking/inda-01.webp";
import inda02 from "@/assets/speaking/inda-02.webp";
import inda03 from "@/assets/speaking/inda-03.webp";
import inda04 from "@/assets/speaking/inda-04.webp";
import inda05 from "@/assets/speaking/inda-05.webp";
import innas01 from "@/assets/speaking/innas-01.webp";
import innas02 from "@/assets/speaking/innas-02.webp";
import innas03 from "@/assets/speaking/innas-03.webp";
import innas04 from "@/assets/speaking/innas-04.webp";
import innas05 from "@/assets/speaking/innas-05.webp";
import descan01 from "@/assets/speaking/descan-01.webp";
import descan02 from "@/assets/speaking/descan-02.webp";
import descan03 from "@/assets/speaking/descan-03.webp";

type SpeakingRecord = {
  title: LocalizedText;
  role: LocalizedText;
  organizer: LocalizedText;
  period: LocalizedText;
  location?: LocalizedText;
  summary: LocalizedText;
  topics: LocalizedList;
  photos?: ImageMetadata[];
  certificateUrl?: string;
  url?: string;
};

const SPEAKING_RECORDS: SpeakingRecord[] = [
  {
    title: {
      id: "Instruktur Nasional PES SE2026",
      en: "National Instructor for PES SE2026",
    },
    role: {
      id: "Instruktur Nasional",
      en: "National Instructor (Instruktur Nasional)",
    },
    organizer: {
      id: "BPS RI — Post Enumeration Survey SE2026",
      en: "BPS RI — Post Enumeration Survey SE2026",
    },
    period: { id: "2026", en: "2026" },
    location: { id: "Nasional", en: "National" },
    summary: {
      id: "Fasilitasi pelatihan tingkat nasional untuk Survei Evaluasi Cakupan dan Kualitas (Post Enumeration Survey) Sensus Ekonomi 2026.",
      en: "Facilitating national-level training for the Post Enumeration Survey (PES) of the 2026 Economic Census.",
    },
    topics: {
      id: ["PES SE2026", "Evaluasi Sensus", "Instruktur Nasional"],
      en: ["PES SE2026", "Census Evaluation", "National Instructor"],
    },
    photos: [innas01, innas02, innas03, innas04, innas05],
    certificateUrl: "sertifikat/sertifikat-innas-pes-se2026.pdf",
  },
  {
    title: {
      id: "Instruktur Daerah SE2026",
      en: "Regional Instructor for Economic Census 2026 (SE2026)",
    },
    role: {
      id: "Instruktur Daerah",
      en: "Regional Instructor (Instruktur Daerah)",
    },
    organizer: {
      id: "BPS — Sensus Ekonomi 2026",
      en: "BPS — Economic Census 2026",
    },
    period: { id: "2026", en: "2026" },
    location: { id: "Kalimantan Utara", en: "North Kalimantan" },
    summary: {
      id: "Pelatihan dan pembekalan petugas serta tim daerah untuk pelaksanaan Sensus Ekonomi 2026 (SE2026), mencakup konsep, metodologi, dan penggunaan instrumen pendataan.",
      en: "Training and briefing regional teams for the 2026 Economic Census (SE2026), covering concepts, methodology, and data collection instruments.",
    },
    topics: {
      id: ["SE2026", "Sensus Ekonomi", "Training"],
      en: ["SE2026", "Economic Census", "Training"],
    },
    photos: [inda02, inda01, inda03, inda04, inda05],
    certificateUrl: "sertifikat/sertifikat-inda-se2026.pdf",
  },
  {
    title: {
      id: "Pembina Desa Cantik (Desa Cinta Statistik)",
      en: "Desa Cantik Facilitator (Desa Cinta Statistik)",
    },
    role: {
      id: "Pembina Desa Cantik",
      en: "Desa Cantik Facilitator",
    },
    organizer: {
      id: "BPS Kabupaten Bulungan",
      en: "BPS Bulungan Regency",
    },
    period: { id: "2026", en: "2026" },
    location: {
      id: "Bulungan, Kalimantan Utara",
      en: "Bulungan, North Kalimantan",
    },
    summary: {
      id: "Pendampingan dan pembinaan aparatur desa dalam pengelolaan data statistik tingkat desa, penyusunan profil desa berbasis data, serta peningkatan literasi statistik.",
      en: "Coaching and assisting village officials in village-level statistical data management, data-driven village profiles, and statistical literacy.",
    },
    topics: {
      id: ["Desa Cantik", "Statistik Desa", "Pendampingan"],
      en: ["Desa Cantik", "Village Statistics", "Coaching"],
    },
    photos: [descan01, descan02, descan03],
    certificateUrl: "sertifikat/sertifikat-pembina-desa-cantik-2026.pdf",
  },
  {
    title: {
      id: "Pembinaan Statistik Sektoral",
      en: "Sectoral Statistics Coaching (Pembinaan Statistik Sektoral)",
    },
    role: {
      id: "Narasumber / Pemateri",
      en: "Speaker / Facilitator",
    },
    organizer: {
      id: "BPS Kabupaten Bulungan · Instansi Pemerintah Daerah",
      en: "BPS Bulungan Regency · Local Government Agencies",
    },
    period: { id: "2025 - Sekarang", en: "2025 - Present" },
    location: {
      id: "Bulungan, Kalimantan Utara",
      en: "Bulungan, North Kalimantan",
    },
    summary: {
      id: "Pendampingan dan pembinaan Statistik Sektoral lintas OPD terkait tata kelola data, standar metadata, serta penyelenggaraan kegiatan statistik daerah.",
      en: "Cross-agency coaching and advisory on Sectoral Statistics covering data governance, metadata standards, and statistical activity implementation.",
    },
    topics: {
      id: ["Statistik Sektoral", "Data Governance", "Public Speaking"],
      en: ["Sectoral Statistics", "Data Governance", "Public Speaking"],
    },
    photos: [pss01, pss02, pss03, pss04, pss05],
    certificateUrl: "sertifikat/sertifikat-pembinaan-statistik-sektoral-kaltara-2026.pdf",
  },
];

export function getSpeakingSessions(lang: Lang): SpeakingSession[] {
  return SPEAKING_RECORDS.map((item) => ({
    title: item.title[lang],
    role: item.role[lang],
    organizer: item.organizer[lang],
    period: item.period[lang],
    location: item.location?.[lang],
    summary: item.summary[lang],
    topics: item.topics[lang],
    photos: item.photos,
    certificateUrl: item.certificateUrl,
    url: item.url,
  }));
}
