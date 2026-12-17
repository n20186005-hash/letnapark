import { nearbyPlaces } from '@/content/nearby';

// Central registry of the 40 topic guides. Slugs are identical in every language
// (cs/zh/en) so that hreflang, the language switcher and the sitemap stay simple.
// Per-language copy lives in src/content/topics.{en,zh,cs}.ts.

export type TopicGroupKey =
  | 'viewpoints'
  | 'transport'
  | 'landmarks'
  | 'routes'
  | 'practical'
  | 'history';

export interface TopicMeta {
  slug: string;
  group: TopicGroupKey;
}

export const TOPIC_GROUPS: TopicGroupKey[] = [
  'viewpoints',
  'transport',
  'landmarks',
  'routes',
  'practical',
  'history',
];

export const TOPICS: TopicMeta[] = [
  // Viewpoints & photography
  { slug: 'viewpoints', group: 'viewpoints' },
  { slug: 'sunset', group: 'viewpoints' },
  { slug: 'photography', group: 'viewpoints' },
  { slug: 'at-night', group: 'viewpoints' },
  { slug: 'seasons', group: 'viewpoints' },
  { slug: 'prague-parks-comparison', group: 'viewpoints' },
  // Transport & maps
  { slug: 'getting-here', group: 'transport' },
  { slug: 'map', group: 'transport' },
  { slug: 'parking', group: 'transport' },
  { slug: 'accessibility', group: 'transport' },
  { slug: 'from-old-town', group: 'transport' },
  { slug: 'from-prague-airport', group: 'transport' },
  { slug: 'from-main-station', group: 'transport' },
  { slug: 'lesser-town-walk', group: 'transport' },
  // Landmarks
  { slug: 'metronome', group: 'landmarks' },
  { slug: 'hanavsky-pavilion', group: 'landmarks' },
  { slug: 'letensky-chateau', group: 'landmarks' },
  { slug: 'letna-carousel', group: 'landmarks' },
  { slug: 'expo-58', group: 'landmarks' },
  { slug: 'letenska-plan', group: 'landmarks' },
  // Walking & activity routes
  { slug: 'walking-route', group: 'routes' },
  { slug: 'to-prague-castle', group: 'routes' },
  { slug: 'to-stromovka', group: 'routes' },
  { slug: 'running', group: 'routes' },
  { slug: 'cycling', group: 'routes' },
  { slug: 'skateboarding', group: 'routes' },
  { slug: 'half-day-itinerary', group: 'routes' },
  // Practical information
  { slug: 'opening-hours-fees', group: 'practical' },
  { slug: 'facilities', group: 'practical' },
  { slug: 'with-kids', group: 'practical' },
  { slug: 'picnic', group: 'practical' },
  { slug: 'national-technical-museum', group: 'practical' },
  { slug: 'national-agricultural-museum', group: 'practical' },
  { slug: 'beer-garden', group: 'practical' },
  { slug: 'where-to-stay', group: 'practical' },
  // History & events
  { slug: 'history', group: 'history' },
  { slug: 'stalin-monument', group: 'history' },
  { slug: 'velvet-revolution', group: 'history' },
  { slug: 'events', group: 'history' },
  { slug: 'letni-letna', group: 'history' },
  { slug: 'nearby', group: 'landmarks' },
  ...nearbyPlaces.map(({ slug }) => ({ slug, group: 'landmarks' as const })),
];

export const TOPIC_SLUGS: string[] = TOPICS.map((t) => t.slug);

export function getTopic(slug: string): TopicMeta | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function getTopicsByGroup(group: TopicGroupKey): TopicMeta[] {
  return TOPICS.filter((t) => t.group === group && t.slug !== 'nearby' && !nearbyPlaces.some(({ slug }) => slug === t.slug));
}

export function topicPath(locale: string, slug: string): string {
  return `/${locale}/${slug}`;
}
