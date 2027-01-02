import type { ImageMetadata } from "astro";
import type { Lang, LocalizedText, Project, ProjectCategory } from "@/types/portfolio";

import dirgcGui from "@/assets/screenshots/dirgc-gui.webp";
import sigapScreenshot from "@/assets/screenshots/sigap-6502.webp";
import tlBpkScreenshot from "@/assets/screenshots/tl-bpk.webp";
import spbeScreenshot from "@/assets/screenshots/spbe-bps.webp";
import spmbScreenshot from "@/assets/screenshots/spmb-stis.webp";
import sigmaScreenshot from "@/assets/screenshots/sigma-stis.webp";
import menaraScreenshot from "@/assets/screenshots/menara-6502.webp";
import menaraMapScreenshot from "@/assets/screenshots/menara-map.webp";
import menaraWilkerstatScreenshot from "@/assets/screenshots/menara-wilkerstat.webp";
import menaraPendataanScreenshot from "@/assets/screenshots/menara-pendataan.webp";
import menaraPerformaScreenshot from "@/assets/screenshots/menara-performa.webp";
import menaraDetailPplScreenshot from "@/assets/screenshots/menara-detail-ppl.webp";
import menaraDetailPmlScreenshot from "@/assets/screenshots/menara-detail-pml.webp";
import menaraPercepatanScreenshot from "@/assets/screenshots/menara-percepatan.webp";
import menaraUbDashboardScreenshot from "@/assets/screenshots/menara-ub-dashboard.webp";
import menaraUsahaScreenshot from "@/assets/screenshots/menara-usaha.webp";
import menaraPenghargaanScreenshot from "@/assets/screenshots/menara-penghargaan.webp";
import semakin1Screenshot from "@/assets/screenshots/semakin-1.webp";
import semakin2Screenshot from "@/assets/screenshots/semakin-2.webp";
import semakin3Screenshot from "@/assets/screenshots/semakin-3.webp";
import semakin4Screenshot from "@/assets/screenshots/semakin-4.webp";
import semakin5Screenshot from "@/assets/screenshots/semakin-5.webp";
import semakin6Screenshot from "@/assets/screenshots/semakin-6.webp";
import semakin7Screenshot from "@/assets/screenshots/semakin-7.webp";
import semakin8Screenshot from "@/assets/screenshots/semakin-8.webp";
import semakin9Screenshot from "@/assets/screenshots/semakin-9.webp";
import semakin10Screenshot from "@/assets/screenshots/semakin-10.webp";
import satuDataHomeScreenshot from "@/assets/screenshots/satudata_1.webp";
import satuDataCatalogScreenshot from "@/assets/screenshots/satudata_2.webp";
import satuDataDetailScreenshot from "@/assets/screenshots/satudata_3.webp";
import satuDataBeritaScreenshot from "@/assets/screenshots/satudata_4.webp";
import satuDataBukuScreenshot from "@/assets/screenshots/satudata_5.webp";
import satuDataInfografisScreenshot from "@/assets/screenshots/satudata_6.webp";
import satuDataTentangScreenshot from "@/assets/screenshots/satudata_7.webp";
import satuDataLoginScreenshot from "@/assets/screenshots/satu-data-login.webp";
import satuDataInternalDatasetScreenshot from "@/assets/screenshots/satudata_8.webp";
import satuDataInternalApprovalScreenshot from "@/assets/screenshots/satudata_9.webp";
import satuDataInternalIntegrasiScreenshot from "@/assets/screenshots/satudata_10.webp";
import pasti1Screenshot from "@/assets/screenshots/pasti-1.webp";
import pasti2Screenshot from "@/assets/screenshots/pasti-2.webp";
import pasti3Screenshot from "@/assets/screenshots/pasti-3.webp";
import pasti4Screenshot from "@/assets/screenshots/pasti-4.webp";
import pasti5Screenshot from "@/assets/screenshots/pasti-5.webp";
import pasti6Screenshot from "@/assets/screenshots/pasti-6.webp";
import pasti7Screenshot from "@/assets/screenshots/pasti-7.webp";
import pasti8Screenshot from "@/assets/screenshots/pasti-8.webp";
import pasti9Screenshot from "@/assets/screenshots/pasti-9.webp";
import pasti10Screenshot from "@/assets/screenshots/pasti-10.webp";
import watchtower1Screenshot from "@/assets/screenshots/watchtower-1.png";
import watchtower2Screenshot from "@/assets/screenshots/watchtower-2.png";
import watchtower3Screenshot from "@/assets/screenshots/watchtower-3.png";
import watchtower4Screenshot from "@/assets/screenshots/watchtower-4.png";
import watchtower5Screenshot from "@/assets/screenshots/watchtower-5.png";

type ProjectRecord = {
  title: LocalizedText;
  description: LocalizedText;
  impact?: LocalizedText;
  year?: string;
  category: ProjectCategory;
  context?: LocalizedText;
  access?: LocalizedText;
  stack: string[];
  image?: ImageMetadata;
  gallery?: { image: ImageMetadata; label: LocalizedText }[];
  demoUrl?: string;
  repoUrl?: string;
};

const FEATURED_PROJECT_RECORDS: ProjectRecord[] = [
  {
    title: {
      id: "MENARA SE2026 - Monitoring, Evaluasi, dan Rekap Area",
      en: "MENARA SE2026 - Monitoring, Evaluation & Area Recap",
    },
    description: {
      id: "Dashboard operasional Sensus Ekonomi 2026 BPS Kab. Bulungan untuk memantau progres 10 kecamatan, beban kerja 152 petugas (PPL/PML), serta ~90 ribu record penugasan dengan pembaruan data setiap 4–8 jam.",
      en: "Operational dashboard for the 2026 Economic Census (SE2026) at BPS Bulungan Regency, tracking progress across 10 districts, 152 field officers (PPL/PML), and ~90k assignment records with data updates every 4–8 hours.",
    },
    impact: {
      id: "Mengantarkan BPS Kab. Bulungan meraih penghargaan Pengolahan, TI & Diseminasi Terbaik SE2026 se-Kalimantan Utara.",
      en: "Helped BPS Bulungan earn the Best Processing, IT & Dissemination Award for SE2026 across North Kalimantan.",
    },
    year: "2026",
    category: "Data",
    context: { id: "BPS Kab. Bulungan · SE2026", en: "BPS Bulungan · SE2026" },
    access: { id: "Produksi · Internal", en: "Production · Internal" },
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    image: menaraScreenshot,
    gallery: [
      { image: menaraScreenshot, label: { id: "Dashboard Door-to-Door", en: "Door-to-Door Dashboard" } },
      { image: menaraMapScreenshot, label: { id: "Eksplorasi Peta Kecamatan", en: "Interactive District Map" } },
      { image: menaraWilkerstatScreenshot, label: { id: "Peta Wilayah & Sebaran Tagging", en: "Census Area & Tagging Map" } },
      { image: menaraPendataanScreenshot, label: { id: "Ringkasan Pendataan Wilayah", en: "Regional Enumeration Summary" } },
      { image: menaraPerformaScreenshot, label: { id: "Monitoring Petugas (PPL & PML)", en: "Field Officer Monitoring (PPL & PML)" } },
      { image: menaraDetailPplScreenshot, label: { id: "Detail Beban Tugas PPL", en: "Enumerator (PPL) Assignment Detail" } },
      { image: menaraDetailPmlScreenshot, label: { id: "Kinerja Review Pengawas (PML)", en: "Supervisor (PML) Review Performance" } },
      { image: menaraPercepatanScreenshot, label: { id: "Percepatan DTSEN PBI", en: "DTSEN PBI Acceleration" } },
      { image: menaraUbDashboardScreenshot, label: { id: "Dashboard Usaha Besar", en: "Large Business Dashboard" } },
      { image: menaraUsahaScreenshot, label: { id: "Daftar Target Usaha Besar", en: "Large Business Targets" } },
      { image: menaraPenghargaanScreenshot, label: { id: "Piagam Penghargaan Terbaik SE2026 Kaltara", en: "Best SE2026 Processing & IT Award (North Kalimantan)" } },
    ],
    repoUrl: "https://github.com/bpskabbulungan/menara-6502",
  },
  {
    title: {
      id: "Satu Data Bulungan",
      en: "Satu Data Bulungan",
    },
    description: {
      id: "Portal data sektoral Pemerintah Kabupaten Bulungan yang memisahkan katalog publik (dataset, peta geospasial, publikasi) dengan alur manajemen, review, dan persetujuan dataset internal berbasis CKAN.",
      en: "Sectoral data portal for the Bulungan Regency Government combining a public dataset & geospatial catalog with an internal CKAN-backed review and approval workflow.",
    },
    impact: {
      id: "Menyediakan satu pintu publikasi data lintas OPD dengan jejak review dan persetujuan yang terdokumentasi.",
      en: "Establishes a single cross-agency publication hub with a traceable review and approval trail.",
    },
    year: "2026",
    category: "Data",
    context: { id: "Pemkab & BPS Bulungan", en: "Bulungan Gov & BPS" },
    access: { id: "Produksi · Publik", en: "Production · Public" },
    stack: ["Next.js", "TypeScript", "CKAN", "REST API"],
    image: satuDataHomeScreenshot,
    gallery: [
      { image: satuDataHomeScreenshot, label: { id: "Portal Publik", en: "Public Portal Home" } },
      { image: satuDataCatalogScreenshot, label: { id: "Katalog Dataset", en: "Dataset Catalog" } },
      { image: satuDataDetailScreenshot, label: { id: "Detail Dataset & Peta Geospasial", en: "Dataset Detail & Geospatial Map" } },
      { image: satuDataBeritaScreenshot, label: { id: "Publikasi Berita", en: "News Publication" } },
      { image: satuDataBukuScreenshot, label: { id: "Publikasi Buku Digital", en: "Digital Books Publication" } },
      { image: satuDataInfografisScreenshot, label: { id: "Publikasi Infografis", en: "Infographics Publication" } },
      { image: satuDataTentangScreenshot, label: { id: "Tentang Satu Data", en: "About Satu Data" } },
      { image: satuDataLoginScreenshot, label: { id: "Login Portal Internal", en: "Internal Portal Login" } },
      { image: satuDataInternalDatasetScreenshot, label: { id: "Manajemen Dataset (Internal)", en: "Dataset Management (Internal)" } },
      { image: satuDataInternalApprovalScreenshot, label: { id: "Workflow Approval & Review", en: "Approval & Review Workflow" } },
      { image: satuDataInternalIntegrasiScreenshot, label: { id: "Integrasi CKAN & API", en: "CKAN Integration & API" } },
    ],
    demoUrl: "https://satudata.databenuanta.id/",
    repoUrl: "https://github.com/pradanain/satudatabulungan",
  },
  {
    title: {
      id: "PASTI 6502 - Pelayanan Statistik Terpadu dan Terintegrasi",
      en: "PASTI 6502 - Integrated Statistical Services",
    },
    description: {
      id: "Sistem layanan pengunjung Pelayanan Statistik Terpadu (PST) BPS Kab. Bulungan yang menggantikan buku tamu kertas, antrean manual, dan rekap Survei Kebutuhan Data (SKD) menjadi satu alur digital.",
      en: "Visitor service system for BPS Bulungan's Integrated Statistical Services (PST), replacing paper guestbooks, manual queues, and Data Needs Survey (SKD) tracking with a single digital flow.",
    },
    impact: {
      id: "Mendukung BPS Kab. Bulungan meraih predikat “PELAYANAN PRIMA (A)” pada evaluasi PEKPPP Mandiri 2025.",
      en: "Supported BPS Bulungan Regency in achieving the “PELAYANAN PRIMA (A)” (Excellent Service) rating in the 2025 Independent PEKPPP evaluation.",
    },
    year: "2025",
    category: "Web",
    context: { id: "PST BPS Kab. Bulungan", en: "BPS Bulungan PST" },
    access: { id: "Produksi · Internal", en: "Production · Internal" },
    stack: ["Next.js", "TypeScript", "Prisma", "MySQL", "Tailwind CSS"],
    image: pasti1Screenshot,
    gallery: [
      { image: pasti1Screenshot, label: { id: "Beranda & Menu Utama", en: "Home & Main Menu" } },
      { image: pasti2Screenshot, label: { id: "Buku Tamu Digital", en: "Digital Guestbook" } },
      { image: pasti3Screenshot, label: { id: "Layar Antrean Publik Real-time", en: "Real-time Public Queue Display" } },
      { image: pasti4Screenshot, label: { id: "Dashboard Statistik Layanan", en: "Service Statistics Dashboard" } },
      { image: pasti5Screenshot, label: { id: "Kelola Antrean Petugas", en: "Officer Queue Management" } },
      { image: pasti6Screenshot, label: { id: "Rekap Buku Tamu & Monitoring SKD", en: "Guestbook Recap & SKD Monitoring" } },
      { image: pasti7Screenshot, label: { id: "Analisis Layanan PST", en: "PST Service Analytics" } },
      { image: pasti8Screenshot, label: { id: "QR Code Buku Tamu", en: "Guestbook QR Code" } },
      { image: pasti9Screenshot, label: { id: "Jadwal & Pengingat Petugas", en: "Officer Schedule & Reminders" } },
      { image: pasti10Screenshot, label: { id: "Predikat Pelayanan Prima (A), PEKPPP 2025", en: "Excellent Service Rating (A), PEKPPP 2025" } },
    ],
    repoUrl: "https://github.com/bpskabbulungan/pasti-6502",
  },
  {
    title: {
      id: "SEMAKIN 6502 - Sistem Monitoring Kinerja",
      en: "SEMAKIN 6502 - Performance Monitoring System",
    },
    description: {
      id: "Aplikasi pencatatan aktivitas harian pegawai, pembagian tugas tim dan mandiri, serta rekap capaian harian hingga bulanan untuk pimpinan BPS Kab. Bulungan.",
      en: "Daily activity logging, team and individual task assignment, and daily-to-monthly progress recaps for BPS Bulungan Regency leadership.",
    },
    impact: {
      id: "Meraih predikat Terbaik III Latsar CPNS Golongan III Angkatan 9 Tahun 2025.",
      en: "Awarded 3rd Best (Terbaik III) in Latsar CPNS Golongan III Batch 9, 2025.",
    },
    year: "2025",
    category: "Web",
    context: { id: "BPS Kab. Bulungan · Latsar", en: "BPS Bulungan · Latsar" },
    access: { id: "Produksi · Internal", en: "Production · Internal" },
    stack: ["React", "NestJS", "Prisma", "MySQL", "Tailwind CSS"],
    image: semakin1Screenshot,
    gallery: [
      { image: semakin1Screenshot, label: { id: "Dashboard Strategis", en: "Strategic Dashboard" } },
      { image: semakin2Screenshot, label: { id: "Tugas Tim", en: "Team Assignments" } },
      { image: semakin3Screenshot, label: { id: "Tugas Mandiri", en: "Individual Tasks" } },
      { image: semakin4Screenshot, label: { id: "Distribusi Tugas", en: "Task Distribution" } },
      { image: semakin5Screenshot, label: { id: "Laporan Harian", en: "Daily Reports" } },
      { image: semakin6Screenshot, label: { id: "Monitoring Harian", en: "Daily Monitoring" } },
      { image: semakin7Screenshot, label: { id: "Monitoring Mingguan", en: "Weekly Monitoring" } },
      { image: semakin8Screenshot, label: { id: "Monitoring Bulanan", en: "Monthly Monitoring" } },
      { image: semakin9Screenshot, label: { id: "Buku Panduan Penggunaan", en: "User Guide" } },
      { image: semakin10Screenshot, label: { id: "Terbaik III Latsar Golongan III Angkatan 9 (2025)", en: "3rd Best, Latsar Golongan III Batch 9 (2025)" } },
    ],
    repoUrl: "https://github.com/pradanain/semakin-6502",
  },
];

const PROJECT_RECORDS: ProjectRecord[] = [
  {
    title: {
      id: "Homelab & Self-Hosting Infrastructure",
      en: "Homelab & Self-Hosting Infrastructure",
    },
    description: {
      id: "Server produksi pribadi berbasis Linux Mint yang menjalankan portofolio ini, cloud storage Seafile, dan dashboard monitoring layanan di atas Docker Compose, Traefik, dan Cloudflare Tunnel.",
      en: "Personal Linux Mint production server hosting this portfolio, Seafile cloud storage, and a service monitoring dashboard via Docker Compose, Traefik, and Cloudflare Tunnel.",
    },
    impact: {
      id: "Menjalankan layanan web dan penyimpanan pribadi secara mandiri tanpa biaya langganan cloud bulanan.",
      en: "Runs personal web apps and private cloud storage independently with zero recurring cloud hosting fees.",
    },
    year: "2026",
    category: "Infrastructure",
    context: { id: "Server Pribadi", en: "Personal Server" },
    access: { id: "Self-Hosted · Publik", en: "Self-Hosted · Public" },
    stack: ["Linux Mint", "Docker", "Traefik", "Cloudflare Tunnel", "Seafile"],
    image: watchtower1Screenshot,
    gallery: [
      { image: watchtower1Screenshot, label: { id: "Overview & Kapasitas Server", en: "Overview & Server Capacity" } },
      { image: watchtower2Screenshot, label: { id: "Docker Stacks & Status Layanan", en: "Docker Stacks & Service Status" } },
      { image: watchtower3Screenshot, label: { id: "Uptime & Monitoring Ketersediaan", en: "Uptime & Availability Monitoring" } },
      { image: watchtower4Screenshot, label: { id: "Arsitektur Jaringan & Keamanan", en: "Network & Security Architecture" } },
      { image: watchtower5Screenshot, label: { id: "Info Host & Resource Container", en: "Host Info & Container Resources" } },
    ],
    demoUrl: "https://watch.pradanain.id",
    repoUrl: "https://github.com/pradanain/watchtower",
  },
  {
    title: {
      id: "DIRGC - Otomatisasi Isian GC",
      en: "DIRGC - GC Form Automation",
    },
    description: {
      id: "Utilitas CLI berbasis Playwright untuk mengotomatisasi pengisian formulir GC langsung dari file Excel dengan log eksekusi terpusat, dilengkapi antarmuka desktop PyQt5 bagi pengguna non-terminal.",
      en: "Playwright CLI that automates GC form entry directly from Excel sheets with centralized execution logs, paired with a PyQt5 desktop UI for non-terminal users.",
    },
    impact: {
      id: "Memangkas waktu input data berulang dan meminimalkan salah ketik saat pemutakhiran GC.",
      en: "Cuts repetitive manual form entry time and reduces typing errors during GC updates.",
    },
    year: "2025",
    category: "Automation",
    context: { id: "BPS Kab. Bulungan", en: "BPS Bulungan" },
    access: { id: "Internal · Desktop/CLI", en: "Internal · Desktop/CLI" },
    stack: ["Python", "Playwright", "PyQt5", "QFluentWidgets", "Excel"],
    image: dirgcGui,
    repoUrl: "https://github.com/bpskabbulungan/otomatisasidirgc-6502",
  },
  {
    title: {
      id: "SIGAP - Sistem Informasi Pengingat Presensi",
      en: "SIGAP - Attendance Reminder Information System",
    },
    description: {
      id: "Dashboard web untuk mengelola WhatsApp Bot pengingat presensi pegawai BPS Kab. Bulungan, mencakup jadwal kirim otomatis, penyesuaian hari libur/manual, dan pemantauan status koneksi bot.",
      en: "Web dashboard for managing BPS Bulungan's WhatsApp attendance-reminder bot, covering automated schedules, manual overrides, and live bot connection checks.",
    },
    impact: {
      id: "Mengurangi kelupaan presensi harian dan memudahkan pengecekan koneksi bot tanpa harus membuka terminal server.",
      en: "Reduces missed daily check-ins and lets staff monitor bot health without SSH access.",
    },
    year: "2025",
    category: "Automation",
    context: { id: "BPS Kab. Bulungan", en: "BPS Bulungan" },
    access: { id: "Produksi · Internal", en: "Production · Internal" },
    stack: ["Web Dashboard", "WhatsApp Bot", "Scheduler"],
    image: sigapScreenshot,
    repoUrl: "https://github.com/bpskabbulungan/sigap-6502",
  },
  {
    title: {
      id: "TL BPK - Sistem Informasi Tindak Lanjut Rekomendasi BPK",
      en: "TL BPK - BPK Recommendation Follow-up Information System",
    },
    description: {
      id: "Sistem pengelolaan tindak lanjut rekomendasi audit BPK dengan kontrol akses berbasis peran dan penyimpanan bukti dukung terpusat, diuji menggunakan black box testing dan survei CSUQ.",
      en: "System for tracking BPK audit recommendation follow-ups with role-based access and centralized evidence storage, evaluated via black-box testing and CSUQ.",
    },
    impact: {
      id: "Menggantikan pelacakan spreadsheet terpisah dengan status tindak lanjut dan arsip bukti yang mudah diaudit.",
      en: "Replaces scattered spreadsheets with auditable follow-up statuses and centralized evidence archives.",
    },
    year: "2024",
    category: "Web",
    context: { id: "BPS · Audit BPK", en: "BPS · BPK Audit" },
    access: { id: "Internal · Prototipe", en: "Internal · Prototype" },
    stack: ["Laravel", "PHP", "MySQL", "RBAC"],
    image: tlBpkScreenshot,
    repoUrl: "https://github.com/pradanain/tl-bpk-bps",
  },
  {
    title: {
      id: "SPBE BPS - Sistem Manajemen Perubahan TI",
      en: "SPBE BPS - IT Change Management System",
    },
    description: {
      id: "Aplikasi perencanaan, pengajuan, dan evaluasi kegiatan perubahan TI SPBE sesuai pedoman Kementerian PAN-RB dengan dokumentasi dan kolaborasi tim dalam satu tempat.",
      en: "Planning, proposal, and evaluation system for SPBE IT change initiatives aligned with Ministry of PAN-RB guidelines, with shared team documentation.",
    },
    impact: {
      id: "Menyatukan dokumen pengajuan dan riwayat evaluasi perubahan TI yang sebelumnya tersebar di berbagai berkas.",
      en: "Consolidates IT change proposals and evaluation history previously scattered across standalone files.",
    },
    year: "2024",
    category: "Web",
    context: { id: "BPS · SPBE PAN-RB", en: "BPS · SPBE PAN-RB" },
    access: { id: "Internal · Prototipe", en: "Internal · Prototype" },
    stack: ["Laravel", "PHP", "MySQL"],
    image: spbeScreenshot,
    repoUrl: "https://github.com/pradanain/spbe-bps",
  },
  {
    title: {
      id: "SPMB STIS - Seleksi Penerimaan Mahasiswa Baru",
      en: "SPMB STIS - New Student Admission Selection",
    },
    description: {
      id: "Aplikasi web untuk panitia SPMB STIS (hybrid): verifikasi peserta, presensi ujian, unggah berita acara pengawas, serta pencarian dan unduh rekap laporan.",
      en: "Web app for SPMB STIS hybrid exam committees covering candidate verification, attendance, invigilator report uploads, and searchable report exports.",
    },
    impact: {
      id: "Mempercepat verifikasi peserta dan rekap laporan pengawasan di hari pelaksanaan ujian.",
      en: "Speeds up exam-day verification and invigilator report consolidation.",
    },
    year: "2023",
    category: "Web",
    context: { id: "Politeknik Statistika STIS", en: "Politeknik Statistika STIS" },
    access: { id: "Akademik · Hybrid", en: "Academic · Hybrid" },
    stack: ["Java", "Spring Boot", "MySQL"],
    image: spmbScreenshot,
    repoUrl: "https://github.com/pradanain/SPMB-STIS-Java-SpringBoot",
  },
  {
    title: {
      id: "SIGMA STIS - Sistem Informasi Kegiatan Mahasiswa",
      en: "SIGMA STIS - Student Activity Information System",
    },
    description: {
      id: "Aplikasi Android pusat informasi kegiatan mahasiswa Politeknik Statistika STIS untuk menghimpun jadwal kegiatan internal kampus maupun eksternal.",
      en: "Android app centralizing internal and external student activity schedules at Politeknik Statistika STIS.",
    },
    impact: {
      id: "Menyatukan pengumuman kegiatan mahasiswa yang sebelumnya tersebar di berbagai grup dan poster.",
      en: "Brings together student event announcements previously scattered across chat groups and posters.",
    },
    year: "2022",
    category: "Mobile",
    context: { id: "Politeknik Statistika STIS", en: "Politeknik Statistika STIS" },
    access: { id: "Akademik · Android", en: "Academic · Android" },
    stack: ["Java", "Android SDK"],
    image: sigmaScreenshot,
    repoUrl: "https://github.com/pradanain/SIGMA-STIS-AndroidApp",
  },
];

function mapProject(record: ProjectRecord, lang: Lang): Project {
  return {
    title: record.title[lang],
    description: record.description[lang],
    impact: record.impact?.[lang],
    year: record.year,
    category: record.category,
    context: record.context?.[lang],
    access: record.access?.[lang],
    stack: record.stack,
    image: record.image,
    gallery: record.gallery?.map((item) => ({
      image: item.image,
      label: item.label[lang],
    })),
    demoUrl: record.demoUrl,
    repoUrl: record.repoUrl,
  };
}

export function getProjects(lang: Lang): {
  featuredProjects: Project[];
  projects: Project[];
} {
  return {
    featuredProjects: FEATURED_PROJECT_RECORDS.map((item) => mapProject(item, lang)),
    projects: PROJECT_RECORDS.map((item) => mapProject(item, lang)),
  };
}
