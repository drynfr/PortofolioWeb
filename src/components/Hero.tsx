import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-black pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="relative min-h-[340px] sm:min-h-[480px] lg:min-h-[600px]">
          <div
            className="pointer-events-none absolute inset-0 flex items-start justify-between pt-2 select-none"
            aria-hidden="true"
          >
            <div className="flex flex-col gap-3 font-bold text-[clamp(2.25rem,6vw,5.25rem)] leading-[1.08] tracking-tight text-white/35 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.95)_38%,rgba(0,0,0,0.9)_68%,rgba(0,0,0,0.06)_100%)]">
              <span>(2026)</span>
              <span>(2026)</span>
              <span>(2026)</span>
              <span>(2026)</span>
            </div>

            <div className="hidden flex-col gap-3 text-right font-bold text-[clamp(1.75rem,4.6vw,4.5rem)] leading-[1.12] tracking-tight uppercase text-white/35 sm:flex [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.95)_38%,rgba(0,0,0,0.9)_65%,rgba(0,0,0,0.06)_100%)]">
              <span>{t.hero.bgTag}</span>
              <span>{t.hero.bgTag}</span>
              <span>{t.hero.bgTag}</span>
              <span>{t.hero.bgTag}</span>
            </div>
          </div>

          <div className="relative z-10 pt-2 sm:pt-4">
            <div className="anim-box-snap relative inline-flex items-center border-[2.5px] border-white bg-black/55 px-4 py-3 sm:border-[3px] sm:px-6 sm:py-5">
              <span
                className="anim-handle-pop absolute -top-[8px] -left-[8px] h-[14px] w-[14px] bg-white sm:-top-[11px] sm:-left-[11px] sm:h-[20px] sm:w-[20px]"
                aria-hidden="true"
              />
              <span
                className="anim-handle-pop absolute -top-[8px] -right-[8px] h-[14px] w-[14px] bg-white sm:-top-[11px] sm:-right-[11px] sm:h-[20px] sm:w-[20px]"
                aria-hidden="true"
              />
              <span
                className="anim-handle-pop absolute -bottom-[8px] -left-[8px] h-[14px] w-[14px] bg-white sm:-bottom-[11px] sm:-left-[11px] sm:h-[20px] sm:w-[20px]"
                aria-hidden="true"
              />
              <span
                className="anim-handle-pop absolute -bottom-[8px] -right-[8px] h-[14px] w-[14px] bg-white sm:-bottom-[11px] sm:-right-[11px] sm:h-[20px] sm:w-[20px]"
                aria-hidden="true"
              />

              <svg
                className="anim-cursor-glide pointer-events-none absolute -right-6 -bottom-8 h-8 w-8 sm:-right-8 sm:-bottom-10 sm:h-11 sm:w-11"
                viewBox="0 0 42 46"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 3L37 19.5L21.5 24.5L15 41L4 3Z"
                  fill="#000000"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinejoin="miter"
                />
              </svg>

              <p className="whitespace-nowrap text-[clamp(2.35rem,6.8vw,6.15rem)] font-normal leading-none tracking-tight text-white">
                <span className="font-script text-[1.12em]">H</span>
                <span>a</span>
                <span className="font-script text-[1.08em]">l</span>
                <span>o, {t.hero.greetingSuffix}</span>
                <span
                  className="animate-caret ml-2 inline-block h-[0.92em] w-[3px] bg-white/35 align-middle"
                  aria-hidden="true"
                />
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex justify-end sm:mt-4 lg:-mt-2">
            <h1 className="sr-only">Dary Ahnaf Risqullah (@drynfr)</h1>
            <div className="w-[84%] max-w-[880px] overflow-hidden sm:w-[74%] lg:w-[68%]">
              <img
                src="/images/dary-hero.png"
                alt="Dary"
                width={920}
                height={397}
                fetchPriority="high"
                className="anim-mask-up-1 block h-auto w-full select-none [image-rendering:pixelated]"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10">
          <div className="anim-line-draw h-px w-full bg-white/20" aria-hidden="true" />
          <div className="anim-fade-up grid gap-8 pt-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-white/50">
                DARY AHNAF RISQULLAH • @DRYNFR
              </p>
              <p className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                {t.hero.role}
              </p>
              <p className="mt-2 text-sm text-white/60 sm:text-base">
                {t.hero.subheadline}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/50 sm:text-lg">
                {t.hero.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 lg:col-span-5 lg:justify-end">
              <a href="#works" className="brutal-link text-base font-medium text-white sm:text-lg">
                <span>{t.hero.ctaProjects}</span>
                <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/drynfr"
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-link text-base font-medium text-white/80 hover:text-white sm:text-lg"
              >
                <span>{t.hero.ctaGithub}</span>
                <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="brutal-link text-base font-medium text-white/80 hover:text-white sm:text-lg"
              >
                <span>{t.hero.ctaConnect}</span>
                <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
