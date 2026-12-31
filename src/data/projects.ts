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
      id: "MENARA adalah satu aplikasi terpadu untuk monitoring dan analisis pendataan Sensus Ekonomi 2026 Kabupaten Bulungan.",
      en: "MENARA is an integrated application for monitoring and analyzing the 2026 Economic Census (SE2026) data collection in Bulungan Regency.",
    },
    impact: {
      id: "Menyatukan pemantauan progres wilayah, performa petugas, dan analitik SE2026; mengantarkan BPS Kab. Bulungan meraih penghargaan Pengolahan, TI & Diseminasi Terbaik SE2026 se-Kalimantan Utara.",
      en: "Unifies regional progress, officer performance, and SE2026 analytics; helped BPS Bulungan earn Best Processing, IT & Dissemination Award for SE2026 in North Kalimantan.",
    },
    year: "2026",
    category: "Data",
    stack: ["BPS", "SE2026", "Next.js", "FastAPI", "PostgreSQL", "Docker"],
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
      id: "Portal data terpadu Pemerintah Kabupaten Bulungan untuk mempublikasikan data sektoral, memberikan akses publik terhadap dataset, serta menyediakan manajemen data (workflow, persetujuan, dan pengelolaan) bagi internal pemerintah daerah.",
      en: "Integrated data portal for the Bulungan Regency Government to publish sectoral data, provide public access to datasets, and support internal data management (workflow, approval, and administration).",
    },
    impact: {
      id: "Mendukung integrasi, tata kelola workflow persetujuan, dan keterbukaan data sektoral di Kabupaten Bulungan.",
      en: "Supports cross-agency sectoral data integration, approval workflows, and public data openness in Bulungan Regency.",
    },
    year: "2026",
    category: "Data",
    stack: ["BPS", "Satu Data", "Next.js", "CKAN", "TypeScript", "Sectoral Statistics"],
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
      id: "PASTI merupakan inovasi layanan yang dikembangkan untuk mendukung Pelayanan Statistik Terpadu BPS Kabupaten Bulungan. Layanan ini mencakup manajemen petugas, buku tamu, sistem antrean, hingga monitoring pengisian Survei Kebutuhan Data (SKD).",
      en: "PASTI is a service innovation developed to support Integrated Statistical Services (PST) at BPS Bulungan Regency. It covers officer management, a digital guestbook, a queue system, and Data Needs Survey (SKD) completion monitoring.",
    },
    impact: {
      id: "Mendigitalisasi alur layanan pengunjung PST dari buku tamu, antrean, hingga monitoring SKD; mendukung BPS Kabupaten Bulungan meraih predikat “PELAYANAN PRIMA (A)” pada PEKPPP Mandiri Tahun 2025.",
      en: "Digitizes the end-to-end PST visitor flow from digital guestbook and queuing to SKD monitoring; supported BPS Bulungan Regency in achieving the “PELAYANAN PRIMA (A)” (Excellent Service) rating in the 2025 Independent PEKPPP.",
    },
    year: "2025",
    category: "Web",
    stack: ["BPS", "Next.js", "TypeScript", "Prisma", "MySQL", "Tailwind CSS"],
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
      { image: pasti10Screenshot, label: { id: "Predikat Pelayanan Prima (A) — PEKPPP 2025", en: "Excellent Service Rating (A) — PEKPPP 2025" } },
    ],
    repoUrl: "https://github.com/bpskabbulungan/pasti-6502",
  },
  {
    title: {
      id: "SEMAKIN 6502 - Sistem Monitoring Kinerja",
      en: "SEMAKIN 6502 - Performance Monitoring System",
    },
    description: {
      id: "SEMAKIN (Sistem Monitoring Kinerja) adalah proyek aktualisasi Latsar CPNS untuk mencatat aktivitas harian pegawai, mengelola penugasan tim dan mandiri, serta memantau capaian kinerja lintas tim bagi pimpinan BPS Kabupaten Bulungan.",
      en: "SEMAKIN (Performance Monitoring System) is a Latsar CPNS actualization project for recording daily employee activities, managing team and individual assignments, and monitoring cross-team performance for leadership at BPS Bulungan Regency.",
    },
    impact: {
      id: "Mempermudah pelaporan aktivitas harian dan pemantauan capaian penugasan lintas tim; mengantarkan perolehan Terbaik III Latsar Golongan III Angkatan 9 Tahun 2025.",
      en: "Streamlines daily activity reporting and cross-team assignment progress tracking; earned 3rd Best (Terbaik III) in Latsar Golongan III Batch 9, 2025.",
    },
    year: "2025",
    category: "Web",
    stack: ["BPS", "Latsar", "React", "NestJS", "Prisma", "MySQL", "Tailwind CSS"],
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
      { image: semakin10Screenshot, label: { id: "Terbaik III Latsar Golongan III Angkatan 9 (2025)", en: "3rd Best — Latsar Golongan III Batch 9 (2025)" } },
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
      id: "Infrastruktur server produksi pribadi berbasis Linux Mint yang menjalankan layanan web, penyimpanan cloud (Seafile), dan portofolio melalui Docker Compose, lengkap dengan Cloudflare Tunnel, reverse proxy Traefik, serta dashboard monitoring service.",
      en: "Personal production server infrastructure on Linux Mint running web services, cloud storage (Seafile), and this portfolio via Docker Compose, complete with Cloudflare Tunnel, Traefik reverse proxy, and a service monitoring dashboard.",
    },
    impact: {
      id: "Memungkinkan pengelolaan infrastruktur dan eksperimen teknis secara mandiri, deployment proyek tanpa ketergantungan platform pihak ketiga, serta efisiensi biaya penyimpanan cloud jangka panjang.",
      en: "Enables independent infrastructure management and technical experimentation, third-party-free project deployment, and long-term cloud storage cost efficiency.",
    },
    year: "2026",
    category: "Infrastructure",
    stack: ["Self-Hosted", "Linux Mint", "Docker", "Traefik", "Cloudflare Tunnel", "Seafile"],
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
      id: "CLI berbasis Playwright untuk otomatisasi isian field GC dari Excel, dilengkapi logging pemantauan. Tersedia GUI PyQt5 + QFluentWidgets untuk non-terminal.",
      en: "Playwright-based CLI for automating GC field inputs from Excel, equipped with monitoring logs. PyQt5 + QFluentWidgets GUI is available for non-terminal users.",
    },
    impact: {
      id: "Mengurangi input manual dengan otomatisasi berbasis Excel dan logging terpusat.",
      en: "Reduces manual input with Excel-based automation and centralized logging.",
    },
    year: "2025",
    category: "Automation",
    stack: ["BPS", "Playwright", "Python", "Excel", "PyQt5", "QFluentWidgets"],
    image: dirgcGui,
    repoUrl: "https://github.com/bpskabbulungan/otomatisasidirgc-6502",
  },
  {
    title: {
      id: "SIGAP - Sistem Informasi Pengingat Presensi",
      en: "SIGAP - Attendance Reminder Information System",
    },
    description: {
      id: "Memudahkan BPS Kabupaten Bulungan memantau dan mengatur WhatsApp Bot pengingat presensi lewat satu dashboard terpusat, lengkap dengan jadwal otomatis, penyesuaian manual, dan monitoring koneksi bot.",
      en: "Facilitates BPS Bulungan Regency in monitoring and managing WhatsApp Bot attendance reminders through a centralized dashboard, complete with automated scheduling, manual adjustments, and bot connection monitoring.",
    },
    impact: {
      id: "Kontrol bot presensi dan jadwal otomatis dalam satu dashboard terpusat.",
      en: "Bot control and automated scheduling in a centralized dashboard.",
    },
    year: "2025",
    category: "Automation",
    stack: ["BPS", "Web Dashboard", "WhatsApp Bot", "Scheduling"],
    image: sigapScreenshot,
    repoUrl: "https://github.com/bpskabbulungan/sigap-6502",
  },
  {
    title: {
      id: "TL BPK - Sistem Informasi Tindak Lanjut Rekomendasi BPK",
      en: "TL BPK - BPK Recommendation Follow-up Information System",
    },
    description: {
      id: "Sistem untuk mengelola proses tindak lanjut rekomendasi BPK secara end-to-end dengan akses terkontrol dan dokumentasi terpusat. Dievaluasi dengan black box testing dan CSUQ.",
      en: "A system to manage the BPK recommendation follow-up process end-to-end with controlled access and centralized documentation. Evaluated using black box testing and CSUQ.",
    },
    impact: {
      id: "Merapikan tracking rekomendasi dengan dokumentasi terpusat dan akses terkontrol.",
      en: "Organizes recommendation tracking with centralized documentation and controlled access.",
    },
    year: "2024",
    category: "Web",
    stack: ["BPS", "BPK", "Information System", "Workflow", "Audit", "Laravel"],
    image: tlBpkScreenshot,
    repoUrl: "https://github.com/pradanain/tl-bpk-bps",
  },
  {
    title: {
      id: "SPBE BPS - Sistem Manajemen Perubahan TI",
      en: "SPBE BPS - IT Change Management System",
    },
    description: {
      id: "Sistem informasi terpadu untuk perencanaan, pengajuan, pengelolaan, dan evaluasi kegiatan SPBE sesuai arahan perubahan Kementerian PAN-RB, lengkap dengan dokumentasi terpusat dan kolaborasi tim.",
      en: "An integrated information system for planning, proposing, managing, and evaluating SPBE activities according to the Ministry of PAN-RB's change directives, complete with centralized documentation and team collaboration.",
    },
    impact: {
      id: "Mengelola perubahan TI end-to-end sesuai arahan PAN-RB.",
      en: "Managing IT changes end-to-end according to PAN-RB directives.",
    },
    year: "2024",
    category: "Web",
    stack: ["BPS", "Information System", "SPBE", "Documentation", "Laravel"],
    image: spbeScreenshot,
    repoUrl: "https://github.com/pradanain/spbe-bps",
  },
  {
    title: {
      id: "SPMB STIS - Seleksi Penerimaan Mahasiswa Baru",
      en: "SPMB STIS - New Student Admission Selection",
    },
    description: {
      id: "Aplikasi web pendukung SPMB STIS (hybrid) untuk verifikasi peserta, absensi, unggah laporan pengawas, serta monitoring panitia lewat pencarian dan unduh laporan.",
      en: "A web application supporting SPMB STIS (hybrid) for participant verification, attendance, uploading invigilator reports, and committee monitoring through search and report downloads.",
    },
    impact: {
      id: "Mempercepat verifikasi dan pelaporan pengawasan SPMB dalam satu platform terpusat.",
      en: "Accelerates verification and SPMB invigilation reporting in a centralized platform.",
    },
    year: "2023",
    category: "Web",
    stack: ["STIS", "Java", "Spring Boot", "Web", "Entrance Exam"],
    image: spmbScreenshot,
    repoUrl: "https://github.com/pradanain/SPMB-STIS-Java-SpringBoot",
  },
  {
    title: {
      id: "SIGMA STIS - Sistem Informasi Kegiatan Mahasiswa",
      en: "SIGMA STIS - Student Activity Information System",
    },
    description: {
      id: "Aplikasi informasi kegiatan mahasiswa Politeknik Statistika STIS, mencakup kegiatan internal dan eksternal untuk meningkatkan partisipasi.",
      en: "An information application for student activities at Politeknik Statistika STIS, covering internal and external activities to increase participation.",
    },
    impact: {
      id: "Mempermudah akses informasi kegiatan dan mendorong partisipasi mahasiswa.",
      en: "Facilitates access to activity information and encourages student participation.",
    },
    year: "2022",
    category: "Mobile",
    stack: ["STIS", "Java", "Android", "Student Activities"],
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
