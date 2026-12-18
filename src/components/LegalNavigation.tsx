import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/data/site';
import LanguageToggle from './LanguageToggle';

export default function LegalNavigation() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations('header');

  return (
    <header className="mb-10 flex items-center justify-between gap-3 [&_button]:min-h-11 [&>div]:shrink-0">
      <a
        href={'/' + locale}
        className="inline-flex min-w-0 min-h-11 items-center gap-2 text-sm font-medium transition-colors"
        style={{ color: 'var(--accent)' }}
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        {t('backToHome')}
      </a>
      <LanguageToggle locale={locale} label={t('switchLanguage')} />
    </header>
  );
}
