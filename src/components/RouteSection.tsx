import { useLocale, useTranslations } from 'next-intl';

const PRAGUE_PARKS_TOUR_URL = 'https://www.viator.com/en-IE/tours/Prague/6-hours-Prague-Gardens-and-Parks-Private-Tour-by-car/d462-41319P20?pid=P00339361&mcid=42383&medium=link&campaign=letnapark-prague-parks-tour';

export default function RouteSection() {
  const locale = useLocale();
  const t = useTranslations('route');

  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <p className="text-lg mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {t('overview')}
        </p>

        <div className="space-y-4 mb-8">
          <h3 className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {t('stepsTitle')}
          </h3>
          {(t.raw('steps') as string[]).map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium" style={{ background: 'var(--button-bg)', color: '#fff' }}>
                {i + 1}
              </div>
              <p className="pt-1" style={{ color: 'var(--text-secondary)' }}>{step}</p>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-xl" style={{ background: 'var(--bg-tertiary)' }}>
          <h4 className="font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
            {t('supplementsTitle')}
          </h4>
          <ul className="space-y-2">
            {(t.raw('supplements') as string[]).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span style={{ color: 'var(--accent)' }}>•</span>
                <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {locale === 'en' && (
          <aside className="mt-8 rounded-xl p-6" style={{ background: 'var(--bg-tertiary)' }}>
            <h3 className="font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
              {t('tour.title')}
            </h3>
            <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('tour.description')}
            </p>
            <p className="mb-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('tour.disclosure')}
            </p>
            <a
              href={PRAGUE_PARKS_TOUR_URL}
              rel="sponsored noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center rounded-full px-6 py-3 text-center font-medium md:inline-flex md:w-auto"
              style={{ background: 'var(--button-bg)', color: '#fff' }}
            >
              {t('tour.booking')}
            </a>
          </aside>
        )}
      </div>
    </section>
  );
}
