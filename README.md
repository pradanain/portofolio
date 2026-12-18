# Web Portofolio — `pradanain.id`

Repositori kode sumber aplikasi web portofolio personal statis bilingual (**Bahasa Indonesia** & **English**) yang dibangun menggunakan **Astro 5**, **Tailwind CSS v4**, dan **TypeScript** murni tanpa *runtime* framework UI tambahan.

🌐 **Produksi:** [https://pradanain.id](https://pradanain.id)

---

## Fitur & Arsitektur Aplikasi

- **Arsitektur Bilingual (`/` & `/en/`):** Seluruh halaman dilokalisasi penuh untuk Bahasa Indonesia (`id`) dan Bahasa Inggris (`en`) dari satu komponen tata letak halaman (`HomePage.astro`), menggunakan struktur data bertipe `LocalizedText` di `src/data/` dan kamus antarmuka di `src/i18n/ui.ts`.
- **Interaktivitas Ringan Tanpa Framework UI (*Zero UI-Framework Runtime*):** Seluruh interaksi sisi klien ditulis dengan modul TypeScript murni di `src/scripts/`:
  - **Theme Switcher (`theme.ts`):** Mode terang/gelap berbasis atribut data & CSS Custom Properties dengan penyimpanan preferensi pengguna.
  - **Filter Proyek & Ekspansi Daftar (`projects-filter.ts`):** Penyaringan kartu proyek berdasarkan kategori serta tombol *tampilkan lebih banyak/sedikit*.
  - **Galeri Gambar Modal (`modal-gallery.ts`):** *Lightbox* interaktif multi-gambar untuk pratinjau tangkapan layar proyek dan dokumentasi kegiatan *speaking*.
  - **Panel Tab Profil Aksesibel (`profile-tabs.ts`):** Tab interaktif berstandar ARIA lengkap dengan navigasi *keyboard* untuk Pendidikan, Publikasi & HKI, Pelatihan, serta Organisasi.
  - **Navigasi & Efek Gulir (`navbar.ts`, `scroll-effects.ts`):** Menu *mobile*, penanda seksi aktif (*scroll-spy*), animasi *reveal* berbasis `IntersectionObserver`, dan tombol kembali ke atas.
  - **Analitik Kustom (`analytics.ts`):** Pelacakan interaksi penting (unduh CV, klik proyek, perpindahan bahasa/tema, tautan kontak) ke Google Analytics 4.
- **Optimasi Aset & Performa Build-Time:** Konversi dan kompresi gambar menggunakan `astro:assets` (format WebP), *self-hosted variable fonts* (`Inter` & `Plus Jakarta Sans`), serta pengaturan *cache-control* aset statis pada `nginx.conf`.
- **SEO & Data Terstruktur:** Dukungan otomatis *canonical URL*, tag `hreflang` (`id-ID`, `en-US`, `x-default`), Open Graph & Twitter Card lokal per bahasa (`og-id.jpg` & `og-en.jpg`), JSON-LD Schema.org (`Person` & `WebSite`), serta pembuatan `sitemap-index.xml` melalui `@astrojs/sitemap`.
- **Generator CV PDF Otomatis:** Utilitas Node.js (`scripts/generate-cv.mjs`) untuk merender template HTML/CSS (`scripts/cv/template.html`) menjadi berkas PDF siap unduh menggunakan *headless* Chrome/Edge/Chromium.

---

## Teknologi Utama

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework & SSG** | [Astro 5](https://astro.build/) (`astro:assets`, Static Site Generation) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + CSS Custom Properties) |
| **Bahasa & Tipe** | TypeScript (`astro/tsconfigs/strict`) |
| **Font** | `@fontsource-variable/inter`, `@fontsource-variable/plus-jakarta-sans` |
| **SEO** | `@astrojs/sitemap`, JSON-LD Schema.org, Open Graph |
| **Container & Server** | Docker Multi-stage (`node:22-alpine` → `nginx:1.27-alpine`) |
| **CI/CD** | GitHub Actions (CI Typecheck & Build, GitHub Pages, GHCR Docker Image) |

---

## Struktur Direktori

```text
portofolio/
├── .github/
│   ├── dependabot.yml          # Jadwal pembaruan dependensi bulanan (grouped)
│   └── workflows/
│       ├── ci.yml              # Validasi typecheck & build pada push/PR
│       ├── deploy.yml          # Deployment otomatis ke GitHub Pages
│       └── docker-build.yml    # Build & push Docker image ke GHCR
├── public/                     # Aset statis publik (disalin langsung ke root build)
│   ├── sertifikat/             # Dokumen PDF sertifikat kegiatan & pelatihan
│   ├── cv_novanniindipradana.pdf
│   ├── og-id.jpg & og-en.jpg   # Gambar Open Graph per bahasa
│   └── robots.txt
├── scripts/
│   ├── cv/template.html        # Template HTML/CSS untuk cetak CV
│   └── generate-cv.mjs         # Script generator PDF CV via Chromium headless
├── src/
│   ├── assets/                 # Gambar yang dioptimasi oleh astro:assets
│   │   ├── images/             # Foto profil utama
│   │   ├── logos/              # Logo instansi, pendidikan, & organisasi
│   │   ├── screenshots/        # Tangkapan layar aplikasi/proyek
│   │   └── speaking/           # Dokumentasi kegiatan narasumber/instruktur
│   ├── components/
│   │   ├── layout/             # Navbar & Footer
│   │   ├── pages/              # HomePage.astro (komponen halaman bersama ID & EN)
│   │   ├── sections/           # Hero, WhatIDo, Projects, Experience, Speaking, ProfileTabs, Contact
│   │   └── ui/                 # Komponen UI reusable (Modal, ImageGallery, Icon, ThemeToggle, dll.)
│   ├── config/
│   │   ├── navigation.ts       # Daftar item navigasi seksi
│   │   └── site.ts             # Konfigurasi identitas situs, kontak, sosial media, & GA4
│   ├── data/                   # Sumber data konten portofolio bilingual (ID & EN)
│   ├── i18n/ui.ts              # Teks antarmuka, label tombol, & metadata SEO per bahasa
│   ├── layouts/BaseLayout.astro# Layout HTML utama, head SEO, JSON-LD, & pemuatan script
│   ├── lib/                    # Fungsi helper pemrosesan data, UI, & base path URL
│   ├── pages/
│   │   ├── index.astro         # Rute utama Bahasa Indonesia (/)
│   │   ├── en/index.astro      # Rute Bahasa Inggris (/en/)
│   │   └── 404.astro           # Halaman 404 kustom
│   ├── scripts/                # Modul TypeScript interaktivitas sisi klien
│   ├── styles/global.css       # Konfigurasi Tailwind v4, variabel tema warna, & utilitas CSS
│   └── types/portfolio.ts      # Definisi tipe TypeScript seluruh entitas data portofolio
├── astro.config.mjs            # Konfigurasi Astro, Vite alias (@/), base path, & sitemap i18n
├── Dockerfile                  # Konfigurasi multi-stage build Docker
├── docker-compose.yml          # Orkestrasi container lokal/server dari image GHCR
└── nginx.conf                  # Konfigurasi server Nginx, kompresi gzip, & header caching
```

---

## Menjalankan Proyek Secara Lokal

### Prasyarat

- **Node.js** versi `22.x` atau lebih baru
- **npm** (bawaan Node.js)
- **Google Chrome / Microsoft Edge / Chromium** *(opsional, hanya dibutuhkan jika ingin men-generate ulang PDF CV)*

### Instalasi & Perintah NPM

```bash
# 1. Pasang seluruh dependensi
npm install

# 2. Jalankan server pengembangan lokal (http://localhost:4321)
npm run dev
```

Daftar lengkap perintah `npm` yang tersedia di `package.json`:

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Astro dengan *hot-reload* di `http://localhost:4321` |
| `npm run typecheck` | Menjalankan `astro sync` lalu memvalidasi tipe TypeScript (`tsc --noEmit`) |
| `npm run build` | Membangun situs statis siap produksi ke direktori `dist/` |
| `npm run preview` | Menjalankan server pratinjau lokal dari hasil build di `dist/` |
| `npm run build:cv` | Merender ulang `scripts/cv/template.html` menjadi `public/cv_novanniindipradana.pdf` |

---

## Panduan Mengelola & Memperbarui Konten

Seluruh konten dipisahkan dari kode tampilan komponen agar mudah diperbarui:

1. **Identitas Situs, Tautan Sosial, & Google Analytics:**
   Ubah konfigurasi di `src/config/site.ts` (email, nama berkas CV, `gaId`, lokasi, serta kanal sosial media).
2. **Data Portofolio Bilingual (`ID` & `EN`):**
   Perbarui berkas yang sesuai di dalam `src/data/`:
   - `capabilities.ts` — Fokus peran & keahlian (*What I Do*)
   - `projects.ts` — Daftar proyek, kategori, teknologi, tautan, & galeri tangkapan layar
   - `experience.ts` — Riwayat pengalaman kerja profesional
   - `speaking.ts` — Riwayat kegiatan instruktur, narasumber, & tautan sertifikat
   - `education.ts`, `publications.ts`, `trainings.ts`, `organizations.ts` — Konten pada bagian *Profile Tabs*
3. **Teks Antarmuka & Deskripsi SEO:**
   Ubah label navigasi, tombol, pesan status, atau meta deskripsi di `src/i18n/ui.ts`.
4. **Gambar & Dokumen PDF:**
   - Simpan foto/tangkapan layar baru (disarankan `.webp`) di `src/assets/` lalu *import* di berkas `src/data/*.ts` agar otomatis dioptimasi oleh Astro.
   - Simpan dokumen sertifikat PDF yang dapat diunduh publik di `public/sertifikat/`.
5. **Memperbarui Berkas CV PDF:**
   Edit konten HTML/CSS pada `scripts/cv/template.html`, lalu jalankan:
   ```bash
   npm run build:cv
   ```
   *(Jika browser tidak terdeteksi otomatis di lokasi standar, set variabel `CHROME_BIN` ke path executable Chrome/Edge/Chromium Anda).*

---

## Konfigurasi Variabel Lingkungan

Proyek ini dapat berjalan langsung tanpa berkas `.env` (menggunakan nilai bawaan `https://pradanain.id`). Untuk penyesuaian domain atau *subpath* saat build, variabel berikut didukung oleh `astro.config.mjs`:

| Variabel | Default | Keterangan |
| :--- | :--- | :--- |
| `SITE_URL` / `PUBLIC_SITE_URL` | `https://pradanain.id` | URL origin kanonik untuk sitemap, canonical tag, dan Open Graph |
| `BASE_PATH` / `PUBLIC_BASE_PATH` | `/` | Subpath deployment bila situs tidak di-host pada root domain |
| `GITHUB_PAGES` | `false` | Diset `"true"` oleh workflow GitHub Pages untuk mendeteksi URL/base path repositori secara otomatis |

---

## Deployment

### 1. Docker

Membangun dan menjalankan container produksi secara mandiri menggunakan `Dockerfile` (*multi-stage* Node 22 → Nginx 1.27):

```bash
docker build -t portofolio .
docker run -d -p 3000:80 --name portofolio portofolio
```

Atau menggunakan `docker-compose.yml` untuk menarik image terbaru dari GitHub Container Registry (`ghcr.io`):

```bash
docker compose up -d
```

Situs akan tersedia di `http://localhost:3000`.

### 2. CI/CD Otomatis (GitHub Actions)

Setiap `push` ke branch `main` menjalankan tiga *workflow* otomatis di `.github/workflows/`:

1. **CI (`ci.yml`):** Menjalankan `npm ci`, `npm run typecheck`, dan `npm run build` untuk memastikan tidak ada galat tipe maupun galat kompilasi.
2. **Deploy to GitHub Pages (`deploy.yml`):** Memvalidasi konfigurasi Pages, membangun situs statis melalui `withastro/action`, dan mempublikasikannya ke *environment* `github-pages`.
3. **Build and Push Docker Image (`docker-build.yml`):** Membangun image container dengan Buildx caching dan mendorong tag `latest` serta SHA commit ke `ghcr.io/pradanain/portofolio`.
