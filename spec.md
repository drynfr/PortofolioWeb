# Portfolio Website Specification (`drynfr.my.id`)

## 1. Overview
- **Owner**: Dary Ahnaf Risqullah (`@drynfr`) — S1 Teknik Informatika, Universitas 17 Agustus 1945 Surabaya (2024 – Sekarang, IPK 3,56 / 4,00).
- **Positioning**: Fokus pada **Workflow Automation (`n8n`, MCP, AI Agents)** dan **IT Infrastructure / Self-Hosting (Docker, Cloudflare Tunnel)**.
- **Visual Direction (Modern Brutalism Dark — Reverse-Engineered from Figma)**:
  - Mengacu penuh pada [design-reference.md](./design-reference.md) dan screenshot di `ref/figma-landing-page.png` + `ref/figma-work-page.png`.
  - Tema gelap monokrom (`#000000` / `#0A0A0A`), font `Plus Jakarta Sans` + aksen `Great Vibes` pada Hero, Figma selection bounding box, marquee divider, hairline rules, dan CTA bergaris bawah dengan panah `↗`.
  - Hirarki konten 100% difokuskan pada **Automation (`n8n`, MCP, AI Workflows) & IT Infrastructure (Docker, Cloudflare)**, bukan desain grafis.
- **Goal**: Portofolio pribadi profesional untuk kebutuhan magang/kerja, menampilkan proyek automation (termasuk detail & download `.json`/`.zip` workflow `n8n`), dan terindeks di Google untuk kata kunci `drynfr`.
- **Hosting & Architecture**: **Cloudflare Pages** (frontend static, online 24/7 gratis) + **Cloudflare Pages Functions** (`/api/guestbook`, `/api/views`) + **Cloudflare D1** (SQLite database gratis).
- **Frontend Stack**: Vite + React + TypeScript + Tailwind CSS (ringan, cepat, mudah dikelola).
- **Language Support**: Dual language **Indonesia (`ID`) & English (`EN`)** menggunakan kamus internal (`i18n.ts`) + toggle `ID | EN` di navbar (`localStorage`).

---

## 2. Page Structure & Features

### A. Navbar
- Handle: `@drynfr`
- Menu: `Profile`, `Experience`, `Projects`, `Buku Tamu`, `Contact`
- Toggle bahasa: `ID | EN`

### B. Hero / Profile
- Foto/Avatar Dary
- Nama: **Dary Ahnaf Risqullah**
- Subheadline: Mahasiswa S1 Teknik Informatika — UNTAG Surabaya
- Bio singkat: Fokus pada Workflow Automation (`n8n`, MCP), AI/ML, dan Self-Hosted Infrastructure.
- CTA: `Lihat Proyek`, `GitHub`, `Download CV` (opsional)

### C. Pengalaman, Edukasi & Sertifikasi
- **Pendidikan**: S1 Teknik Informatika, Universitas 17 Agustus 1945 Surabaya (2024 – Sekarang, IPK `3,56 / 4,00`).
- **Pengalaman Magang**:
  - Creative Social Media Intern — `by.domestika` (Domestika Door), 2023.
  - Intern — **CV. OTW Computer (Maspion Square)** *(ditampilkan di bio/pengalaman, tanpa kartu proyek terpisah)*.
- **Sertifikasi**: Cisco Networking Academy — `CCNAv7: Introduction to Networks` (2021).

### D. Skills & Animated Ribbon
- Badge Skills universal: `n8n`, `MCP`, `VS Code`, `GitHub`, `Docker`, `Python`, `Adobe Photoshop`, `Adobe`, `MS Word`.
- **Animated Ribbon**: Marquee CSS murni berisi ikon-ikon aplikasi/tools tersebut yang bergerak mulus di bawah section Skills.

### E. Proyek Unggulan + Halaman Detail Proyek
1. **Instagram Automation Ultimate Workflow (`n8n`)** *(Proyek Magang / Shareable)* — Workflow otomasi Instagram lengkap dengan panduan setup, preview JSON, dan tombol download `.json`/`.zip` (dari `PROJECT WEB REF\Instagram Ultimate Workflow`).
2. **Campus Helper (`n8n` + MCP)** *(Personal Use / In Development)* — Asisten manajemen jadwal, tugas kuliah, & Google Drive terintegrasi AI. Tampilkan 2 screenshot & ringkasan arsitektur **tanpa** download `.json`/`.zip`.

**Halaman Detail Proyek** (saat kartu diklik):
- Ringkasan proyek, peran, & tech stack/tools.
- Untuk proyek publik (`Instagram Ultimate Workflow`): Preview JSON + tombol Copy + tombol **Download `.json` / `.zip`** dari `public/downloads/`.
- Untuk proyek private (`Campus Helper`): Label *Personal Use / In Development*, screenshot gallery, & ringkasan alur tanpa file download.
- *Security rule*: Semua file `.json`/`.zip` publik wajib bersih dari API key, Bearer token, atau credential.

### F. Buku Tamu & Counter Pengunjung (Cloudflare Functions + D1)
- Menampilkan waktu lokal WIB dan **Total Pengunjung** (`views` counter di D1).
- Form: `Nama` (max 40 char) + `Pesan` (max 250 char) + `Kirim`.
- **Mitigasi Spam & Keamanan**:
  - Hidden *honeypot* field untuk menjebak bot.
  - Validasi panjang input, sanitasi HTML/XSS, dan cooldown/rate-limit sederhana.
  - **Filter kata kasar (ID + EN)** di server (`Pages Function`) sebelum disimpan ke D1.
  - Publik hanya bisa `GET` (baca) dan `POST` (kirim); **tidak ada endpoint edit/hapus publik** (moderasi/hapus hanya oleh admin lewat dashboard Cloudflare D1).

### G. Contact & Footer
- Email: `dary3281@gmail.com`
- WhatsApp: `081334178282` (`https://wa.me/6281334178282`)
- GitHub: `https://github.com/drynfr`
- *(Tanpa LinkedIn)*

---

## 3. SEO & Indexing (`drynfr.my.id`)
- Meta `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`), `favicon`, dan `robots.txt` + `sitemap.xml`.
- Hubungkan custom domain `drynfr.my.id` di Cloudflare Pages, lalu submit ke Google Search Console.
