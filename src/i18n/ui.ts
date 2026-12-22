import type { Lang } from "@/types/portfolio";

const UI_STRINGS = {
  id: {
    seo: {
      defaultTitle: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
      ogTitle: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
      defaultDescription:
        "Portofolio resmi Novanni Indi Pradana (pradanain) — Software Developer, Data Engineer, dan Statistisi di BPS yang membangun aplikasi web, pipeline data, dan otomatisasi kerja.",
      ogImageAlt: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
    },
    layout: {
      skipToMain: "Lewati ke konten utama",
      backToTop: "Kembali ke atas",
      footerNavLabel: "Navigasi footer",
      mainNavLabel: "Navigasi utama",
      mobileNavLabel: "Navigasi mobile",
      backToHome: "Kembali ke Beranda",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      switchLangLabel: "Ganti bahasa ke Bahasa Inggris",
      switchLangTitle: "Ganti ke Bahasa Inggris (EN)",
      toggleTheme: "Ganti tema",
    },
    hero: {
      ariaLabel: "Beranda",
      description:
        "Saya membangun aplikasi web, skrip otomatisasi, dan pipeline data untuk menyederhanakan proses statistik menjadi sistem yang siap pakai. Saya juga aktif berkolaborasi lintas instansi dan mengisi pelatihan teknis.",
      btnContact: "Hubungi Saya",
      btnCv: "Unduh CV",
      statusTitle: "Pranata Komputer Ahli Pertama",
      statusMeta: "BPS Kab. Bulungan · Kalimantan Utara",
      portraitAlt: "Foto Novanni Indi Pradana (pradanain)",
    },
    whatIDo: {
      title: "Fokus & Keahlian",
      subtitle:
        "Memadukan latar belakang statistik dengan pengembangan sistem untuk menyelesaikan masalah kerja sehari-hari.",
    },
    projects: {
      title: "Proyek",
      subtitle:
        "Beberapa aplikasi web, sistem informasi, dan skrip otomatisasi yang saya bangun untuk instansi dan komunitas.",
      allCategory: "Semua",
      showAll: "Lihat semua proyek",
      showLess: "Sembunyikan",
      impact: "Dampak",
      details: "Detail",
      closeModal: "Tutup detail",
      techStack: "Teknologi & Konteks",
      screens: "halaman",
      placeholder: "Placeholder Screenshot",
      prevSlide: "Screenshot sebelumnya",
      nextSlide: "Screenshot berikutnya",
    },
    experience: {
      title: "Pengalaman Kerja",
      subtitle:
        "Riwayat kerja dan kontribusi saya di bidang pengembangan sistem serta pengelolaan data.",
      viewCert: "Lihat sertifikat",
    },
    speaking: {
      title: "Narasumber",
      subtitle:
        "Pengalaman sebagai instruktur nasional/daerah, pemateri statistik sektoral, dan pembina desa.",
      viewPhotos: "Lihat dokumentasi",
      viewCert: "Lihat sertifikat",
      viewMaterial: "Lihat materi",
      closeModal: "Tutup detail",
      photosUnit: "foto",
      prevPhoto: "Foto sebelumnya",
      nextPhoto: "Foto berikutnya",
    },
    profile: {
      title: "Profil",
      subtitle: "Riwayat pendidikan, sertifikasi, publikasi, dan organisasi.",
      tabs: {
        education: "Pendidikan",
        trainings: "Sertifikasi",
        publications: "Publikasi",
        organizations: "Organisasi",
      },
      viewDetails: "Lihat detail",
      viewCert: "Lihat sertifikat",
      showAllCerts: "Lihat semua sertifikasi",
      showAllOrgs: "Lihat semua organisasi",
      showLess: "Sembunyikan",
    },
    contact: {
      title: "Mari Berkolaborasi",
      subtitle:
        "Terbuka untuk diskusi seputar pengembangan web, otomatisasi kerja, dashboard data, maupun undangan narasumber. Biasanya saya balas dalam 1–2 hari kerja.",
      sendEmail: "Kirim Email",
    },
  },
  en: {
    seo: {
      defaultTitle: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
      ogTitle: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
      defaultDescription:
        "Official portfolio of Novanni Indi Pradana (pradanain) — Software Developer, Data Engineer, and Statistician at BPS Indonesia building web apps, data pipelines, and automations.",
      ogImageAlt: "Novanni Indi Pradana (pradanain) — Software Developer & Data Engineer",
    },
    layout: {
      skipToMain: "Skip to main content",
      backToTop: "Back to top",
      footerNavLabel: "Footer navigation",
      mainNavLabel: "Main navigation",
      mobileNavLabel: "Mobile navigation",
      backToHome: "Back to Home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchLangLabel: "Switch language to Indonesian",
      switchLangTitle: "Switch to Indonesian (ID)",
      toggleTheme: "Toggle theme",
    },
    hero: {
      ariaLabel: "Introduction",
      description:
        "I design and build web applications, workflow automations, and data pipelines that turn statistical processes into reliable digital systems. I also collaborate with government agencies and facilitate technical training.",
      btnContact: "Get in Touch",
      btnCv: "Download CV",
      statusTitle: "Computer Officer",
      statusMeta: "BPS Bulungan Regency · North Kalimantan",
      portraitAlt: "Portrait of Novanni Indi Pradana (pradanain)",
    },
    whatIDo: {
      title: "What I Build & Deliver",
      subtitle: "Bridging statistical domain knowledge with practical software engineering.",
    },
    projects: {
      title: "Projects",
      subtitle:
        "Production systems, web applications, and automation tools built for institutional and community workflows.",
      allCategory: "All",
      showAll: "Show all projects",
      showLess: "Show less",
      impact: "Impact",
      details: "Details",
      closeModal: "Close modal",
      techStack: "Tech Stack & Context",
      screens: "screens",
      placeholder: "Preview Placeholder",
      prevSlide: "Previous screenshot",
      nextSlide: "Next screenshot",
    },
    experience: {
      title: "Experience",
      subtitle: "Professional roles and engineering contributions.",
      viewCert: "View certificate",
    },
    speaking: {
      title: "Speaking",
      subtitle:
        "National and regional training facilitation, sectoral statistics coaching, and community mentoring.",
      viewPhotos: "View photos",
      viewCert: "View certificate",
      viewMaterial: "View material",
      closeModal: "Close modal",
      photosUnit: "photos",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
    },
    profile: {
      title: "Profile",
      subtitle: "Academic background, certifications, published works, and organizations.",
      tabs: {
        education: "Education",
        trainings: "Certifications",
        publications: "Publications",
        organizations: "Organizations",
      },
      viewDetails: "View details",
      viewCert: "View certificate",
      showAllCerts: "Show all certifications",
      showAllOrgs: "Show all organizations",
      showLess: "Show less",
    },
    contact: {
      title: "Let's Work Together",
      subtitle:
        "Open for discussions regarding web development, workflow automation, data dashboards, or speaking invitations. I typically respond within 1–2 business days.",
      sendEmail: "Send Email",
    },
  },
} as const;

export function getUiStrings(lang: Lang) {
  return UI_STRINGS[lang];
}
