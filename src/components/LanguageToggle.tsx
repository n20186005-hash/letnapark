'use client';

import { useRouter, usePathname } from 'next/navigation';
import { LOCALES, type AppLocale } from '@/data/site';
import { useState, useRef, useEffect } from 'react';

const labels: Record<string, string> = {
  cs: 'Čeština',
  zh: '中文',
  en: 'English',
};

export default function LanguageToggle({ locale, label }: { locale: AppLocale; label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function switchLocale(next: AppLocale) {
    setOpen(false);
    trigger.current?.focus();

    if (next === locale) return;

    const segments = pathname.split('/').filter(Boolean);
    
    // Remove current locale prefix if present
    if (LOCALES.includes(segments[0] as AppLocale)) {
      segments.shift();
    }
    
    // Construct new path
    const pathWithoutLocale = segments.length > 0 ? `/${segments.join('/')}` : '/';
    
    // Keep the current section when switching languages within a guide.
    const target = '/' + next + (pathWithoutLocale === '/' ? '' : pathWithoutLocale);
    router.push(target + window.location.search + window.location.hash);
  }

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
        style={{
          background: 'var(--tag-bg)',
          color: 'var(--tag-text)',
        }}
        ref={trigger}
        aria-label={labels[locale] + ' · ' + label}
        aria-expanded={open}
        aria-controls={open ? 'language-options' : undefined}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        {labels[locale]}
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`transition-transform ${open ? 'rotate-180' : ''}`}>
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>

      {open && (
        <div
          id="language-options"
          className="absolute right-0 mt-2 w-40 rounded-lg shadow-lg overflow-hidden z-50"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
        >
          {LOCALES.map((loc) => (
            <button
              key={loc}
              lang={loc}
              aria-current={loc === locale ? 'true' : undefined}
              onClick={() => switchLocale(loc)}
              className="w-full text-left px-4 py-2.5 text-sm transition-colors"
              style={{
                color: loc === locale ? 'var(--accent)' : 'var(--text-primary)',
                fontWeight: loc === locale ? 600 : 400,
                background: 'transparent',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-tertiary)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {labels[loc]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
