import type { MetadataRoute } from 'next';
import { HREFLANG, LOCALES, localizedPath } from '@/data/site';
import { TOPICS } from '@/data/topics';

const LAST_MODIFIED = new Date('2026-12-17');

function alternates(path: string) {
  return {
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [HREFLANG[l], localizedPath(l, path)])),
      'x-default': localizedPath('en', path),
    },
  };
}

// Only the apex domain appears here: the three language homepages plus every
// topic guide in every language. Legal pages are noindex and stay excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const homepages: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: localizedPath(locale),
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: locale === 'en' ? 1 : 0.8,
    alternates: alternates(''),
  }));

  const topics: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    TOPICS.map((topic) => ({
      url: localizedPath(locale, `/${topic.slug}`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: alternates(`/${topic.slug}`),
    }))
  );

  return [...homepages, ...topics];
}
