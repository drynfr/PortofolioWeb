import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileArchive,
  FileText,
  Lock,
  Maximize2,
} from 'lucide-react';
import { useLanguage } from '../i18n';
import { projects } from '../data/projects';
import { MarqueeDivider } from '../components/MarqueeDivider';
import { ImageLightbox } from '../components/ImageLightbox';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [jsonText, setJsonText] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : undefined;
  const nextProject = projects[(currentIndex + 1) % projects.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLightboxIndex(null);
    setCopied(false);
    setJsonText(null);
    if (project) {
      document.title = `${project.title} — Dary Ahnaf Risqullah (@drynfr)`;
    }
    return () => {
      document.title = 'Dary Ahnaf Risqullah (@drynfr) — Workflow Automation & IT Infrastructure';
    };
  }, [slug, project]);

  useEffect(() => {
    if (!project?.isPublicDownload || !project.downloadJsonPath) return;
    let active = true;

    fetch(project.downloadJsonPath)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed'))))
      .then((text) => {
        if (active) setJsonText(text);
      })
      .catch(() => {
        if (active) setJsonText(null);
      });

    return () => {
      active = false;
    };
  }, [project]);

  if (!project) {
    return (
      <main className="mx-auto max-w-[1400px] px-5 py-28 text-center sm:px-8">
        <h1 className="text-3xl font-bold text-white">{t.projectDetail.notFoundTitle}</h1>
        <p className="mt-3 text-white/55">{t.projectDetail.notFoundBody}</p>
        <Link to="/" className="brutal-link mt-8 inline-flex text-base text-white">
          <ArrowLeft className="h-4 w-4" />
          <span>{t.projectDetail.backHome}</span>
        </Link>
      </main>
    );
  }

  const lines = jsonText ? jsonText.split('\n') : [];
  const previewSnippet = jsonText
    ? lines.slice(0, 140).join('\n') + (lines.length > 140 ? '\n  ...' : '')
    : null;

  const handleCopyJson = async () => {
    if (!jsonText) return;
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="bg-black">
      <MarqueeDivider label="WORKS" size="giant" />

      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.projectDetail.backHome}</span>
        </Link>

        <div className="anim-fade-up mt-10 grid gap-10 border-b border-white/20 pb-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-1.5 border px-3 py-1 text-xs ${
                  project.isPublicDownload
                    ? 'border-white/80 text-white'
                    : 'border-white/30 text-white/75'
                }`}
              >
                {project.isPublicDownload ? (
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {project.isPublicDownload ? t.works.shareableBadge : t.works.privateBadge}
              </span>
              <span className="font-mono text-sm text-white/45">({project.year})</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-3 text-sm text-white/60">{project.metrics[lang]}</p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {project.fullDesc[lang]}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 text-sm">
              <div>
                <span className="block text-xs text-white/45">{t.projectDetail.role}</span>
                <span className="mt-1 block text-white">{project.role[lang]}</span>
              </div>
              <div>
                <span className="block text-xs text-white/45">{t.projectDetail.year}</span>
                <span className="mt-1 block text-white">{project.year}</span>
              </div>
              <div className="col-span-2">
                <span className="block text-xs text-white/45">{t.projectDetail.stack}</span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/20 bg-[#0a0a0a] px-2.5 py-1 text-xs text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative block w-full overflow-hidden border border-white/20 bg-[#080808] text-left cursor-zoom-in"
              aria-label={`${project.screenshots[0].tabLabel[lang]} — ${t.projectDetail.zoomHint}`}
            >
              <img
                src={project.screenshots[0].src}
                alt={project.screenshots[0].alt[lang]}
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-white/30 bg-black/85 px-2.5 py-1 text-xs text-white opacity-90 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.screenshots[0].tabLabel[lang]}</span>
              </span>
            </button>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              {project.screenshots[0].caption[lang]}
            </p>
          </div>
        </div>

        <section className="border-b border-white/20 py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-medium text-white sm:text-2xl">
              {t.projectDetail.galleryTitle}
            </h2>
            <span className="text-xs text-white/45">{t.projectDetail.zoomHint}</span>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <figure key={shot.id} className="space-y-3">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full overflow-hidden border border-white/20 bg-[#080808] text-left cursor-zoom-in"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt[lang]}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-white/30 bg-black/85 px-2.5 py-1 text-xs text-white">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{shot.tabLabel[lang]}</span>
                  </span>
                </button>
                <figcaption className="text-sm leading-relaxed text-white/60">
                  {shot.caption[lang]}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-b border-white/20 py-14">
          <h2 className="text-xl font-medium text-white sm:text-2xl">
            {t.projectDetail.modulesTitle}
          </h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-2">
            {project.architectureModules[lang].map((mod, i) => (
              <li
                key={mod.title}
                className="flex gap-4 border border-white/15 bg-[#0a0a0a] p-6"
              >
                <span className="font-mono text-sm font-semibold text-white/45">0{i + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-white">{mod.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{mod.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {project.isPublicDownload ? (
          <section className="space-y-12 border-b border-white/20 py-14">
            <div className="border border-white/25 bg-[#0a0a0a] p-6 sm:p-8">
              <h2 className="text-xl font-medium text-white sm:text-2xl">
                {t.projectDetail.downloadPackTitle}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
                {t.projectDetail.downloadPackDesc}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.downloadZipPath && (
                  <a
                    href={project.downloadZipPath}
                    download
                    className="inline-flex items-center gap-2 border border-white bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
                  >
                    <FileArchive className="h-4 w-4" aria-hidden="true" />
                    <span>{t.projectDetail.downloadZip}</span>
                  </a>
                )}

                {project.downloadJsonPath && (
                  <a
                    href={project.downloadJsonPath}
                    download
                    className="inline-flex items-center gap-2 border border-white/30 bg-black px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.projectDetail.downloadJson}</span>
                  </a>
                )}

                {project.downloadGuidePath && (
                  <a
                    href={project.downloadGuidePath}
                    download
                    className="inline-flex items-center gap-2 border border-white/25 bg-black px-5 py-3 text-sm text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.projectDetail.downloadGuide}</span>
                  </a>
                )}
              </div>
            </div>

            {project.setupSteps && (
              <div>
                <h2 className="text-xl font-medium text-white sm:text-2xl">
                  {t.projectDetail.setupTitle}
                </h2>
                <ol className="mt-5 space-y-3.5">
                  {project.setupSteps[lang].map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-white/75 sm:text-base"
                    >
                      <span className="mt-0.5 font-mono text-xs text-white/45">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="border border-white/20 bg-[#0a0a0a]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-4">
                <span className="text-sm font-medium text-white">
                  {t.projectDetail.jsonPreviewTitle}
                </span>

                <button
                  type="button"
                  onClick={handleCopyJson}
                  disabled={!jsonText}
                  className="inline-flex items-center gap-2 border border-white/30 bg-black px-3.5 py-2 text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-black disabled:opacity-40 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? t.projectDetail.copied : t.projectDetail.copyJson}</span>
                </button>
              </div>

              <pre className="max-h-[420px] overflow-auto p-5 font-mono text-xs leading-relaxed text-white/80">
                <code>{previewSnippet ?? t.projectDetail.loadingJson}</code>
              </pre>

              <div className="border-t border-white/15 bg-black px-5 py-3 text-xs text-white/55">
                {t.projectDetail.importNote}
              </div>
            </div>
          </section>
        ) : (
          <section className="border-b border-white/20 py-12">
            <div className="border border-white/20 bg-[#0a0a0a] p-6">
              <div className="flex items-center gap-2.5 text-sm font-medium text-white">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{t.projectDetail.privateNoticeTitle}</span>
              </div>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
                {t.projectDetail.privateNoticeBody}
              </p>
            </div>
          </section>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <Link to="/" className="brutal-link text-sm font-medium text-white sm:text-base">
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            <span>{t.projectDetail.backHome}</span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="brutal-link text-sm font-medium text-white sm:text-base"
          >
            <span>
              {t.projectDetail.nextProject}: {nextProject.title}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a href="#contact" className="brutal-link text-sm font-medium text-white sm:text-base">
            <span>{t.projectDetail.connect}</span>
            <ArrowUpRight className="brutal-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <ImageLightbox
        screenshots={project.screenshots}
        activeIndex={lightboxIndex}
        lang={lang}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
};
