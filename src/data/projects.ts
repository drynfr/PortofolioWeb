import type { Lang } from '../i18n';

export interface ProjectScreenshot {
  id: string;
  src: string;
  tabLabel: Record<Lang, string>;
  alt: Record<Lang, string>;
  caption: Record<Lang, string>;
}

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  isPublicDownload: boolean;
  metrics: Record<Lang, string>;
  role: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  fullDesc: Record<Lang, string>;
  stack: string[];
  architectureModules: Record<Lang, { title: string; detail: string }[]>;
  setupSteps?: Record<Lang, string[]>;
  downloadJsonPath?: string;
  downloadZipPath?: string;
  downloadGuidePath?: string;
  screenshots: ProjectScreenshot[];
}

export interface CoreFocusRow {
  name: string;
  tag: string;
  href?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: 'instagram-automation-ultimate-workflow',
    title: 'Instagram Automation Ultimate Workflow',
    year: '2026',
    isPublicDownload: true,
    metrics: {
      id: '211 Node n8n • 4 Modul • Human-in-the-Loop',
      en: '211 n8n Nodes • 4 Modules • Human-in-the-Loop',
    },
    role: {
      id: 'Workflow Automation Engineer (n8n)',
      en: 'Workflow Automation Engineer (n8n)',
    },
    shortDesc: {
      id: 'Pipeline otomasi konten Instagram end-to-end berbasis Human-in-the-Loop: riset fakta & gambar otomatis, pembuatan poster AI dengan logo brand, persetujuan via grup Telegram, hingga penjadwalan tayang lewat Instagram Graph API.',
      en: 'End-to-end Human-in-the-Loop Instagram content pipeline: automated fact and reference scraping, branded AI poster generation, Telegram group approval, and scheduled publishing via Instagram Graph API.',
    },
    fullDesc: {
      id: 'Dibangun dalam satu kanvas n8n berisi 211 node (termasuk 58 sticky notes panduan setup) yang mengintegrasikan Google Sheets 6 tab, Telegram Multi-Agent Bot, Wikipedia/Wikimedia/Tavily, OpenAI gpt-image-1, Google Drive, ImgBB, dan Meta Graph API. Setiap konten tetap melewati tahap persetujuan manusia di Telegram sebelum digenerate dan dipublikasikan.',
      en: 'Engineered inside a 211-node n8n canvas (with 58 guided setup sticky notes) connecting a 6-tab Google Sheets database, a Telegram multi-agent bot, Wikipedia/Wikimedia/Tavily search, OpenAI gpt-image-1 poster generation, Google Drive, ImgBB, and Meta Graph API — with human approval checkpoints in Telegram at every critical stage.',
    },
    stack: ['n8n', 'OpenAI gpt-image-1', 'Gemini / LLM', 'Telegram Bot', 'Google Sheets & Drive', 'Instagram Graph API'],
    architectureModules: {
      id: [
        {
          title: 'Telegram Multi-Agent Chatbot (/bot)',
          detail: 'Router AI dengan 3 handler (Content, Config, Webhook) untuk menambah ide konten, mengecek status, reset error, ubah aturan visual, atau memicu publikasi instan.',
        },
        {
          title: 'Config & State Dispatcher',
          detail: 'Membaca database Google Sheets 6 tab (Config, Brand_Biodata, Content_Calendar, Tier1/Tier2 Log) untuk menentukan konten prioritas dan tahap proses selanjutnya.',
        },
        {
          title: 'Content Scraping & AI Poster Generation',
          detail: 'Riset fakta via Wikipedia, Wikimedia, dan Tavily -> unduh referensi ke Drive -> susun caption + form edit Telegram -> render poster dengan foto referensi & logo brand via OpenAI Edit Image.',
        },
        {
          title: 'Post & Scheduler + Zero-Sheet Recovery',
          detail: 'Hosting gambar ke ImgBB, penjadwalan otomatis tiap 15 menit via Instagram Graph API, dan pemulihan status error langsung dari perintah bot Telegram.',
        },
      ],
      en: [
        {
          title: 'Telegram Multi-Agent Chatbot (/bot)',
          detail: 'AI router coordinating Content, Config, and Webhook handlers to queue ideas, inspect status, recover failed jobs, tweak brand rules, or trigger instant publishing.',
        },
        {
          title: 'Config & State Dispatcher',
          detail: 'Reads a 6-tab Google Sheets workbook (Config, Brand_Biodata, Content_Calendar, Tier1/Tier2 Logs) to pick the next priority post and dispatch its stage.',
        },
        {
          title: 'Content Scraping & AI Poster Generation',
          detail: 'Researches topics via Wikipedia, Wikimedia, and Tavily, archives assets to Drive, drafts copy with Telegram edit forms, and renders branded posters with OpenAI Edit Image.',
        },
        {
          title: 'Post & Scheduler + Zero-Sheet Recovery',
          detail: 'Uploads final assets to ImgBB, publishes every 15 minutes through Instagram Graph API, and recovers failed runs directly through Telegram commands.',
        },
      ],
    },
    setupSteps: {
      id: [
        'Download paket lengkap (.zip), lalu buat 4 folder Google Drive (Logo, Tier1, Tier2, Image Generation) dan simpan file Excel template sebagai Google Sheets.',
        'Buat Bot Telegram via @BotFather, matikan Group Privacy, masukkan bot sebagai Admin grup, lalu catat Chat ID grup (-100...).',
        'Isi tab Config (URL Sheets, Base URL n8n, Chat ID, ID IG Business, 4 URL folder Drive) dan sesuaikan identitas brand pada tab Brand_Biodata.',
        'Import file workflow .json ke n8n, pasang kredensial induk (Google Sheets, Drive, Telegram, Gemini/OpenAI, Tavily, ImgBB, Meta Graph API) sesuai sticky notes hijau.',
        'Hubungkan Production URL webhook internal, aktifkan workflow, lalu uji langsung di grup Telegram dengan perintah /bot cek setup config.',
      ],
      en: [
        'Download the full starter pack (.zip), create the 4 Google Drive folders (Logo, Tier1, Tier2, Image Generation), and convert the included Excel database into Google Sheets.',
        'Create a Telegram bot via @BotFather, disable Group Privacy, add it as an admin to your group, and copy the group Chat ID (-100...).',
        'Fill in the Config tab (Sheets URL, n8n base URL, Chat ID, IG Business ID, 4 Drive folder URLs) and customize Brand_Biodata for your brand voice.',
        'Import the .json workflow into n8n and attach your credentials (Google Sheets, Drive, Telegram, Gemini/OpenAI, Tavily, ImgBB, Meta Graph API) following the green sticky notes.',
        'Connect internal webhook Production URLs, activate the workflow, and verify inside Telegram using /bot cek setup config.',
      ],
    },
    downloadZipPath: '/downloads/Instagram-Automation-Ultimate-Workflow-Pack.zip',
    downloadJsonPath: '/downloads/Template-Instagram-Automation-Ultimate-Workflow.json',
    downloadGuidePath: '/downloads/setup-template-workflow.md',
    screenshots: [
      {
        id: 'ig-output-grid',
        src: '/images/projects/instagram-output-grid.png',
        tabLabel: { id: 'Hasil Feed IG', en: 'IG Feed Output' },
        alt: {
          id: 'Hasil feed Instagram yang digenerate dan dipublikasikan otomatis oleh workflow n8n',
          en: 'Live Instagram feed generated and published automatically by the n8n workflow',
        },
        caption: {
          id: 'Output nyata pada feed Instagram — poster edukasi & hari besar yang digenerate otomatis lengkap dengan logo brand dan konsistensi visual.',
          en: 'Live Instagram feed output — automated educational and seasonal posters rendered with brand logo and consistent layout.',
        },
      },
      {
        id: 'ig-n8n-canvas',
        src: '/images/projects/instagram-n8n-canvas.png',
        tabLabel: { id: 'Kanvas n8n', en: 'n8n Canvas' },
        alt: {
          id: 'Tampilan kanvas n8n Instagram Automation Ultimate Workflow berisi modul Chatbot dan Post Scheduler',
          en: 'n8n editor canvas showing Chatbot Workflow, Post and Scheduler, and guided setup notes',
        },
        caption: {
          id: 'Arsitektur kanvas n8n (211 node) — memperlihatkan modul Chatbot Multi-Agent Telegram, OpenAI Edit Image, Post & Scheduler, serta catatan panduan setup.',
          en: 'n8n workflow canvas (211 nodes) — showing the Telegram multi-agent chatbot, OpenAI Edit Image, Post & Scheduler, and color-coded setup notes.',
        },
      },
    ],
  },
  {
    slug: 'campus-helper',
    title: 'Campus Helper (n8n + MCP)',
    year: '2026',
    isPublicDownload: false,
    metrics: {
      id: 'MCP Server • AI Agent • Google Drive & Calendar',
      en: 'MCP Server • AI Agent • Google Drive & Calendar',
    },
    role: {
      id: 'Automation & MCP Developer',
      en: 'Automation & MCP Developer',
    },
    shortDesc: {
      id: 'Asisten akademik pribadi berbasis n8n dan Model Context Protocol (MCP) yang mengindeks dokumen & foto tugas di Google Drive, merangkum materi dengan Gemini, serta menyinkronkan jadwal kuliah dan deadline ke Google Calendar dan Telegram.',
      en: 'Personal academic assistant built with n8n and Model Context Protocol (MCP) that indexes Drive assignments and lecture photos, summarizes PDFs with Gemini, and syncs classes and deadlines across Google Calendar and Telegram.',
    },
    fullDesc: {
      id: 'Campus Helper menggabungkan n8n self-hosted dengan MCP server agar AI assistant dapat langsung membaca jadwal kuliah, mencari file tugas/modul di Google Drive, menganalisis PDF & gambar materi menggunakan Gemini, serta memperbarui database Campus Helper DB (`task list`, `memory task`, `schedule`, `categories`, `wa_watchlist`) secara otomatis.',
      en: 'Campus Helper pairs self-hosted n8n workflows with a custom MCP server so an AI assistant can query class schedules, index lecture PDFs and photos in Google Drive via Gemini vision/document extraction, and keep the Campus Helper DB (`task list`, `memory task`, `schedule`, `categories`, `wa_watchlist`) synchronized with Google Calendar and Telegram.',
    },
    stack: ['n8n', 'MCP (Model Context Protocol)', 'Gemini AI', 'Google Drive & Sheets', 'Google Calendar', 'Telegram Bot'],
    architectureModules: {
      id: [
        {
          title: 'MCP Campus Helper Server',
          detail: 'Mengekspos tool kontekstual (jadwal, tugas, profil, pencarian file Drive, dan kalender) sehingga AI assistant dapat langsung mengakses data akademik real-time.',
        },
        {
          title: 'Ingestion & Indexing Materi Otomatis',
          detail: 'Memantau unggahan file dan foto dari Telegram maupun Google Drive, mengekstrak teks PDF atau isi gambar dengan Gemini, lalu menyimpan ringkasan serta kata kunci ke sheet memory task.',
        },
        {
          title: 'Sinkronisasi Jadwal & Google Calendar',
          detail: 'Menyelaraskan jadwal mata kuliah dan tenggat tugas secara otomatis dengan Google Calendar lengkap dengan pengingat harian ke Telegram.',
        },
        {
          title: 'Terstruktur di Campus Helper DB',
          detail: 'Mengelola data terpisah dalam tab task list, memory task, schedule, categories, config, dan wa_watchlist agar mudah dicari ulang kapan saja.',
        },
      ],
      en: [
        {
          title: 'MCP Campus Helper Server',
          detail: 'Exposes typed academic tools (schedules, tasks, student profile, Drive file search, and calendar sync) directly to AI assistants.',
        },
        {
          title: 'Automated Material Ingestion & Indexing',
          detail: 'Watches incoming files and images from Telegram and Google Drive, extracts PDF/image context with Gemini, and logs searchable summaries and keywords into memory task.',
        },
        {
          title: 'Schedule & Google Calendar Sync',
          detail: 'Keeps class timetables and upcoming deadlines synced with Google Calendar alongside automated Telegram reminders.',
        },
        {
          title: 'Structured Campus Helper DB',
          detail: 'Organizes academic memory across task list, memory task, schedule, categories, config, and wa_watchlist tabs for instant retrieval.',
        },
      ],
    },
    screenshots: [
      {
        id: 'campus-helper-canvas',
        src: '/images/projects/campus-helper-canvas.png',
        tabLabel: { id: 'Kanvas n8n + MCP', en: 'n8n + MCP Canvas' },
        alt: {
          id: 'Kanvas workflow n8n Campus Helper dengan MCP server, AI Agent, Google Drive, dan Google Calendar',
          en: 'Campus Helper n8n canvas integrating MCP server, AI Agent, Google Drive, and Google Calendar',
        },
        caption: {
          id: 'Kanvas workflow Campus Helper di n8n — mencakup MCP Server, AI Agent Telegram, ekstraksi PDF/gambar Gemini, indexing Google Drive, dan sinkronisasi Google Calendar.',
          en: 'Campus Helper n8n canvas — combining MCP server tools, Telegram AI Agent, Gemini PDF/image analysis, Drive indexing, and Google Calendar sync.',
        },
      },
      {
        id: 'campus-helper-db',
        src: '/images/projects/campus-helper-db.png',
        tabLabel: { id: 'Hasil Database', en: 'Database Output' },
        alt: {
          id: 'Tampilan Google Sheets Campus Helper DB berisi indeks tugas, mata kuliah, ringkasan AI, kata kunci, dan link Google Drive',
          en: 'Campus Helper DB spreadsheet showing indexed tasks, courses, AI summaries, keywords, and Google Drive links',
        },
        caption: {
          id: 'Output otomatis pada Campus Helper DB — setiap file tugas dan modul praktikum terindeks rapi berdasarkan mata kuliah, ringkasan AI, kata kunci, dan path Drive.',
          en: 'Automated Campus Helper DB output — every assignment and lab module indexed cleanly with course name, AI summary, searchable keywords, and Drive path.',
        },
      },
    ],
  },
];

export const coreFocusRows: CoreFocusRow[] = [
  { name: 'n8n Workflows', tag: 'Automation Engine', href: '/projects/instagram-automation-ultimate-workflow' },
  { name: 'MCP Servers', tag: 'AI Context Protocol', href: '/projects/campus-helper' },
  { name: 'Docker & Infra', tag: 'Self-Hosting' },
  { name: 'AI Agents', tag: 'Multi-Agent Tooling' },
  { name: 'Cloudflare', tag: 'Tunnel & Hosting' },
  { name: 'Python', tag: 'Scripting & APIs' },
];

export const skillTools = [
  { id: 'n8n', name: 'n8n' },
  { id: 'mcp', name: 'MCP' },
  { id: 'vscode', name: 'VS Code' },
  { id: 'github', name: 'GitHub' },
  { id: 'docker', name: 'Docker' },
  { id: 'python', name: 'Python' },
  { id: 'photoshop', name: 'Adobe Photoshop' },
  { id: 'adobe', name: 'Adobe' },
  { id: 'msword', name: 'MS Word' },
] as const;

export type SkillToolId = (typeof skillTools)[number]['id'];
