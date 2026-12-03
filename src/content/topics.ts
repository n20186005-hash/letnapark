import { addExistingVisitorInformation } from './nearby-existing';
import type { AppLocale } from '@/data/site';
import type { TopicContent, TopicContentMap } from './topics-types';
import { getNearbyContent } from './nearby';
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
  const topic = MAPS[locale]?.[slug];
  return topic ? addExistingVisitorInformation(topic, locale as AppLocale, slug) : getNearbyContent(locale, slug);
}

/** Sanity helper: every locale must provide every slug. */
export function missingTopicKeys(): string[] {
  const missing: string[] = [];
  for (const locale of Object.keys(MAPS)) {
    for (const slug of TOPIC_SLUGS) {
      if (!getTopicContent(locale, slug)) missing.push(`${locale}:${slug}`);
    }
  }
  return missing;
}

export type { TopicContent, TopicContentMap, TopicSection, TopicFaq, TopicSource } from './topics-types';
