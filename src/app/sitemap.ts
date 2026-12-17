import type { MetadataRoute } from 'next';
import { HREFLANG, LOCALES, localizedPath } from '@/data/site';
import { TOPICS } from '@/data/topics';

const LAST_MODIFIED = new Date('2026-10-23');

const UPDATED_GUIDES = new Set([
  'accessibility',
  'at-night',
  'beer-garden',
  'cycling',
  'events',
  'from-main-station',
  'from-old-town',
  'from-prague-airport',
  'getting-here',
  'half-day-itinerary',
  'hanavsky-pavilion',
  'lesser-town-walk',
  'letenska-plan',
  'letensky-chateau',
  'letna-carousel',
  'letni-letna',
  'map',
  'metronome',
  'national-technical-museum',
  'opening-hours-fees',
  'photography',
  'prague-parks-comparison',
  'running',
  'seasons',
  'skateboarding',
  'sunset',
  'to-prague-castle',
  'viewpoints',
  'walking-route',
  'where-to-stay',
  'with-kids',
]);

function alternates(path: string) {
  return {
    languages: Object.fromEntries(LOCALES.map((l) => [HREFLANG[l], localizedPath(l, path)])),
  };
}

// Only the apex domain appears here: the three language homepages plus every
// topic guide in every language. Legal pages are noindex and stay excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const homepages: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: localizedPath(locale),
    lastModified: new Date('2026-12-17'),
    changeFrequency: 'weekly' as const,
    priority: locale === 'en' ? 1 : 0.8,
    alternates: alternates(''),
  }));

  const topics: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    TOPICS.map((topic) => ({
      url: localizedPath(locale, `/${topic.slug}`),
      lastModified: UPDATED_GUIDES.has(topic.slug)
        ? new Date('2026-12-17')
        : LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: alternates(`/${topic.slug}`),
    }))
  );

  return [...homepages, ...topics];
}
