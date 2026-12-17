import { setRequestLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { HREFLANG, HTML_LANG, LOCALES, SITE_URL } from '@/data/site';
import { TOPICS, getTopic } from '@/data/topics';
import { getTopicContent } from '@/content/topics';
import {
  buildFaqJsonLd,
  buildTopicBreadcrumbJsonLd,
  buildTopicWebPageJsonLd,
} from '@/lib/schema';
import TopicPage from '@/components/TopicPage';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import ThemeToggle from '@/components/ThemeToggle';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => TOPICS.map((topic) => ({ locale, topic: topic.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  const content = getTopicContent(locale, topic);
  if (!content) return {};

  const selfUrl = `${SITE_URL}/${locale}/${topic}`;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[HREFLANG[l]] = `${SITE_URL}/${l}/${topic}`;
  }
  languages['x-default'] = `${SITE_URL}/en/${topic}`;

  const photo = content.visit?.image;
  const image = (photo?.startsWith('/') ? SITE_URL + photo : photo) ?? `${SITE_URL}/gallery/images%20(1).jpg`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: selfUrl,
      siteName: 'Letná Park Guide',
      locale: locale === 'cs' ? 'cs_CZ' : locale === 'zh' ? 'zh_CN' : 'en_US',
      type: 'article',
      images: [{ url: image, alt: content.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
      images: [image],
    },
  };
}

export default async function TopicGuidePage({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}) {
  const { locale, topic } = await params;
  setRequestLocale(locale);

  const topicMeta = getTopic(topic);
  const content = getTopicContent(locale, topic);
  if (!topicMeta || !content) notFound();

  const t = await getTranslations({ locale, namespace: 'topics' });
  const ht = await getTranslations({ locale, namespace: 'header' });

  const labels = {
    home: ht('home'),
    group: t(`groups.${topicMeta.group}`),
    faqTitle: t('faqTitle'),
    relatedTitle: t('relatedTitle'),
    sourcesTitle: t('sourcesTitle'),
    checked: t('checked'),
    backToHome: ht('backToHome'),
    breadcrumb: ht('breadcrumb'),
  };

  const breadcrumbJsonLd = buildTopicBreadcrumbJsonLd(
    locale, topic, content.h1, content.guide ? getTopicContent(locale, 'nearby')?.h1 : undefined
  );
  const webPageJsonLd = buildTopicWebPageJsonLd(
    locale,
    topic,
    content.h1,
    content.metaDescription,
    HTML_LANG[locale as keyof typeof HTML_LANG] || 'en',
    content.visit
  );
  const faqJsonLd = buildFaqJsonLd(content.faq);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      {/* Structured data for this topic page (BreadcrumbList + WebPage + FAQPage). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      {content.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <header
        className="sticky top-0 z-50"
        style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href={`/${locale}`} className="font-display text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Letná Park
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <TopicPage locale={locale} topic={topicMeta} content={content} labels={labels} />
      </main>

      <Footer />
    </div>
  );
}
