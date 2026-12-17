import type { TopicContent, TopicFaq } from '@/content/topics-types';
import { ATTRACTION, HTML_LANG, SITE_URL, type AppLocale } from '@/data/site';

const parkId = SITE_URL + '#attraction';

export type Crumb = { name: string; href: string };

export function buildPark(locale: AppLocale, description: string) {
  const name = { en: ATTRACTION.name, cs: ATTRACTION.nameLocal, zh: '莱特纳公园' }[locale];
  return {
    '@type': ['TouristAttraction', 'Park'],
    '@id': parkId,
    name,
    alternateName: ATTRACTION.alternateNames.filter(alias => alias !== name),
    description,
    url: SITE_URL + '/' + locale,
    image: SITE_URL + ATTRACTION.heroImage,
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
  };
}

export function buildPlace(slug: string, visit: NonNullable<TopicContent['visit']>) {
  return {
    '@type': 'TouristAttraction',
    // The three translations describe the same physical place.
    '@id': SITE_URL + '/en/' + slug + '#place',
    name: visit.placeName,
    address: visit.address,
    hasMap: visit.map,
    image: visit.image ? new URL(visit.image, SITE_URL).href : undefined,
  };
}

export type PageData = {
  locale: AppLocale;
  url: string;
  name: string;
  description: string;
  place?: ReturnType<typeof buildPark> | ReturnType<typeof buildPlace>;
  parkGuide?: boolean;
  crumbs?: Crumb[];
  faq?: TopicFaq[];
  faqTitle?: string;
};

export function buildPageGraph({ locale, url, name, description, place, parkGuide, crumbs, faq, faqTitle }: PageData) {
  const inLanguage = HTML_LANG[locale];
  const pageId = url + '#webpage';
  const breadcrumb = crumbs?.length ? {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem', position: i + 1, name: crumb.name, item: SITE_URL + crumb.href,
    })),
  } : undefined;
  const questions = faq?.length ? {
    '@type': 'FAQPage',
    '@id': url + '#faq',
    url: url + '#faq',
    name: faqTitle,
    inLanguage,
    isPartOf: { '@id': pageId },
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  } : undefined;
  const page = {
    '@type': 'WebPage',
    '@id': pageId,
    url, name, description, inLanguage,
    about: place ? { '@id': place['@id'] } : parkGuide ? { '@id': parkId } : undefined,
    mainEntity: place ? { '@id': place['@id'] } : undefined,
    primaryImageOfPage: place?.image ? { '@type': 'ImageObject', url: place.image } : undefined,
    breadcrumb: breadcrumb && { '@id': breadcrumb['@id'] },
    hasPart: questions && { '@id': questions['@id'] },
  };
  return {
    '@context': 'https://schema.org',
    '@graph': [page, place, breadcrumb, questions].filter(Boolean),
  };
}
