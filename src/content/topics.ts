import type { TopicContent, TopicContentMap } from './topics-types';
import { topicsEn } from './topics.en';
import { topicsZh } from './topics.zh';
import { topicsCs } from './topics.cs';
import { TOPIC_SLUGS } from '@/data/topics';

const MAPS: Record<string, TopicContentMap> = {
  en: topicsEn,
  zh: topicsZh,
  cs: topicsCs,
};

export function getTopicContent(locale: string, slug: string): TopicContent | undefined {
  return MAPS[locale]?.[slug];
}

/** Sanity helper: every locale must provide every slug. */
export function missingTopicKeys(): string[] {
  const missing: string[] = [];
  for (const [locale, map] of Object.entries(MAPS)) {
    for (const slug of TOPIC_SLUGS) {
      if (!map[slug]) missing.push(`${locale}:${slug}`);
    }
  }
  return missing;
}

export type { TopicContent, TopicContentMap, TopicSection, TopicFaq, TopicSource } from './topics-types';
