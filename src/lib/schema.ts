import type { TopicContent } from '@/content/topics-types';
import { ATTRACTION, OFFICIAL_LINKS, RATING_SNAPSHOT, SITE_URL, localizedPath } from '@/data/site';

// All three locales point at the same @id so Google treats them as one entity.
// No aggregateRating / Review is emitted: ratings shown on the page are a Google Maps
// snapshot and must not be republished as the site's own review data.
export function buildAttractionJsonLd(locale: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['TouristAttraction', 'Park'],
    '@id': `${SITE_URL}#attraction`,
    name: locale === 'cs' ? ATTRACTION.nameLocal : ATTRACTION.name,
    alternateName: locale === 'cs'
      ? ['Letná Park', ATTRACTION.adjacentArea, 'Letná Park Prague']
      : [ATTRACTION.nameLocal, ATTRACTION.adjacentArea, 'Letná Park Prague'],
    description,
    url: localizedPath(locale),
    image: [`${SITE_URL}${ATTRACTION.heroImage}`],
    isAccessibleForFree: ATTRACTION.isAccessibleForFree,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ATTRACTION.streetAddress,
      addressLocality: ATTRACTION.addressLocality,
      addressRegion: ATTRACTION.addressRegion,
      postalCode: ATTRACTION.postalCode,
      addressCountry: ATTRACTION.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.latitude,
      longitude: ATTRACTION.longitude,
    },
    hasMap: ATTRACTION.mapsShareUrl,
    sameAs: [
      ATTRACTION.mapsShareUrl,
      OFFICIAL_LINKS.pragueCityTourism,
      OFFICIAL_LINKS.czechTourism,
    ],
  };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function ratingLabelParts(countFormatted: string, syncedAt: string) {
  return {
    value: RATING_SNAPSHOT.value,
    maxValue: RATING_SNAPSHOT.maxValue,
    countFormatted,
    source: RATING_SNAPSHOT.source,
    syncedAt,
  };
}

// BreadcrumbList for a topic guide: Home → optional nearby directory → topic.
export function buildTopicBreadcrumbJsonLd(locale: string, slug: string, name: string, directory?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Letná Park',
        item: localizedPath(locale),
      },
      ...(directory ? [{
        '@type': 'ListItem',
        position: 2,
        name: directory,
        item: localizedPath(locale, '/nearby'),
      }] : []),
      {
        '@type': 'ListItem',
        position: directory ? 3 : 2,
        name,
        item: localizedPath(locale, `/${slug}`),
      },
    ],
  };
}

// WebPage node for a topic guide. It points at the site-level attraction entity so
// every language version is understood to be about the same place.
export function buildTopicWebPageJsonLd(
  locale: string,
  slug: string,
  name: string,
  description: string,
  htmlLang: string,
  visit?: TopicContent['visit']
) {
  const image = visit?.image?.startsWith('/') ? SITE_URL + visit.image : visit?.image;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': localizedPath(locale, `/${slug}#webpage`),
    name,
    description,
    url: localizedPath(locale, `/${slug}`),
    inLanguage: htmlLang,
    isPartOf: { '@id': SITE_URL },
    about: visit ? {
      '@type': 'TouristAttraction',
      '@id': localizedPath('en', '/' + slug + '#place'),
      name,
      address: visit.address,
      hasMap: visit.map,
      ...(image && { image }),
    } : { '@id': SITE_URL + '#attraction' },
    ...(image && { primaryImageOfPage: { '@type': 'ImageObject', url: image } }),
  };
}
