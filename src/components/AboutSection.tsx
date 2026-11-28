import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '../i18n';
import { MarqueeDivider } from './MarqueeDivider';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden bg-black">
      <MarqueeDivider label={t.about.marquee} />

      <div
        className="about-ambient-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="grid grid-cols-[112px_1fr] items-start gap-4 sm:grid-cols-[132px_1fr] sm:gap-6 lg:block">
              <div className="specular-glass p-1.5 lg:hidden">
                <div className="relative aspect-[8/9] w-full overflow-hidden border border-white/15 bg-[#0c0c0e]">
                  <img
                    src="/images/avatar.jpg"
                    alt="Dary Ahnaf Risqullah (@drynfr)"
                    width={264}
                    height={297}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top scale-[1.18] origin-[50%_14%] grayscale-[10%] contrast-[1.04]"
                  />
                </div>
                <p className="mt-1.5 text-center font-mono text-[10px] text-white/60">@drynfr</p>
              </div>

              <p className="text-base font-medium leading-snug text-white sm:text-xl lg:text-[2rem]">
                {t.about.bioLead}
              </p>
            </div>

            <p className="mt-5 text-base leading-relaxed text-white/55 sm:text-lg lg:text-xl">
              {t.about.bioMuted}
            </p>

            <div className="mt-12 grid gap-6 border-t border-white/15 pt-10 md:grid-cols-2">
              <div className="specular-glass flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-medium text-white/65">
                    <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                      <GraduationCap className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    <span>{t.about.educationTitle}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {t.about.educationDegree}
                  </h3>
                  <p className="mt-1 text-sm text-white/65">{t.about.educationSchool}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 font-mono text-xs text-white/55">
                  <span>{t.about.educationPeriod}</span>
                  <span className="border border-white/25 bg-white/[0.06] px-2.5 py-0.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                    {t.about.educationGpa}
                  </span>
                </div>
              </div>

              <div className="specular-glass flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-medium text-white/65">
                    <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                      <Award className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    </span>
                    <span>{t.about.certTitle}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {t.about.certName}
                  </h3>
                  <p className="mt-1 text-sm text-white/65">{t.about.certIssuer}</p>
                </div>

                <div className="mt-5 flex items-center justify-end border-t border-white/10 pt-3.5 font-mono text-xs text-white/55">
                  <span className="border border-white/25 bg-white/[0.06] px-2.5 py-0.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                    {t.about.certYear}
                  </span>
                </div>
              </div>
            </div>

            <div className="specular-glass mt-6 p-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-white/65">
                <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                  <Briefcase className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                </span>
                <span>{t.about.experienceTitle}</span>
              </div>

              <div className="mt-5 divide-y divide-white/10">
                <div className="pb-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {t.about.exp1Role}
                    </h3>
                    <span className="border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-white/65">
                      {t.about.exp1Period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/65">{t.about.exp1Place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{t.about.exp1Desc}</p>
                </div>

                <div className="pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {t.about.exp2Role}
                    </h3>
                    <span className="border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-white/65">
                      {t.about.exp2Period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/65">{t.about.exp2Place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{t.about.exp2Desc}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <div className="specular-glass p-3.5">
              <div className="relative aspect-[8/9] w-full overflow-hidden border border-white/15 bg-[#0c0c0e]">
                <img
                  src="/images/avatar.jpg"
                  alt="Dary Ahnaf Risqullah (@drynfr)"
                  width={600}
                  height={675}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top scale-[1.16] origin-[50%_12%] grayscale-[10%] contrast-[1.04]"
                />
              </div>
              <p className="mt-3 font-mono text-xs text-white/60">
                {t.about.avatarCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
