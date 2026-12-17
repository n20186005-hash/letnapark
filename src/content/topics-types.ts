// Shared shape of every topic guide. One object per slug per language.

export interface TopicSection {
  heading: string;
  /** One or more paragraphs, separated by \n\n. May contain <strong> tags. */
  body?: string;
  /** Rendered as a bullet list when present. */
  list?: string[];
  ordered?: boolean;
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface TopicSource {
  label: string;
  url: string;
}

export interface TopicContent {
  /** Page H1. */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Paragraphs separated by \n\n. May contain <strong> tags. */
  intro: string;
  sections: TopicSection[];
  guide?: { tagline: string; localName: string; district: string };
  about?: { heading: string; body: string };
  faq: TopicFaq[];
  /** Slugs of related topic guides (same language). */
  related: string[];
  sources?: TopicSource[];
  /** Verification note shown on the page, e.g. "October 2026". */
  checked?: string;
  visit?: {
    placeName: string;
    address: string;
    operator?: string;
    hours?: string;
    admission?: string;
    map: string;
    mapLabel?: string;
    directionsHeading?: string;
    official?: string;
    image?: string;
    detailImage?: { image: string; source: string } | null;
  };
}

export type TopicContentMap = Record<string, TopicContent>;
