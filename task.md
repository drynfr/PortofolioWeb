# Portfolio Website Task Checklist (`PortofolioWeb`)

## Phase 1: Persiapan Konten & Aset (User)
- [x] Foto profil tersimpan di `public/images/avatar.jpg` (gunakan `object-cover object-top` agar fokus portrait rapi di atas banner bawah)
- [x] Siapkan file `.json` (sanitized, tanpa token/credential) dan/atau `.zip` untuk:
  - [x] `n8n Ultimate Workflow` (211 nodes + setup guide + database template di `public/downloads/`)
  - [x] `Campus Helper (n8n + MCP)` *(Personal Use / tanpa download publik)*
- [x] Siapkan thumbnail/screenshot untuk proyek unggulan (`Instagram Ultimate Workflow` & `Campus Helper` di `public/images/projects/`)
- [ ] *(Opsional)* Rapikan CV PDF 1 halaman kalau mau pasang tombol Download CV

## Phase 2: Setup Project Lokal
- [x] Inisialisasi Vite + React + TypeScript + Tailwind CSS di `C:\Users\LENOVO\Documents\Drynfr\PortofolioWeb`
- [x] Siapkan struktur routing (Home + `/projects/:slug` untuk detail proyek)
- [x] Siapkan `i18n.ts` untuk switch bahasa `ID | EN`

## Phase 3: Implementasi UI & Fitur
- [x] Navbar (`@drynfr`, menu navigasi, toggle `ID | EN`)
- [x] Hero / Profile + Pengalaman, Pendidikan, & Sertifikasi
- [x] Skills + Animated Icon Ribbon (CSS marquee)
- [x] Grid Proyek Unggulan + Halaman Detail Proyek (preview JSON, copy, download `.json`/`.zip`, link GitHub)
- [x] Buku Tamu + Counter Pengunjung UI + Contact Footer (WA, Email, GitHub)

## Phase 4: Backend Buku Tamu (Cloudflare Pages Functions + D1)
- [x] Buat schema D1 (`guestbook` & `stats` tables)
- [x] Buat Pages Function `/api/views` & `/api/guestbook` (honeypot, validasi, profanity filter ID+EN, no public edit/delete)

## Phase 5: Verifikasi Lokal & Deploy
- [ ] Test lokal (`npm run dev` / `wrangler pages dev`) termasuk responsive mobile & switch bahasa `ID | EN`
- [ ] Push ke GitHub & hubungkan ke Cloudflare Pages + binding D1 database
- [ ] Sambungkan custom domain `drynfr.my.id` (dan redirect `portofolio.drynfr.my.id` -> `drynfr.my.id` jika diinginkan)
- [ ] Submit `https://drynfr.my.id` ke Google Search Console
