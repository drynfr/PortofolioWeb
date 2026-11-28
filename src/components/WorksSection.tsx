import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock, Download } from 'lucide-react';
import { useLanguage } from '../i18n';
import { projects, type ProjectItem } from '../data/projects';

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({ project, index }) => {
  const { lang, t } = useLanguage();
  const [activeShot, setActiveShot] = useState(0);
  const isEven = index % 2 === 1;
  const currentShot = project.screenshots[activeShot] ?? project.screenshots[0];

  return (
    <article className="grid gap-8 border-b border-white/15 pb-16 lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="border border-white/20 bg-[#080808]">
          <Link
            to={`/projects/${project.slug}`}
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-black"
            aria-label={`${project.title} — ${t.works.viewProject}`}
          >
            <img
              src={currentShot.src}
              alt={currentShot.alt[lang]}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 px-4 py-2.5">
            <div className="flex items-center gap-1.5" role="tablist" aria-label={project.title}>
              {project.screenshots.map((shot, shotIdx) => (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={shotIdx === activeShot}
                  onClick={() => setActiveShot(shotIdx)}
                  className={`px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                    shotIdx === activeShot
                      ? 'bg-white text-black font-medium'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {shot.tabLabel[lang]}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-white/45">
              {project.metrics[lang]}
            </span>
          </div>
        </div>
      </div>

      <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs ${
              project.isPublicDownload
                ? 'border-white/70 text-white'
                : 'border-white/25 text-white/65'
            }`}
          >
            {project.isPublicDownload ? (
              <Download className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Lock className="h-3 w-3" aria-hidden="true" />
            )}
            {project.isPublicDownload ? t.works.shareableBadge : t.works.privateBadge}
          </span>
          <span className="font-mono text-xs text-white/45">({project.year})</span>
        </div>

        <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          <Link to={`/projects/${project.slug}`} className="transition-opacity hover:opacity-80">
            {project.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm text-white/55">{project.role[lang]}</p>

        <p className="mt-5 text-sm leading-relaxed text-white/65 sm:text-base">
          {project.shortDesc[lang]}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-white/15 bg-[#0a0a0a] px-2.5 py-1 text-xs text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to={`/projects/${project.slug}`}
            className="brutal-link text-base font-medium text-white"
          >
            <span>{t.works.viewProject}</span>
            <ArrowUpRight className="brutal-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const WorksSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="works" className="relative overflow-hidden bg-black py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none"
        aria-hidden="true"
      >
        <p className="whitespace-nowrap text-center text-[11rem] font-extrabold leading-none tracking-[0.06em] text-white/[0.04] uppercase sm:text-[16rem]">
          WORKS WORKS WORKS
        </p>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
          <h2 className="text-3xl font-normal tracking-wide uppercase text-white sm:text-4xl">
            {t.works.heading}
          </h2>
          <span className="text-sm text-white/55">{t.works.filterTag}</span>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
