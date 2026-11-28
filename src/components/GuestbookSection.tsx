import React, { useEffect, useState, useRef } from 'react';
import { ArrowUp, Clock, Eye, Send } from 'lucide-react';
import { useLanguage } from '../i18n';
import { MarqueeDivider } from './MarqueeDivider';

interface GuestbookEntry {
  id: number;
  name: string;
  message: string;
  created_at: string;
}

const LOCAL_FALLBACK_KEY = 'drynfr_guestbook_preview';

function formatWibClock(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

function formatEntryDate(iso: string, lang: 'id' | 'en'): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
}

export const GuestbookSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [clock, setClock] = useState<string>(() => formatWibClock(new Date()));
  const [views, setViews] = useState<number | null>(null);
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [isLocalFallback, setIsLocalFallback] = useState(false);

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const hasCountedView = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(formatWibClock(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function initData() {
      try {
        const method = hasCountedView.current ? 'GET' : 'POST';
        hasCountedView.current = true;
        const vRes = await fetch('/api/views', { method });
        if (vRes.ok) {
          const vData = (await vRes.json()) as { views?: number };
          if (active && typeof vData.views === 'number') {
            setViews(vData.views);
          }
        } else {
          throw new Error('Views API unavailable');
        }
      } catch {
        if (active) {
          setIsLocalFallback(true);
          setViews(1);
        }
      }

      try {
        const gRes = await fetch('/api/guestbook');
        if (gRes.ok) {
          const gData = (await gRes.json()) as { entries?: GuestbookEntry[] };
          if (active && Array.isArray(gData.entries)) {
            setEntries(gData.entries);
          }
        } else {
          throw new Error('Guestbook API unavailable');
        }
      } catch {
        if (active) {
          setIsLocalFallback(true);
          try {
            const raw = window.localStorage.getItem(LOCAL_FALLBACK_KEY);
            if (raw) {
              setEntries(JSON.parse(raw) as GuestbookEntry[]);
            }
          } catch {
            setEntries([]);
          }
        }
      }
    }

    initData();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length > 40 || !trimmedMessage || trimmedMessage.length > 250) {
      setFeedback({ type: 'error', text: t.guestbook.errorFallback });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        entry?: GuestbookEntry;
        error?: string;
      };

      if (!res.ok) {
        if (isLocalFallback) {
          const localEntry: GuestbookEntry = {
            id: Date.now(),
            name: trimmedName,
            message: trimmedMessage,
            created_at: new Date().toISOString(),
          };
          const next = [localEntry, ...entries].slice(0, 30);
          setEntries(next);
          window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(next));
          setName('');
          setMessage('');
          setFeedback({ type: 'success', text: t.guestbook.successMsg });
          return;
        }
        setFeedback({ type: 'error', text: data.error || t.guestbook.errorFallback });
        return;
      }

      if (data.entry) {
        setEntries((prev) => [data.entry!, ...prev]);
      }
      setName('');
      setMessage('');
      setFeedback({ type: 'success', text: t.guestbook.successMsg });
    } catch {
      if (isLocalFallback) {
        const localEntry: GuestbookEntry = {
          id: Date.now(),
          name: trimmedName,
          message: trimmedMessage,
          created_at: new Date().toISOString(),
        };
        const next = [localEntry, ...entries].slice(0, 30);
        setEntries(next);
        window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(next));
        setName('');
        setMessage('');
        setFeedback({ type: 'success', text: t.guestbook.successMsg });
      } else {
        setFeedback({ type: 'error', text: t.guestbook.errorFallback });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="guestbook" className="bg-black">
      <MarqueeDivider label={t.guestbook.marquee} reverse />

      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
          <p className="max-w-xl text-base text-white/70 sm:text-lg">{t.guestbook.subtitle}</p>

          <div className="flex flex-wrap items-center gap-4">
            <div className="border border-white/20 bg-[#0a0a0a] px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Clock className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                <span>{t.guestbook.localTimeLabel}</span>
              </div>
              <p className="mt-1 font-mono text-lg font-semibold text-white">{clock} WIB</p>
            </div>

            <div className="border border-white/20 bg-[#0a0a0a] px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-white/50">
                <Eye className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                <span>{t.guestbook.visitorsLabel}</span>
              </div>
              <p className="mt-1 font-mono text-lg font-semibold text-white">
                {views !== null ? views.toLocaleString('id-ID') : '—'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="border border-white/20 bg-[#0a0a0a] p-6 lg:col-span-5"
          >
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="gb-website">Website</label>
              <input
                id="gb-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="gb-name" className="text-xs font-medium text-white/80">
                  {t.guestbook.nameLabel}
                </label>
                <span className="font-mono text-[11px] text-white/40">{name.length}/40</span>
              </div>
              <input
                id="gb-name"
                name="name"
                type="text"
                required
                maxLength={40}
                autoComplete="name"
                placeholder={t.guestbook.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <label htmlFor="gb-message" className="text-xs font-medium text-white/80">
                  {t.guestbook.messageLabel}
                </label>
                <span className="font-mono text-[11px] text-white/40">{message.length}/250</span>
              </div>
              <textarea
                id="gb-message"
                name="message"
                required
                rows={4}
                maxLength={250}
                placeholder={t.guestbook.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full resize-none border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 border px-3 py-2 text-xs ${
                  feedback.type === 'success'
                    ? 'border-white/40 bg-white/10 text-white'
                    : 'border-red-400/50 bg-red-950/40 text-red-200'
                }`}
              >
                {feedback.text}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-white bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{submitting ? t.guestbook.submittingBtn : t.guestbook.submitBtn}</span>
            </button>
          </form>

          <div className="lg:col-span-7">
            {entries.length === 0 ? (
              <div className="flex h-full min-h-[240px] items-center justify-center border border-white/15 bg-[#0a0a0a] p-8 text-center">
                <p className="text-sm text-white/45">{t.guestbook.emptyMsg}</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {entries.map((entry) => (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between border border-white/15 bg-[#0a0a0a] p-5"
                  >
                    <p className="text-sm leading-relaxed text-white/80 break-words">
                      &ldquo;{entry.message}&rdquo;
                    </p>
                    <div className="mt-5 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
                      <span className="truncate text-sm font-semibold text-white">
                        {entry.name}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-white/40">
                        {formatEntryDate(entry.created_at, lang)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex justify-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0a0a0a] text-white transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
