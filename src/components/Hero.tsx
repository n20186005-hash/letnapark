import { useLocale, useTranslations } from 'next-intl';
import { ATTRACTION, RATING_SNAPSHOT } from '@/data/site';

export default function Hero() {
  const locale = useLocale();
  const t = useTranslations('hero');

  const meta = useTranslations('meta');

  return (
    <section className="park-hero relative min-h-screen flex items-end pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={ATTRACTION.heroImage}
          alt={meta('ogImageAlt')}
          width={6000}
          height={4000}
          srcSet="/responsive/letna-1-960.webp 960w, /responsive/letna-1-1440.webp 1440w, /responsive/letna-1-1920.webp 1920w, /responsive/letna-1-2560.webp 2560w"
          sizes="(max-aspect-ratio: 3/4) 80vh, 100vw"
          fetchPriority="high"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in-up">
            {t('title')}
          </h1>
          <p className="text-lg sm:text-xl text-white mb-8 animate-fade-in-up animation-delay-100 font-light">
            {t('subtitle')}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8 animate-fade-in-up animation-delay-200">
            <div className="flex items-center gap-1.5 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#f0b429" stroke="none">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              <span className="text-white text-sm font-medium">{RATING_SNAPSHOT.value.toLocaleString(locale)}</span>
              <span className="text-white text-xs">({t('reviewCount')})</span>
            </div>
            <div className="flex items-center gap-1.5 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="text-white text-sm">{t('hours')}</span>
            </div>
            <a
              href={ATTRACTION.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2 hover:bg-black/30 transition-colors"
            >
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="text-white text-sm">{t('openMaps')}</span>
            </a>
          </div>

          <p className="text-xs text-white animate-fade-in-up animation-delay-200">
            {t('ratingNote')}
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity="0.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </div>
    </section>
  );
}
