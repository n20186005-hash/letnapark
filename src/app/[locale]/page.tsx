import PageSchema from '@/components/PageSchema';
import { buildPark } from '@/lib/schema';
import { localizedPath, type AppLocale } from '@/data/site';
import type { TopicFaq } from '@/content/topics-types';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import ViewpointsSection from '@/components/ViewpointsSection';
import MapEmbed from '@/components/MapEmbed';
import InfoSection from '@/components/InfoSection';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import ParkingSection from '@/components/ParkingSection';
import BasicInfo from '@/components/BasicInfo';
import RouteSection from '@/components/RouteSection';
import EventsSection from '@/components/EventsSection';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import StaySection from '@/components/StaySection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import TopicLinks from '@/components/TopicLinks';

// Order follows the way visitors actually plan the trip: what it is → where to stand
// → where it is → history → practicalities → travel → events → photos → more.
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const faq = t.raw('faq.items') as TopicFaq[];
  const description = t('meta.description');
  const lang = locale as AppLocale;

  return (
    <>
      <PageSchema
        locale={lang} url={localizedPath(locale)} name={t('hero.title')}
        description={description} place={buildPark(lang, description)}
        faq={faq} faqTitle={t('faq.title')}
      />
      <a className="skip-link" href="#main-content">{t('header.skip')}</a>
      <Header locale={lang} labels={t.raw('header')} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Intro />
        <ViewpointsSection />
        <MapEmbed />
        <InfoSection />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <ParkingSection />
        <BasicInfo />
        <RouteSection />
        <EventsSection />
        <PhotoSpotsSection />
        <StaySection />
        <Gallery />
        <Reviews />
        <FaqSection items={faq} />
        <TopicLinks locale={locale} />
      </main>
      <Footer />
    </>
  );
}
