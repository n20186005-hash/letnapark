import ExternalSourceLink from '@/components/ExternalSourceLink';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';

const officialLinkUrls: Record<string, { cs: string; zh: string; en: string }> = {
  pragueCity: {
    cs: 'https://praha.eu/',
    zh: 'https://praha.eu/web/eng',
    en: 'https://praha.eu/web/eng',
  },
  pragueTourism: {
    cs: 'https://prague.eu/cs/',
    zh: 'https://prague.eu/en/china/',
    en: 'https://prague.eu/en/',
  },
  czechRepublic: {
    cs: 'https://vlada.gov.cz/',
    zh: 'https://vlada.gov.cz/en/',
    en: 'https://vlada.gov.cz/en/',
  },
  czechEnvironment: {
    cs: 'https://cenia.gov.cz/',
    zh: 'https://cenia.gov.cz/czech-environmental-information-agency/',
    en: 'https://cenia.gov.cz/czech-environmental-information-agency/',
  },
  czechTourism: {
    cs: 'https://www.kudyznudy.cz/',
    zh: 'https://www.visitczechia.com/zh-cn',
    en: 'https://www.visitczechia.com/en-us',
  },
};

export default function Footer() {
  const t = useTranslations('footer');
  const ht = useTranslations('header');
  const locale = useLocale();
  const linkLabels = t.raw('officialLinks') as Record<string, string>;

  const getHref = (key: string): string => {
    const entry = officialLinkUrls[key];
    if (!entry) return '#';
    return entry[locale as keyof typeof entry] || entry.en;
  };

  const legalPath = (slug: string) => `/${locale}/${slug}`;

  return (
    <footer className="py-12 px-4" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="font-display text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Letná Park
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
              {t('disclaimer')}
            </p>
            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>{t('ratingNote')}</p>
            <div>
              <h4 className="font-medium text-sm mb-2" style={{ color: 'var(--text-primary)' }}>
                {t('officialResourcesTitle')}
              </h4>
              <div className="flex flex-wrap gap-4">
                {Object.entries(linkLabels).map(([key, value]) => (
                  <ExternalSourceLink
                    key={key}
                    href={getHref(key)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {value}
                  </ExternalSourceLink>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-3" style={{ color: 'var(--text-primary)' }}>{t('navigation')}</h4>
            <div className="space-y-2">
              <a href={'/' + locale + '#viewpoints'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('viewpoints')}</a>
              <a href={'/' + locale + '#parking'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('parking')}</a>
              <a href={'/' + locale + '#events'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('events')}</a>
              <a href={'/' + locale + '#faq'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('faq')}</a>
              <a href={'/' + locale + '#gallery-section'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('gallery')}</a>
              <a href={'/' + locale + '#reviews'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('reviews')}</a>
              <a href={'/' + locale + '#map'} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{ht('map')}</a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-3" style={{ color: 'var(--text-primary)' }}>{t('legal')}</h4>
            <div className="space-y-2">
              <a href={legalPath('privacy-policy')} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{t('privacy')}</a>
              <a href={legalPath('terms-of-service')} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{t('terms')}</a>
              <a href={legalPath('cookie-settings')} className="block text-sm" style={{ color: 'var(--text-secondary)' }}>{t('cookies')}</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
            {t('rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}