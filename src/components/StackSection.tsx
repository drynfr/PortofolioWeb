import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n';
import { coreFocusRows, skillTools, type SkillToolId } from '../data/projects';

const ToolIcon: React.FC<{ id: SkillToolId }> = ({ id }) => {
  switch (id) {
    case 'n8n':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="5" cy="12" r="2.5" />
          <circle cx="12" cy="7" r="2.5" />
          <circle cx="19" cy="12" r="2.5" />
          <circle cx="12" cy="17" r="2.5" />
          <path d="M7.2 10.8L9.8 8.2M14.2 8.2L16.8 10.8M7.2 13.2L9.8 15.8M14.2 15.8L16.8 13.2" />
        </svg>
      );
    case 'mcp':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="7" height="7" />
          <rect x="14" y="4" width="7" height="7" />
          <rect x="8.5" y="13" width="7" height="7" />
          <path d="M10 7.5H14M6.5 11V16.5H8.5M17.5 11V16.5H15.5" />
        </svg>
      );
    case 'vscode':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16.5 3L21 5.2V18.8L16.5 21L7.5 13.5L4 16.5L2.5 15.5V8.5L4 7.5L7.5 10.5L16.5 3Z" strokeLinejoin="round" />
          <path d="M16.5 3V21" />
        </svg>
      );
    case 'github':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 13h18c0 4-3 7-8 7s-8-2.5-10-7Z" strokeLinejoin="round" />
          <rect x="6" y="9" width="3" height="3" />
          <rect x="10" y="9" width="3" height="3" />
          <rect x="14" y="9" width="3" height="3" />
          <rect x="10" y="5.5" width="3" height="3" />
        </svg>
      );
    case 'python':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3H9a3 3 0 0 0-3 3v3h6v1.5H6a3 3 0 0 0-3 3V16a3 3 0 0 0 3 3h2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 21h3a3 3 0 0 0 3-3v-3h-6v-1.5h6a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3h-2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="6" r="0.8" fill="currentColor" />
          <circle cx="15" cy="18" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'photoshop':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" />
          <text x="12" y="15.5" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" fontFamily="monospace" fontWeight="700">
            Ps
          </text>
        </svg>
      );
    case 'adobe':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14.5 4H21V20L14.5 4ZM9.5 4H3V20L9.5 4ZM12 10.5L15.5 20H13L12 17H9.5L12 10.5Z" strokeLinejoin="round" />
        </svg>
      );
    case 'msword':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" />
          <path d="M6.5 8L8.5 16L12 10.5L15.5 16L17.5 8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const StackSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="stack" className="border-t border-white/20 bg-black py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div>
          <h2 className="text-3xl font-normal tracking-wide uppercase text-white sm:text-4xl">
            {t.stack.heading}
          </h2>
          <p className="mt-2 text-sm text-white/55 sm:text-base">{t.stack.subheading}</p>
        </div>

        <div className="mt-12 grid gap-y-5 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {coreFocusRows.map((item) =>
            item.href ? (
              <Link
                key={item.name}
                to={item.href}
                className="group flex items-baseline justify-between border-b border-white/25 pb-4 transition-colors hover:border-white"
              >
                <div>
                  <span className="block text-2xl font-bold tracking-tight text-white transition-opacity group-hover:opacity-80 sm:text-3xl lg:text-4xl">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs text-white/55">
                    {item.tag}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-white/75 transition-colors group-hover:text-white">
                  {t.stack.viewLabel}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ) : (
              <div
                key={item.name}
                className="flex items-baseline justify-between border-b border-white/15 pb-4"
              >
                <div>
                  <span className="block text-2xl font-bold tracking-tight text-white/45 sm:text-3xl lg:text-4xl">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs text-white/35">
                    {item.tag}
                  </span>
                </div>
              </div>
            )
          )}
        </div>

        <div className="mt-16 border-t border-white/15 pt-10">
          <p className="text-sm font-medium text-white/60">{t.stack.skillsLabel}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {skillTools.map((tool) => (
              <span
                key={tool.id}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#0a0a0a] px-3.5 py-2 text-xs text-white/85 sm:text-sm"
              >
                <ToolIcon id={tool.id} />
                <span>{tool.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 border-y border-white/15 bg-[#0a0a0a] py-5">
        <div className="overflow-hidden" aria-label={t.stack.ribbonCaption}>
          <div className="animate-marquee-slow">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-6 pr-6">
                {skillTools.map((tool) => (
                  <div
                    key={`${dup}-${tool.id}`}
                    className="flex items-center gap-3 border border-white/15 bg-black px-5 py-3 text-white/80"
                  >
                    <ToolIcon id={tool.id} />
                    <span className="text-sm whitespace-nowrap">{tool.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
