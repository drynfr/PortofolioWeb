import React from 'react';
import { ArrowUpRight, Cpu, Server, Workflow, Terminal, ShieldCheck, Layers } from 'lucide-react';
import { useLanguage } from '../i18n';

export const CapabilitiesSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="capabilities" className="border-t border-white/20 bg-black py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-normal tracking-wide uppercase text-white sm:text-4xl">
              {t.capabilities.heading}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              {t.capabilities.intro}
            </p>
            <div className="mt-6">
              <a href="#contact" className="brutal-link text-sm font-medium text-white sm:text-base">
                <span>{t.capabilities.contactCta}</span>
                <ArrowUpRight className="brutal-arrow h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <div
              className="inline-flex flex-wrap items-center justify-center gap-6 rounded-full border border-white/25 px-8 py-5 text-white/45"
              aria-hidden="true"
            >
              <Workflow className="h-7 w-7" strokeWidth={1.3} />
              <Cpu className="h-7 w-7" strokeWidth={1.3} />
              <Server className="h-7 w-7" strokeWidth={1.3} />
              <Terminal className="h-7 w-7" strokeWidth={1.3} />
              <ShieldCheck className="h-7 w-7" strokeWidth={1.3} />
              <Layers className="h-7 w-7" strokeWidth={1.3} />
            </div>
          </div>
        </div>

        <div className="mt-16 grid border-t border-white/20 md:grid-cols-3 md:divide-x md:divide-white/20">
          {t.capabilities.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="border-b border-white/15 py-10 md:border-b-0 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <h3 className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-white/50">{pillar.subtitle}</p>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/70">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-white/55" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
