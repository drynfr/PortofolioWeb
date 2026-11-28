import React, { createContext, useContext, useState, useEffect } from 'react';

export type Lang = 'id' | 'en';

export interface Translations {
  nav: {
    about: string;
    automation: string;
    works: string;
    capabilities: string;
    guestbook: string;
    contact: string;
    connect: string;
  };
  hero: {
    greetingSuffix: string;
    role: string;
    subheadline: string;
    bio: string;
    ctaProjects: string;
    ctaGithub: string;
    ctaConnect: string;
    bgTag: string;
  };
  about: {
    marquee: string;
    bioLead: string;
    bioMuted: string;
    educationTitle: string;
    educationSchool: string;
    educationDegree: string;
    educationPeriod: string;
    educationGpa: string;
    experienceTitle: string;
    exp1Role: string;
    exp1Place: string;
    exp1Period: string;
    exp1Desc: string;
    exp2Role: string;
    exp2Place: string;
    exp2Period: string;
    exp2Desc: string;
    certTitle: string;
    certName: string;
    certIssuer: string;
    certYear: string;
    avatarCaption: string;
  };
  stack: {
    heading: string;
    subheading: string;
    viewLabel: string;
    skillsLabel: string;
    ribbonCaption: string;
  };
  works: {
    heading: string;
    filterTag: string;
    viewProject: string;
    shareableBadge: string;
    privateBadge: string;
  };
  capabilities: {
    heading: string;
    intro: string;
    contactCta: string;
    pillars: {
      title: string;
      subtitle: string;
      items: string[];
    }[];
  };
  guestbook: {
    marquee: string;
    subtitle: string;
    localTimeLabel: string;
    visitorsLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    successMsg: string;
    emptyMsg: string;
    errorFallback: string;
  };
  contact: {
    heading: string;
    availability: string;
    focusTitle: string;
    focusItems: string[];
    locationTitle: string;
    locationValue: string;
    emailLabel: string;
    whatsappLabel: string;
    githubLabel: string;
    copyright: string;
  };
  projectDetail: {
    backHome: string;
    nextProject: string;
    connect: string;
    role: string;
    year: string;
    stack: string;
    modulesTitle: string;
    setupTitle: string;
    downloadPackTitle: string;
    downloadPackDesc: string;
    downloadZip: string;
    downloadJson: string;
    downloadGuide: string;
    jsonPreviewTitle: string;
    loadingJson: string;
    copyJson: string;
    copied: string;
    importNote: string;
    privateNoticeTitle: string;
    privateNoticeBody: string;
    galleryTitle: string;
    zoomHint: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
}

export const dictionary: Record<Lang, Translations> = {
  id: {
    nav: {
      about: 'Profile',
      automation: 'Stack',
      works: 'Projects',
      capabilities: 'Capabilities',
      guestbook: 'Buku Tamu',
      contact: 'Contact',
      connect: "Let's Connect",
    },
    hero: {
      greetingSuffix: 'I’m',
      role: 'Workflow Automation (n8n / MCP) & IT Infrastructure',
      subheadline: 'Mahasiswa S1 Teknik Informatika — Universitas 17 Agustus 1945 Surabaya',
      bio: 'Membangun sistem otomasi end-to-end dengan n8n, Model Context Protocol (MCP), AI Agents, serta infrastruktur self-hosted berbasis Docker dan Cloudflare Tunnel.',
      ctaProjects: 'Lihat Proyek',
      ctaGithub: 'GitHub',
      ctaConnect: 'Hubungi Saya',
      bgTag: 'AUTOMATION • N8N • MCP',
    },
    about: {
      marquee: 'ABOUT',
      bioLead:
        'Saya Dary Ahnaf Risqullah (@drynfr), mahasiswa S1 Teknik Informatika di UNTAG Surabaya dengan fokus pada Workflow Automation (n8n, MCP, AI Agents) dan Self-Hosted IT Infrastructure.',
      bioMuted:
        'Berangkat dari ketertarikan pada efisiensi sistem dan jaringan komputer, saya merancang pipeline otomasi end-to-end, integrasi AI dengan tool kerja nyata, serta layanan Docker self-hosted.',
      educationTitle: 'Pendidikan',
      educationSchool: 'Universitas 17 Agustus 1945 Surabaya',
      educationDegree: 'S1 Teknik Informatika',
      educationPeriod: '2024 – Sekarang',
      educationGpa: 'IPK 3,56 / 4,00',
      experienceTitle: 'Pengalaman Magang',
      exp1Role: 'Creative Social Media Intern',
      exp1Place: 'by.domestika (Domestika Door)',
      exp1Period: '2023',
      exp1Desc: 'Produksi konten visual, penjadwalan media sosial, serta eksplorasi otomasi alur publikasi digital.',
      exp2Role: 'IT & Automation Intern',
      exp2Place: 'CV. OTW Computer (Maspion Square)',
      exp2Period: 'Magang',
      exp2Desc: 'Dukungan teknis perangkat keras, troubleshooting sistem, serta pengembangan sistem otomasi konten Instagram.',
      certTitle: 'Sertifikasi',
      certName: 'CCNAv7: Introduction to Networks',
      certIssuer: 'Cisco Networking Academy',
      certYear: '2021',
      avatarCaption: '@drynfr — Surabaya, ID',
    },
    stack: {
      heading: 'CORE FOCUS & STACK',
      subheading: 'Teknologi inti dan tools yang digunakan dalam produksi',
      viewLabel: 'Lihat',
      skillsLabel: 'Skills & Tools',
      ribbonCaption: 'Tools yang digunakan',
    },
    works: {
      heading: 'WORKS',
      filterTag: 'Automation & MCP',
      viewProject: 'Lihat Detail',
      shareableBadge: 'Template Tersedia',
      privateBadge: 'Personal Use • In Development',
    },
    capabilities: {
      heading: 'CAPABILITIES',
      intro:
        'Merancang alur otomasi yang stabil, menghubungkan AI ke data dan tool kerja nyata lewat MCP, serta mengelola layanan self-hosted yang ringan dan terukur.',
      contactCta: 'Diskusi Proyek',
      pillars: [
        {
          title: 'Workflow Automation',
          subtitle: 'End-to-End Orchestration',
          items: ['n8n Self-Hosted', 'Human-in-the-Loop Telegram Bot', 'Content & Notification Pipelines', 'Error Recovery & Retry Logic'],
        },
        {
          title: 'AI & MCP Integration',
          subtitle: 'Context-Aware Agents',
          items: ['Model Context Protocol (MCP)', 'Multi-Agent Routing & Tool Calling', 'Google Drive, Sheets & Calendar Sync', 'Document & Image Summarization'],
        },
        {
          title: 'Self-Hosted Infra',
          subtitle: 'Docker & Edge Routing',
          items: ['Docker & Docker Compose', 'Cloudflare Tunnel (Zero Trust)', 'Server Monitoring (Beszel)', 'Linux Networking & CCNA Basics'],
        },
      ],
    },
    guestbook: {
      marquee: 'GUESTBOOK',
      subtitle: 'Tinggalkan jejak, masukan, atau sekadar menyapa.',
      localTimeLabel: 'Waktu Surabaya (WIB)',
      visitorsLabel: 'Total Kunjungan',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama atau handle kamu',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pesan singkat...',
      submitBtn: 'Kirim Pesan',
      submittingBtn: 'Mengirim...',
      successMsg: 'Pesan berhasil dikirim.',
      emptyMsg: 'Belum ada pesan. Jadilah yang pertama menulis di buku tamu.',
      errorFallback: 'Pesan gagal dikirim. Coba beberapa saat lagi.',
    },
    contact: {
      heading: 'CONTACT',
      availability:
        'Terbuka untuk kesempatan magang, kolaborasi proyek otomasi (n8n / MCP), maupun diskusi infrastruktur self-hosted.',
      focusTitle: 'Fokus',
      focusItems: ['Workflow Automation (n8n)', 'AI & MCP Integration', 'Docker & Cloudflare Infra'],
      locationTitle: 'Lokasi',
      locationValue: 'Surabaya, Jawa Timur, Indonesia.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      copyright: '© 2026 Dary Ahnaf Risqullah (@drynfr)',
    },
    projectDetail: {
      backHome: 'Kembali ke Beranda',
      nextProject: 'Proyek Berikutnya',
      connect: "Let's Connect",
      role: 'Peran',
      year: 'Tahun',
      stack: 'Tech Stack',
      modulesTitle: 'Arsitektur & Modul Utama',
      setupTitle: 'Langkah Setup',
      downloadPackTitle: 'Template & Panduan Setup',
      downloadPackDesc:
        'Paket lengkap berisi file workflow n8n (.json), template database Excel/Google Sheets, struktur folder Drive, dan panduan setup lengkap (.md).',
      downloadZip: 'Download Paket Lengkap (.ZIP)',
      downloadJson: 'Download Workflow (.JSON)',
      downloadGuide: 'Panduan Setup (.MD)',
      jsonPreviewTitle: 'Preview Workflow JSON',
      loadingJson: 'Memuat struktur workflow...',
      copyJson: 'Salin JSON',
      copied: 'Tersalin',
      importNote: 'Import ke n8n, lalu hubungkan kredensial akun dan URL Google Sheets Anda di panel Credentials.',
      privateNoticeTitle: 'Personal Use — In Development',
      privateNoticeBody:
        'Sistem ini dibangun untuk kebutuhan manajemen kuliah pribadi dan masih terus dikembangkan, sehingga file workflow tidak dipublikasikan.',
      galleryTitle: 'Hasil & Tampilan Sistem',
      zoomHint: 'Klik gambar untuk memperbesar',
      notFoundTitle: 'Proyek Tidak Ditemukan',
      notFoundBody: 'Halaman proyek yang kamu cari tidak tersedia.',
    },
  },
  en: {
    nav: {
      about: 'Profile',
      automation: 'Stack',
      works: 'Projects',
      capabilities: 'Capabilities',
      guestbook: 'Guestbook',
      contact: 'Contact',
      connect: "Let's Connect",
    },
    hero: {
      greetingSuffix: 'I’m',
      role: 'Workflow Automation (n8n / MCP) & IT Infrastructure',
      subheadline: 'B.Sc. Informatics Student — Universitas 17 Agustus 1945 Surabaya',
      bio: 'Building end-to-end workflow automation with n8n, Model Context Protocol (MCP), AI Agents, and self-hosted infrastructure powered by Docker and Cloudflare Tunnel.',
      ctaProjects: 'View Projects',
      ctaGithub: 'GitHub',
      ctaConnect: 'Get in Touch',
      bgTag: 'AUTOMATION • N8N • MCP',
    },
    about: {
      marquee: 'ABOUT',
      bioLead:
        'I am Dary Ahnaf Risqullah (@drynfr), an Informatics undergraduate at UNTAG Surabaya focusing on Workflow Automation (n8n, MCP, AI Agents) and Self-Hosted IT Infrastructure.',
      bioMuted:
        'Driven by systems efficiency and computer networking, I architect end-to-end automation pipelines, practical AI integrations, and self-hosted Docker environments.',
      educationTitle: 'Education',
      educationSchool: 'Universitas 17 Agustus 1945 Surabaya',
      educationDegree: 'B.Sc. in Informatics Engineering',
      educationPeriod: '2024 – Present',
      educationGpa: 'GPA 3.56 / 4.00',
      experienceTitle: 'Internship Experience',
      exp1Role: 'Creative Social Media Intern',
      exp1Place: 'by.domestika (Domestika Door)',
      exp1Period: '2023',
      exp1Desc: 'Produced visual campaigns, managed publishing schedules, and explored digital workflow automation.',
      exp2Role: 'IT & Automation Intern',
      exp2Place: 'CV. OTW Computer (Maspion Square)',
      exp2Period: 'Internship',
      exp2Desc: 'Hardware technical support, troubleshooting, and building an automated Instagram content production pipeline.',
      certTitle: 'Certification',
      certName: 'CCNAv7: Introduction to Networks',
      certIssuer: 'Cisco Networking Academy',
      certYear: '2021',
      avatarCaption: '@drynfr — Surabaya, ID',
    },
    stack: {
      heading: 'CORE FOCUS & STACK',
      subheading: 'Core technologies and daily engineering tools',
      viewLabel: 'Explore',
      skillsLabel: 'Skills & Tools',
      ribbonCaption: 'Tools ecosystem',
    },
    works: {
      heading: 'WORKS',
      filterTag: 'Automation & MCP',
      viewProject: 'View Project',
      shareableBadge: 'Template Included',
      privateBadge: 'Personal Use • In Development',
    },
    capabilities: {
      heading: 'CAPABILITIES',
      intro:
        'Engineering resilient automation pipelines, connecting AI models to real tools via MCP, and operating lean self-hosted infrastructure.',
      contactCta: 'Start a Conversation',
      pillars: [
        {
          title: 'Workflow Automation',
          subtitle: 'End-to-End Orchestration',
          items: ['n8n Self-Hosted', 'Human-in-the-Loop Telegram Bot', 'Content & Notification Pipelines', 'Error Recovery & Retry Logic'],
        },
        {
          title: 'AI & MCP Integration',
          subtitle: 'Context-Aware Agents',
          items: ['Model Context Protocol (MCP)', 'Multi-Agent Routing & Tool Calling', 'Google Drive, Sheets & Calendar Sync', 'Document & Image Summarization'],
        },
        {
          title: 'Self-Hosted Infra',
          subtitle: 'Docker & Edge Routing',
          items: ['Docker & Docker Compose', 'Cloudflare Tunnel (Zero Trust)', 'Server Monitoring (Beszel)', 'Linux Networking & CCNA Basics'],
        },
      ],
    },
    guestbook: {
      marquee: 'GUESTBOOK',
      subtitle: 'Leave a note, feedback, or say hello.',
      localTimeLabel: 'Surabaya Time (WIB)',
      visitorsLabel: 'Total Visits',
      nameLabel: 'Name',
      namePlaceholder: 'Your name or handle',
      messageLabel: 'Message',
      messagePlaceholder: 'Write a short message...',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      successMsg: 'Message sent.',
      emptyMsg: 'No messages yet. Be the first to sign the guestbook.',
      errorFallback: 'Could not send message. Please try again shortly.',
    },
    contact: {
      heading: 'CONTACT',
      availability:
        'Open for internships, workflow automation collaborations (n8n / MCP), and self-hosted infrastructure projects.',
      focusTitle: 'Focus',
      focusItems: ['Workflow Automation (n8n)', 'AI & MCP Integration', 'Docker & Cloudflare Infra'],
      locationTitle: 'Location',
      locationValue: 'Surabaya, East Java, Indonesia.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      githubLabel: 'GitHub',
      copyright: '© 2026 Dary Ahnaf Risqullah (@drynfr)',
    },
    projectDetail: {
      backHome: 'Back to Home',
      nextProject: 'Next Project',
      connect: "Let's Connect",
      role: 'Role',
      year: 'Year',
      stack: 'Tech Stack',
      modulesTitle: 'Architecture & Core Modules',
      setupTitle: 'Setup Steps',
      downloadPackTitle: 'Template & Setup Guide',
      downloadPackDesc:
        'Complete bundle containing the n8n workflow (.json), Google Sheets database template (.xlsx), Drive folder layout, and full setup guide (.md).',
      downloadZip: 'Download Full Pack (.ZIP)',
      downloadJson: 'Download Workflow (.JSON)',
      downloadGuide: 'Setup Guide (.MD)',
      jsonPreviewTitle: 'Workflow JSON Preview',
      loadingJson: 'Loading workflow structure...',
      copyJson: 'Copy JSON',
      copied: 'Copied',
      importNote: 'Import into n8n, then attach your own account credentials and Google Sheets URL inside Credentials.',
      privateNoticeTitle: 'Personal Use — In Development',
      privateNoticeBody:
        'Built for personal academic workflows and still actively evolving, so source workflow files are kept private.',
      galleryTitle: 'Outputs & System Views',
      zoomHint: 'Click any image to enlarge',
      notFoundTitle: 'Project Not Found',
      notFoundBody: 'The requested project page does not exist.',
    },
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'drynfr_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'id';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'en' ? 'en' : 'id';
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);

  return React.createElement(
    LanguageContext.Provider,
    { value: { lang, setLang, t: dictionary[lang] } },
    children
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
