import type { ImageMetadata } from "astro";
import type {
  Lang,
  LocalizedList,
  LocalizedText,
  OrganizationExperience,
} from "@/types/portfolio";

import logoDescent from "@/assets/logos/logo-descent-stis.webp";
import logoPkl from "@/assets/logos/logo-pkl-62.webp";
import logoStis62 from "@/assets/logos/logo-stis-62.webp";
import logoDn63 from "@/assets/logos/logo-dn-63.webp";
import logoKomnet from "@/assets/logos/logo-komnet.webp";

type OrganizationRecord = {
  organization: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: LocalizedList;
  skills: LocalizedList;
  logo: ImageMetadata;
};

const ORGANIZATION_RECORDS: OrganizationRecord[] = [
  {
    organization: {
      id: "Data Science Enthusiast (DESCENT) STIS",
      en: "Data Science Enthusiast (DESCENT) STIS",
    },
    role: { id: "Ketua", en: "Chairman" },
    period: { id: "Nov 2022 - Okt 2024", en: "Nov 2022 - Oct 2024" },
    location: "Politeknik Statistika STIS",
    summary: {
      id: "Menjabat sebagai Ketua, bertanggung jawab mengoordinasikan perencanaan, pelaksanaan, dan evaluasi kegiatan.",
      en: "Served as Chairman, responsible for coordinating the planning, execution, and evaluation of activities.",
    },
    highlights: {
      id: [
        "Melakukan koordinasi lintas UKM untuk mendukung promosi kegiatan.",
        "Mendukung pelaksanaan kegiatan agar berjalan sesuai rencana.",
      ],
      en: [
        "Coordinated across student organizations to support activity promotion.",
        "Supported the execution of activities to ensure they run as planned.",
      ],
    },
    skills: {
      id: ["Leadership", "Manajemen Tim", "Program Development"],
      en: ["Leadership", "Team Management", "Program Development"],
    },
    logo: logoDescent,
  },
  {
    organization: {
      id: "Praktik Kerja Lapangan (PKL) D-IV STIS 62",
      en: "Field Work Practice (PKL) D-IV STIS 62",
    },
    role: {
      id: "Koordinator Divisi Sistem Pengumpulan Data (SPD)",
      en: "Coordinator of Data Collection System Division",
    },
    period: { id: "Okt 2022 - Jul 2023", en: "Oct 2022 - Jul 2023" },
    location: "Politeknik Statistika STIS",
    summary: {
      id: "Memimpin pengembangan infrastruktur pengumpulan data digital untuk program praktek kerja lapangan.",
      en: "Led the development of digital data collection infrastructure for the field work practice program.",
    },
    highlights: {
      id: [
        "Menyiapkan aplikasi pengumpulan data berbasis Android (CAPI).",
        "Merancang kuesioner yang kompatibel dengan sistem CAPI.",
        "Menyiapkan server dan aplikasi pendukung pengumpulan data.",
        "Mengembangkan sistem monitoring proses pengumpulan data.",
      ],
      en: [
        "Prepared an Android-based data collection application (CAPI).",
        "Designed questionnaires compatible with the CAPI system.",
        "Prepared servers and supporting applications for data collection.",
        "Developed a monitoring system for the data collection process.",
      ],
    },
    skills: {
      id: ["Koordinasi Teknis", "Sistem Data", "Problem Solving"],
      en: ["Technical Coordination", "Data Systems", "Problem Solving"],
    },
    logo: logoPkl,
  },
  {
    organization: {
      id: "Pengurus Angkatan STIS 62",
      en: "Batch Management STIS 62",
    },
    role: {
      id: "Wakil Ketua D-IV Komputasi Statistik",
      en: "Vice Chairman of D-IV Statistical Computing",
    },
    period: { id: "Nov 2021 - Nov 2022", en: "Nov 2021 - Nov 2022" },
    location: "Politeknik Statistika STIS",
    summary: {
      id: "Mewakili program studi Komputasi Statistik dalam kepengurusan angkatan dan memperkuat keterlibatan akademik.",
      en: "Represented the Statistical Computing study program in the batch management and strengthened academic involvement.",
    },
    highlights: {
      id: [
        "Menjembatani kebutuhan akademik dan komunikasi lintas kelas.",
        "Mendorong kolaborasi dan kekompakan angkatan.",
        "Manajemen Divisi IT dalam pembangunan sistem informasi angkatan.",
      ],
      en: [
        "Bridged academic needs and cross-class communication.",
        "Encouraged batch collaboration and cohesion.",
        "Managed the IT Division in building the batch information system.",
      ],
    },
    skills: {
      id: ["Leadership", "Koordinasi", "Komunikasi"],
      en: ["Leadership", "Coordination", "Communication"],
    },
    logo: logoStis62,
  },
  {
    organization: {
      id: "Panitia Dies Natalies ke-63 AIS/STIS/Politeknik Statistika STIS",
      en: "63rd Anniversary Committee of AIS/STIS/Politeknik Statistika STIS",
    },
    role: { id: "Divisi Umum", en: "General Affairs Division" },
    period: { id: "Sep 2021 - Sep 2022", en: "Sep 2021 - Sep 2022" },
    location: "Politeknik Statistika STIS",
    summary: {
      id: "Mendukung kelancaran kegiatan perayaan Dies Natalies melalui pengelolaan administrasi dan logistik.",
      en: "Supported the smooth running of the Anniversary celebration through administration and logistics management.",
    },
    highlights: {
      id: [
        "Mengelola tugas administratif dan koordinasi lintas divisi.",
        "Menangani logistik dan kebutuhan sumber daya acara.",
        "Mendukung operasional kegiatan sesuai rencana dan jadwal.",
      ],
      en: [
        "Managed administrative tasks and cross-division coordination.",
        "Handled logistics and event resource needs.",
        "Supported activity operations according to plan and schedule.",
      ],
    },
    skills: {
      id: ["Administrasi", "Logistik", "Koordinasi"],
      en: ["Administration", "Logistics", "Coordination"],
    },
    logo: logoDn63,
  },
  {
    organization: {
      id: "Komputasi.net (Komnet) STIS",
      en: "Komputasi.net (Komnet) STIS",
    },
    role: {
      id: "Koordinator Divisi Pelatihan",
      en: "Coordinator of Training Division",
    },
    period: { id: "Mei 2021 - Mei 2022", en: "May 2021 - May 2022" },
    location: "Politeknik Statistika STIS",
    summary: {
      id: "Mengelola program pelatihan untuk meningkatkan keterampilan teknis anggota di bidang IT dan data.",
      en: "Managed training programs to improve members' technical skills in IT and data.",
    },
    highlights: {
      id: [
        "Menyusun agenda pelatihan dan pengembangan skill teknis.",
        "Mengkoordinasikan pelaksanaan kelas dan sesi praktik.",
      ],
      en: [
        "Compiled training agendas and technical skill development.",
        "Coordinated the execution of classes and practice sessions.",
      ],
    },
    skills: {
      id: ["Program Pelatihan", "Manajemen Kelas", "Teknis"],
      en: ["Training Programs", "Class Management", "Technical"],
    },
    logo: logoKomnet,
  },
];

export function getOrganizations(lang: Lang): OrganizationExperience[] {
  return ORGANIZATION_RECORDS.map((item) => ({
    organization: item.organization[lang],
    role: item.role[lang],
    period: item.period[lang],
    location: item.location,
    summary: item.summary[lang],
    highlights: item.highlights[lang],
    skills: item.skills[lang],
    logo: item.logo,
  }));
}
