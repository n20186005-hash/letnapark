import { officialLink } from './official-links';
import type { AppLocale } from '@/data/site';
import type { TopicContent } from './topics-types';
import { nearbyLabels } from './nearby';
import photos from './nearby-existing-photos.json';

type ExistingPlace = {
  names: Record<AppLocale, string>;
  mapName: string;
  address: string;
  stop: string;
  operator?: string;
  access: 'public' | 'exterior' | 'venue';
  official?: string;
};

const places: Record<string, ExistingPlace> = {
  metronome: { names: { en: 'Prague Metronome', cs: 'Pražský metronom', zh: '布拉格节拍器' }, mapName: 'Pražský metronom', address: 'Letenské sady, Praha 7', stop: 'Čechův most', operator: 'Hlavní město Praha', access: 'public' },
  'hanavsky-pavilion': { names: { en: 'Hanavský Pavilion', cs: 'Hanavský pavilon', zh: '哈纳夫斯基亭' }, mapName: 'Hanavský pavilon', address: 'Letenské sady 173, Praha 7', stop: 'Chotkovy sady', access: 'exterior' },
  'letensky-chateau': { names: { en: 'Letná Château', cs: 'Letenský zámeček', zh: '莱特纳城堡' }, mapName: 'Letenský zámeček', address: 'Letenské sady 341, Praha 7', stop: 'Letenské náměstí', operator: 'Letenský zámeček', access: 'venue', official: 'https://www.letenskyzamecek.cz/' },
  'letna-carousel': { names: { en: 'Letná Carousel', cs: 'Letenský kolotoč', zh: '莱特纳旋转木马' }, mapName: 'Letenský kolotoč', address: 'Letenské sady / Kostelní, Praha 7', stop: 'Letenské náměstí', operator: 'Národní technické muzeum', access: 'venue', official: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
  'expo-58': { names: { en: 'Expo 58 ART', cs: 'Expo 58 ART', zh: 'Expo 58 ART' }, mapName: 'Pavilon Expo 58 Letná', address: 'Letenské sady 1500/80, Praha 7', stop: 'Strossmayerovo náměstí', access: 'exterior', official: 'https://prague.eu/en/objevujte/expo-58-art/' },
  'letenska-plan': { names: { en: 'Letenská pláň', cs: 'Letenská pláň', zh: '莱特纳平原' }, mapName: 'Letenská pláň', address: 'Letenská pláň, Praha 7', stop: 'Sparta', operator: 'Hlavní město Praha', access: 'public' },
  'national-technical-museum': { names: { en: 'National Technical Museum', cs: 'Národní technické muzeum', zh: '布拉格国家技术博物馆' }, mapName: 'Národní technické muzeum', address: 'Kostelní 42, Praha 7', stop: 'Letenské náměstí', operator: 'Národní technické muzeum', access: 'venue', official: 'https://www.ntm.cz/' },
  'national-agricultural-museum': { names: { en: 'National Museum of Agriculture', cs: 'Národní zemědělské muzeum', zh: '布拉格国家农业博物馆' }, mapName: 'Národní zemědělské muzeum', address: 'Kostelní 44, Praha 7', stop: 'Letenské náměstí', operator: 'Národní zemědělské muzeum', access: 'venue', official: 'https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague' },
  'beer-garden': { names: { en: 'Letná Beer Garden', cs: 'Pivní zahrada na Letné', zh: '莱特纳啤酒花园' }, mapName: 'Letná Beer Garden', address: 'Letenské sady 341, Praha 7', stop: 'Letenské náměstí', access: 'venue', official: 'https://www.letenskyzamecek.cz/' },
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
      placeName: place.names[locale], address: place.address, operator: place.operator, hours,
      admission: place.access === 'venue' ? t.ticket : t.free,
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.mapName + ', Praha'),
      official: officialLink(place.official, locale), image: (photos as Record<string, string>)[slug],
    },
    related: [...content.related, 'nearby'],
    sections: [...content.sections, { heading: t.arrival, body: t.stop + ' · ' + place.stop }],
  };
}
