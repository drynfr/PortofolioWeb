# PortofolioWeb (`drynfr.my.id`)

Website portofolio pribadi **Dary Ahnaf Risqullah (`@drynfr`)** — fokus pada **Workflow Automation (`n8n`, MCP, AI Agents)** dan **Self-Hosted IT Infrastructure (Docker, Cloudflare Tunnel)**.

## Tech Stack
- **Frontend**: Vite + React + TypeScript + Tailwind CSS v4 + React Router
- **Language**: Dual language `ID | EN` (`src/i18n.ts`, persisted in `localStorage`)
- **Backend**: Cloudflare Pages Functions (`functions/api/views.ts`, `functions/api/guestbook.ts`)
- **Database**: Cloudflare D1 (`schema.sql`)

## Menjalankan Secara Lokal
```powershell
npm install
npm run dev
```

Build produksi:
```powershell
npm run build
```

## Setup Cloudflare D1 & Deploy Cloudflare Pages
1. Buat database D1 di Cloudflare:
   ```powershell
   npx wrangler d1 create portofolio-db
   ```
2. Salin `database_id` ke `wrangler.toml`.
3. Jalankan migrasi schema D1:
   ```powershell
   npx wrangler d1 execute portofolio-db --remote --file=./schema.sql
   ```
4. Hubungkan repository ke **Cloudflare Pages**:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - D1 binding: variable name `DB` → database `portofolio-db`
5. Hubungkan custom domain `drynfr.my.id` di Cloudflare Pages dan submit `https://drynfr.my.id/sitemap.xml` ke Google Search Console.
