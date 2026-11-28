# Reverse-Engineered Design System & Automation Hierarchy

- **Source Figma**: `Modern Brutalism Portfolio Template (Community)` (`fileKey: OdOnylu2jl0Nb346FPvAd6`)
- **Saved Visual References**:
  - `ref/figma-full-overview.png` — Full canvas overview (Landing Page + Work Page)
  - `ref/figma-landing-page.png` — High-res Landing Page (`node 2:2`, `1440x5749`)
  - `ref/figma-work-page.png` — High-res Work / Project Detail Page (`node 2:276`, `1440x12493`)

---

## 1. Design Tokens (Extracted from Figma)

### Colors
- **Canvas Background**: `#000000` / `#0A0A0A` (deep monochrome black)
- **Surface / Cards**: `#111111` – `#141414` with subtle `1px solid rgba(255, 255, 255, 0.15)` borders
- **Primary Text & Borders**: `#FFFFFF`
- **Muted Text (Body / Secondary)**: `rgba(255, 255, 255, 0.5)`
- **Inactive Nav / Cursor Accent**: `rgba(255, 255, 255, 0.4)` / `rgba(255, 255, 255, 0.3)`

### Typography
- **Primary Font**: `Plus Jakarta Sans` (Google Fonts: 400, 500, 600, 700)
  - Hero Greeting: `100px` (`clamp(2.75rem, 7vw, 6.25rem)` responsive)
  - Section Headings (`ABOUT`, `WORKS`, `CAPABILITIES`, `GUESTBOOK`, `CONTACT`): `36px` uppercase, `font-normal`
  - Nav Links & Body Copy: `20px` (responsive `16px–20px`)
  - Underlined CTA Links (`Let's Connect ↗`, `View ↗`, `Email ↗`): `20px–22px`, `border-b border-white pb-1` + diagonal `↗` icon
- **Script Editorial Accent**: `Great Vibes` (mixed on select Hero letters like `"Halo, I'm|"`)

### Signature Modern Brutalism Motifs
1. **Figma Selection Bounding Box (Hero)**: `border-[3px] border-white` box around `"Halo, I'm|"` with 4 white `22x22` corner handles (`-11px` offset) + floating cursor icon.
2. **Endless Rotating Marquee Dividers**: Repeating uppercase text banners (`ABOUT`, `AUTOMATION`, `GUESTBOOK`, `WORKS`) separating sections, plus animated app-icon ribbon under Skills.
3. **Full-Width Hairline Rules**: Sharp horizontal/vertical dividers (`1px solid rgba(255,255,255,0.2)`) organizing columns without heavy drop shadows.
4. **Underlined Arrow CTAs**: Minimalist `border-b border-white` links with `↗` arrow instead of generic rounded buttons.

---

## 2. Section-by-Section Mapping (Refocused on Automation & IT Infra)

> **Hierarchy Rule**: Original template is for a Graphic/UI designer. Every section below keeps the **exact Modern Brutalism visual grammar**, while re-ranking content so **Automation (`n8n`, MCP, AI Workflows) & Self-Hosted IT Infrastructure** lead the hierarchy.

| Figma Section (`nodeId`) | Original Role | Adapted Role for `drynfr.my.id` |
|---|---|---|
| **Header** (`2:3`, `h-71px`) | Logo + 6 nav links + `Let's Connect ↗` | `@drynfr` monogram + `ABOUT / AUTOMATION / WORKS / GUESTBOOK / CONTACT` + `ID\|EN` toggle + `Let's Connect ↗` |
| **Section 1: Hero** (`2:18`) | `"Halo, I'm\|"` bounding box + giant Name | `"Halo, I'm\|"` Figma bounding box + giant `DARY / DRYNFR` + clear tagline: **Workflow Automation (`n8n` / MCP) & IT Infrastructure** |
| **Section 2: About** (`2:35`) | Marquee `ABOUT` + long bio left + 3-photo vertical strip right | Marquee `ABOUT` + concise bio (S1 Teknik Informatika UNTAG Surabaya, IPK `3,56`, Magang `by.domestika` & `CV. OTW Computer Maspion Square`, `Cisco CCNAv7`) + photo/avatar frame |
| **Section 3: Core Focus / Stack** (adapted from `Clients` `2:61`) | Oversized typographic rows + `View ↗` | **Automation & Tools Showcase**: Oversized brutalist rows for core pillars (`n8n Workflows`, `MCP Servers`, `Docker & Infra`) + **Animated Icon Ribbon** (`n8n`, `MCP`, `VS Code`, `GitHub`, `Docker`, `Python`, `Photoshop`, `Adobe`, `MS Word`) |
| **Section 4: Works** (`2:101`) | Alternating 2-col image+text cards + `View ↗` | **2 Featured Automation Projects**:<br>1. **Instagram Automation Ultimate Workflow (`n8n`)** — Shareable (`.json` / `.zip` download)<br>2. **Campus Helper (`n8n` + MCP)** — Personal Use / In Development (2 screenshots, no download)<br>Clicking opens `/projects/:slug` |
| **Section 5: Capabilities** (adapted from `Services` `2:158`) | Intro left + 3 columns separated by rules | **3 Automation & IT Pillars**:<br>1. `Workflow Automation` (`n8n`, Webhooks, APIs)<br>2. `AI & MCP Integration` (`MCP`, AI Agents, Drive/Calendar)<br>3. `Self-Hosted Infra` (`Docker`, Cloudflare Tunnel, `Beszel`) |
| **Section 6: Guestbook** (adapted from `Testimonial` `2:217`) | Marquee header + horizontal dark cards | Marquee `GUESTBOOK` + Live View Counter & WIB Clock + compact submit form (`Nama`, `Pesan`, honeypot, ID+EN profanity filter via Cloudflare Pages Function + D1) + horizontal/grid message cards |
| **Section 7: Contact** (`2:241`) | `CONTACT` + 3-col info + bottom underlined links | `CONTACT` + 3-col info (Availability tagline \| Focus: `n8n / MCP / Docker` \| Location: `Surabaya, Jawa Timur, Indonesia`) + bottom links: **`Email ↗`**, **`WhatsApp ↗`**, **`GitHub ↗`** (no LinkedIn) |

---

## 3. Project Detail Page Mapping (from `Work Page` `2:276`)
- **Route**: `/projects/:slug`
- **Layout**:
  - Giant `WORKS` marquee header strip.
  - Split header: Project Title + `(Year)` + Role on left, visual preview / screenshot gallery on right.
  - For **Instagram Automation Ultimate Workflow**:
    - Concise architecture & setup guide (adapted from `setup-template-workflow.md`).
    - Formatted `.json` preview block with **Copy JSON** button.
    - Direct **Download `.json` / `.zip`** button from `public/downloads/` (sanitized, zero credentials).
  - For **Campus Helper (`n8n` + MCP)**:
    - Badge: `Personal Use / In Development`.
    - 2-screenshot showcase + concise workflow summary (no download button).
  - Bottom bar: `Back to Home ↑` | `Next Project →` | `Let's Connect ↗`.
