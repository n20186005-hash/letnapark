import LegalNavigation from '@/components/LegalNavigation';
import PageSchema from '@/components/PageSchema';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import CookieSettingsClient from './CookieSettingsClient';
import { type AppLocale, LOCALES, HREFLANG, localizedPath } from '@/data/site';

const PAGE_SUFFIX = '/cookie-settings';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const selfUrl = localizedPath(locale, PAGE_SUFFIX);

  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[HREFLANG[l]] = localizedPath(l, PAGE_SUFFIX);
  }
  languages['x-default'] = localizedPath('en', PAGE_SUFFIX);

  const t = await getTranslations({ locale, namespace: 'cookieSettings' });
  const title = t('title');
  const description = t('metaDescription');
  return {
    title,
    description,
    openGraph: { title, description, url: selfUrl },
    twitter: { title, description },
    alternates: {
      canonical: selfUrl,
      languages,
    },
    robots: { index: false, follow: true },
  };
}

export default async function CookiePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getTranslations({ locale });
  const t = await getTranslations({ locale, namespace: 'cookieSettings' });
  return (
    <>
      <PageSchema locale={locale as AppLocale} url={localizedPath(locale, PAGE_SUFFIX)}
        name={t('title')} description={t('metaDescription')} />
      <CookieSettingsClient labels={messages.raw('cookieSettings')}>
        <LegalNavigation />
      </CookieSettingsClient>
    </>
  );
}
