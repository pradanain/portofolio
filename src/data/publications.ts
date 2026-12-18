import type { Lang, LocalizedText, Publication } from "@/types/portfolio";

type PublicationRecord = {
  title: LocalizedText;
  platform: LocalizedText;
  year: string;
  link: string;
  certificateUrl?: string;
  summary?: LocalizedText;
};

const PUBLICATION_RECORDS: PublicationRecord[] = [
  {
    title: {
      id: "Improving the Capability of BPK Recommendation Follow-up by the Main Inspectorate of BPS RI through Information System Development",
      en: "Improving the Capability of BPK Recommendation Follow-up by the Main Inspectorate of BPS RI through Information System Development",
    },
    platform: {
      id: "Seminar Nasional Official Statistics · 8 Nov 2024",
      en: "Seminar Nasional Official Statistics · Nov 8, 2024",
    },
    year: "2024",
    link: "https://prosiding.stis.ac.id/index.php/semnasoffstat/article/view/2241",
    summary: {
      id: "Membahas pengembangan sistem informasi untuk menutup celah proses tindak lanjut rekomendasi BPK, termasuk akses terkontrol dan dokumentasi terpusat. Evaluasi dilakukan menggunakan black box testing dan Computer System Usability Questionnaire (CSUQ) dengan hasil kepuasan pengguna yang tinggi.",
      en: "Discusses the development of an information system to close gaps in the BPK recommendation follow-up process, including controlled access and centralized documentation. Evaluated using black box testing and the Computer System Usability Questionnaire (CSUQ) with high user satisfaction results.",
    },
  },
  {
    title: {
      id: "Sistem Informasi Tindak Lanjut Rekomendasi BPK Inspektorat Utama",
      en: "Information System for Follow-up on BPK Recommendations of the Main Inspectorate",
    },
    platform: {
      id: "Hak Cipta · EC00202430537 · Diterbitkan 4 Mar 2024",
      en: "Copyright · EC00202430537 · Published Mar 4, 2024",
    },
    year: "2024",
    link: "https://e-hakcipta.dgip.go.id/legal/c/MWMyNWM4OTM4M2ZlYWM1N2MzZDZjYTE4NmNkYWMwODQK",
    certificateUrl: "sertifikat/hak-cipta-tlbpk.pdf",
    summary: {
      id: "Sistem informasi untuk mendukung tindak lanjut rekomendasi BPK di Inspektorat Utama BPS, karena dashboard lama tidak mencakup proses end-to-end, akses terbatas, dan belum memiliki penyimpanan dokumentasi terpusat. Dikembangkan dengan metode iteratif, diuji black box, dan dievaluasi CSUQ dengan hasil fungsi sesuai serta kepuasan pengguna tinggi.",
      en: "An information system to support BPK recommendation follow-ups at the Main Inspectorate of BPS, as the old dashboard did not cover end-to-end processes, had limited access, and lacked centralized documentation storage. Developed iteratively, tested via black box, and evaluated with CSUQ, resulting in proper functionality and high user satisfaction.",
    },
  },
];

export function getPublications(lang: Lang): Publication[] {
  return PUBLICATION_RECORDS.map((item) => ({
    title: item.title[lang],
    platform: item.platform[lang],
    year: item.year,
    link: item.link,
    certificateUrl: item.certificateUrl,
    summary: item.summary?.[lang],
  }));
}
