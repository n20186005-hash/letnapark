'use client';

import type { AppLocale } from '@/data/site';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';

export default function Header({ locale, labels }: {
  locale: AppLocale;
  labels: typeof import('@/messages/en.json')['header'];
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg-secondary)' : 'linear-gradient(rgba(10, 22, 16, 0.32), rgba(10, 22, 16, 0.08))',
        borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href={`/${locale}`} className="font-display text-lg font-semibold tracking-tight" style={{ color: scrolled ? 'var(--text-primary)' : '#fff' }}>
          Letná Park
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {([
            { key: 'map', href: '#map' },
            { key: 'viewpoints', href: '#viewpoints' },
            { key: 'faq', href: '#faq' },
            { key: 'gallery', href: '#gallery-section' },
            { key: 'reviews', href: '#reviews' },
          ] as const).map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm font-medium transition-colors"
              style={{ color: scrolled ? 'var(--text-secondary)' : '#fff' }}
            >
              {labels[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle label={labels.toggleTheme} />
          <LanguageToggle locale={locale} label={labels.switchLanguage} />
        </div>
      </div>
    </header>
  );
}
