import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'stack', label: t.nav.automation },
    { id: 'works', label: t.nav.works },
    { id: 'capabilities', label: t.nav.capabilities },
    { id: 'guestbook', label: t.nav.guestbook },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="anim-nav-in sticky top-0 z-50 h-[71px] w-full border-b border-white/15 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 text-white"
          aria-label="@drynfr Home"
        >
          <span className="font-script text-3xl leading-none text-white transition-opacity group-hover:opacity-75">
            D
          </span>
          <span className="font-mono text-sm tracking-wider text-white/90">
            @drynfr
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleSectionClick(e, item.id)}
              className="text-xs font-medium tracking-[0.14em] uppercase text-white/45 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div
            className="flex items-center border border-white/20 text-xs font-mono"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'id' ? 'bg-white text-black font-semibold' : 'text-white/50 hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                lang === 'en' ? 'bg-white text-black font-semibold' : 'text-white/50 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="/#contact"
            onClick={(e) => handleSectionClick(e, 'contact')}
            className="brutal-link text-sm font-medium text-white"
          >
            <span>{t.nav.connect}</span>
            <ArrowUpRight className="brutal-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <div className="flex items-center border border-white/20 text-xs font-mono">
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`px-2 py-1 cursor-pointer ${
                lang === 'id' ? 'bg-white text-black font-semibold' : 'text-white/50'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 cursor-pointer ${
                lang === 'en' ? 'bg-white text-black font-semibold' : 'text-white/50'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="border border-white/20 p-2 text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/20 bg-black px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                className="border-b border-white/10 pb-3 text-sm tracking-[0.14em] uppercase text-white/75 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={(e) => handleSectionClick(e, 'contact')}
              className="brutal-link mt-2 w-fit text-sm font-medium text-white"
            >
              <span>{t.nav.connect}</span>
              <ArrowUpRight className="brutal-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
