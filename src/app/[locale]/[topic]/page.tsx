import { photoProps } from '@/lib/photos';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ATTRACTION, HREFLANG, LOCALES, SITE_URL, localizedPath, type AppLocale } from '@/data/site';
import { TOPICS, getTopic } from '@/data/topics';
import { getTopicContent } from '@/content/topics';
import { buildPlace, type Crumb } from '@/lib/schema';
import PageSchema from '@/components/PageSchema';
import { nearbyLabels } from '@/content/nearby';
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

  const meta = await getTranslations({ locale, namespace: 'meta' });
  const photo = content.visit?.image;
  const image = (photo?.startsWith('/') ? SITE_URL + photo : photo) ?? `${SITE_URL}${ATTRACTION.shareImage}`;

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
      images: [{ url: image, alt: photo ? photoProps(photo, locale as AppLocale).alt : meta('ogImageAlt') }],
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
    faqTitle: t('faqTitle'),
    relatedTitle: t('relatedTitle'),
    sourcesTitle: t('sourcesTitle'),
    checked: t('checked'),
    backToHome: ht('backToHome'),
    breadcrumb: ht('breadcrumb'),
  };

  const lang = locale as AppLocale;
  const home = '/' + locale;
  const crumbs: Crumb[] = [{ name: ht('home'), href: home }];
  if (content.guide) {
    crumbs.push({ name: nearbyLabels[lang].nearby, href: home + '/nearby' });
  } else if (topic !== 'nearby') {
    crumbs.push({ name: t('groups.' + topicMeta.group), href: home + '#topics-' + topicMeta.group });
  }
  crumbs.push({ name: content.h1, href: home + '/' + topic });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <PageSchema
        locale={lang} url={localizedPath(locale, '/' + topic)} name={content.h1}
        description={content.metaDescription} crumbs={crumbs}
        place={content.visit ? buildPlace(topic, content.visit) : undefined}
        parkGuide={!content.visit} faq={content.faq} faqTitle={labels.faqTitle}
      />

      <a className="skip-link" href="#main-content">{ht('skip')}</a>
      <header
        className="sticky top-0 z-50"
        style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href={`/${locale}`} className="font-display text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Letná Park
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle label={ht('toggleTheme')} />
            <LanguageToggle locale={lang} label={ht('switchLanguage')} />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1">
        <TopicPage locale={locale} topic={topicMeta} content={content} labels={labels} crumbs={crumbs} />
      </main>

      <Footer />
    </div>
  );
}
