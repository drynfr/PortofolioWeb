import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';

export const ContactFooter: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="border-t border-white/20 bg-black pt-16 pb-12 sm:pt-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <h2 className="text-3xl font-normal tracking-wide uppercase text-white sm:text-4xl">
          {t.contact.heading}
        </h2>

        <div className="mt-10 grid gap-8 border-b border-white/20 pb-14 md:grid-cols-3">
          <div>
            <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-base">
              {t.contact.availability}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-white/45">{t.contact.focusTitle}</p>
            <ul className="mt-3 space-y-1.5 text-sm text-white/80">
              {t.contact.focusItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-white/45">{t.contact.locationTitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {t.contact.locationValue}
            </p>
            <p className="mt-2 font-mono text-xs text-white/50">dary3281@gmail.com</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <a
              href="mailto:dary3281@gmail.com"
              className="brutal-link text-lg font-medium text-white sm:text-xl"
            >
              <span>{t.contact.emailLabel}</span>
              <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="https://wa.me/6281334178282"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-link text-lg font-medium text-white sm:text-xl"
            >
              <span>{t.contact.whatsappLabel}</span>
              <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/drynfr"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-link text-lg font-medium text-white sm:text-xl"
            >
              <span>{t.contact.githubLabel}</span>
              <ArrowUpRight className="brutal-arrow h-5 w-5" aria-hidden="true" />
            </a>
          </div>

          <p className="text-xs text-white/45">{t.contact.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
