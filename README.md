# Portfolio — Novanni Indi Pradana

Portofolio personal bilingual (`ID` / `EN`) milik **Novanni Indi Pradana** — *Software Developer, Data Engineer, & Statistician* (Pranata Komputer Ahli Pertama di Badan Pusat Statistik).

🌐 **Live Site:** [https://pradanain.id](https://pradanain.id)

## Fokus & Keahlian

- **Sistem Informasi & Aplikasi Web:** Next.js, TypeScript, React, NestJS, Laravel, Tailwind CSS
- **Data Engineering & Dashboard:** Python, FastAPI, PostgreSQL, MySQL, CKAN, Statistik Terapan
- **Otomatisasi Workflow & Pengujian:** Playwright, Selenium, PyQt5, Docker
- **Pembinaan & Komunikasi Teknis:** Instruktur Nasional/Daerah SE2026, Pembina Desa Cantik, Statistik Sektoral

## Proyek Unggulan

- **MENARA SE2026** — Platform monitoring, evaluasi, dan analitik pendataan Sensus Ekonomi 2026 Kab. Bulungan (*Penghargaan Pengolahan, TI & Diseminasi Terbaik SE2026 se-Kalimantan Utara*).
- **Satu Data Bulungan** — Portal data sektoral terpadu Pemkab Bulungan berbasis Next.js & CKAN lengkap dengan manajemen workflow persetujuan internal.
- **PASTI 6502** — Sistem Pelayanan Statistik Terpadu digital (manajemen petugas, buku tamu digital, antrean real-time, dan monitoring SKD).
- **SEMAKIN 6502** — Sistem Monitoring Kinerja harian dan penugasan mingguan lintas tim berbasis React, NestJS, Prisma, & MySQL.
- **DIRGC & SIGAP** — Otomatisasi pengisian form berbasis Playwright + GUI PyQt5 serta dashboard terpusat pengingat presensi WhatsApp Bot.
- **TL BPK & SPBE BPS** — Sistem informasi tindak lanjut rekomendasi BPK (terdaftar Hak Cipta & dipublikasikan pada Semnas Official Statistics) dan manajemen perubahan TI SPBE.

## Teknologi Situs Portofolio

- **Framework:** [Astro 5](https://astro.build/) (Static Site Generation & `astro:assets` WebP optimization)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) dengan CSS Custom Properties (Light & Dark Mode)
- **Interaktivitas:** Vanilla TypeScript ringan tanpa *runtime* UI framework
- **SEO & Analitik:** Bilingual i18n (`/` & `/en/`), `@astrojs/sitemap`, JSON-LD (`Person` & `WebSite`), Open Graph lokal, dan Google Analytics 4 custom events
- **Deployment:** GitHub Pages & Docker (`node:22-alpine` multi-stage build + `nginx:1.27-alpine`)

## Menjalankan Secara Lokal

Pastikan Node.js 22+ telah terpasang:

```bash
# Pasang dependensi
npm install

# Jalankan server pengembangan (http://localhost:4321)
npm run dev

# Bangun situs produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi
npm run preview
```

### Menjalankan dengan Docker

```bash
docker build -t portofolio .
docker run -p 3000:80 portofolio
```

## Kontak

- **Email:** novanindipradana@gmail.com
- **LinkedIn:** [linkedin.com/in/novanniindipradana](https://www.linkedin.com/in/novanniindipradana)
- **GitHub:** [github.com/pradanain](https://github.com/pradanain)
- **X / Instagram:** `@pradanawae`
