import type { AppLocale } from '@/data/site';
import type { TopicContent } from './topics-types';
import { nearbyLabels } from './nearby';
import photos from './nearby-existing-photos.json';

type ExistingPlace = {
  mapName: string;
  address: string;
  stop: string;
  operator?: string;
  access: 'public' | 'exterior' | 'venue';
  official?: string;
};

const places: Record<string, ExistingPlace> = {
  metronome: { mapName: 'Pražský metronom', address: 'Letenské sady, Praha 7', stop: 'Čechův most', operator: 'Hlavní město Praha', access: 'public' },
  'hanavsky-pavilion': { mapName: 'Hanavský pavilon', address: 'Letenské sady 173, Praha 7', stop: 'Chotkovy sady', access: 'exterior' },
  'letensky-chateau': { mapName: 'Letenský zámeček', address: 'Letenské sady 341, Praha 7', stop: 'Letenské náměstí', operator: 'Letenský zámeček', access: 'venue', official: 'https://www.letenskyzamecek.cz/' },
  'letna-carousel': { mapName: 'Letenský kolotoč', address: 'Letenské sady / Kostelní, Praha 7', stop: 'Letenské náměstí', operator: 'Národní technické muzeum', access: 'venue', official: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
  'expo-58': { mapName: 'Pavilon Expo 58 Letná', address: 'Letenské sady 1500/80, Praha 7', stop: 'Strossmayerovo náměstí', access: 'exterior', official: 'https://prague.eu/en/objevujte/expo-58-art/' },
  'letenska-plan': { mapName: 'Letenská pláň', address: 'Letenská pláň, Praha 7', stop: 'Sparta', operator: 'Hlavní město Praha', access: 'public' },
  'national-technical-museum': { mapName: 'Národní technické muzeum', address: 'Kostelní 42, Praha 7', stop: 'Letenské náměstí', operator: 'Národní technické muzeum', access: 'venue', official: 'https://www.ntm.cz/' },
  'national-agricultural-museum': { mapName: 'Národní zemědělské muzeum', address: 'Kostelní 44, Praha 7', stop: 'Letenské náměstí', operator: 'Národní zemědělské muzeum', access: 'venue', official: 'https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague' },
  'beer-garden': { mapName: 'Letná Beer Garden', address: 'Letenské sady 341, Praha 7', stop: 'Letenské náměstí', access: 'venue', official: 'https://www.letenskyzamecek.cz/' },
};

const exterior = {
  en: 'View the building from the public paths. Interior access follows the venue’s programme.',
  cs: 'Budovu si prohlédněte z veřejných cest. Přístup dovnitř se řídí programem provozovatele.',
  zh: '可从公共步道观赏建筑外观，室内开放按场馆安排。',
};

export function addExistingVisitorInformation(content: TopicContent, locale: AppLocale, slug: string): TopicContent {
  const place = places[slug];
  if (!place) return content;
  const t = nearbyLabels[locale];
  const hours = { public: t.public, exterior: exterior[locale], venue: t.schedule }[place.access];
  return {
    ...content,
    visit: {
      address: place.address, operator: place.operator, hours,
      admission: place.access === 'venue' ? t.ticket : t.free,
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.mapName + ', Praha'),
      official: place.official, image: (photos as Record<string, string>)[slug],
    },
    related: [...content.related, 'nearby'],
    sections: [...content.sections, { heading: t.arrival, body: t.stop + ' · ' + place.stop }],
  };
}
