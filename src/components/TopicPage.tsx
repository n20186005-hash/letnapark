import ExternalSourceLink from '@/components/ExternalSourceLink';
import { photoProps, samePhoto } from '@/lib/photos';
import type { Crumb } from '@/lib/schema';
import { routeNotes, nearbyAreas } from '@/content/routes';
import { planningLabels } from '@/content/nearby-planning';
import { nearbyLabels } from '@/content/nearby';
import type { AppLocale } from '@/data/site';
import type { TopicContent, TopicMeta } from '@/types/topic';
import { getTopicContent } from '@/content/topics';

// Server component: renders one topic guide. All links are plain anchors with an
// explicit locale prefix so the language switcher and hreflang stay consistent.
export default function TopicPage({
  locale,
  topic,
  content,
  labels,
  crumbs,
}: {
  locale: string;
  topic: TopicMeta;
  content: TopicContent;
  crumbs: Crumb[];
  labels: {
    faqTitle: string;
    relatedTitle: string;
    sourcesTitle: string;
    checked: string;
    backToHome: string;
    breadcrumb: string;
  };
}) {
  const t = nearbyLabels[locale as AppLocale];
  const visit = content.visit;
  const guide = content.guide;
  const planning = planningLabels[locale as AppLocale];
  const note = routeNotes[topic.slug];
  const [before, anchor, after] = note?.[locale as AppLocale] ?? [];
  const routeNote = note && (
    <p className="mt-5 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
      {before}<a className="underline underline-offset-4" style={{ color: 'var(--accent)' }} href={'/' + locale + '/' + note.target}>{anchor}</a>{after}
    </p>
  );
  const related = (content.related || [])
    .map((slug) => ({ slug, item: getTopicContent(locale, slug) }))
    .filter((entry) => entry.item);

  function renderCards(items: typeof related) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map(({ slug, item }) => (
          <a
            key={slug}
            href={`/${locale}/${slug}`}
            className="block rounded-lg p-4 transition-colors"
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
          >
            <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
              {item!.h1}
            </span>
          </a>
        ))}
      </div>
    );
  }

  function renderSection(section: TopicContent['sections'][number], i: number) {
          const List = section.ordered ? 'ol' : 'ul';
          return <section key={i} className="mt-10 scroll-mt-20">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {section.heading}
            </h2>
            {section.body?.split('\n\n').map((paragraph, j) => (
              <p key={j} className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {paragraph}
              </p>
            ))}
            {section.list && section.list.length > 0 && (
              <List className={(section.ordered ? 'list-decimal' : 'list-disc') + ' pl-6 space-y-2 mb-4'}>
                {section.list.map((item, j) => (
                  <li key={j} className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item}
                  </li>
                ))}
              </List>
            )}
            {guide && section.ordered && routeNote}
          </section>;
  }

  return (
    <article className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <a
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-medium mb-10 transition-colors"
          style={{ color: 'var(--accent)' }}
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          {labels.backToHome}
        </a>

        <nav id="breadcrumb" aria-label={labels.breadcrumb} className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          {crumbs.map(({ name, href }, index) => (
            <span key={href}>
              {index > 0 && <span aria-hidden="true" className="mx-2">›</span>}
              {index === crumbs.length - 1
                ? <span aria-current="page" style={{ color: 'var(--text-secondary)' }}>{name}</span>
                : <a href={href} className="underline">{name}</a>}
            </span>
          ))}
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
          {content.h1}
        </h1>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {guide && (
          <p className="mb-5 text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{guide.tagline}</p>
        )}
        {visit?.mapLabel && (
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <span>{visit.hours}</span>
            {guide && <a className="underline" href={visit.map} style={{ color: 'var(--accent)' }}>{planning.rating}</a>}
            <a className="rounded-lg px-4 py-2 underline" style={{ color: 'var(--accent)', border: '1px solid var(--border-color)' }} href={visit.map}>
              {visit.mapLabel}
            </a>
          </div>
        )}

        {visit?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img {...photoProps(visit.image, locale as AppLocale)} className="mb-8 w-full aspect-video object-cover rounded-lg" loading="eager" fetchPriority="high" referrerPolicy="no-referrer" />
        )}

        {guide && (
          <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">{planning.explore}</h2>
        )}
        {content.intro.split('\n\n').map((paragraph, i) => (
          <p
            key={i}
            className="text-base sm:text-lg leading-relaxed mb-5"
            style={{ color: 'var(--text-secondary)' }}
            dangerouslySetInnerHTML={{ __html: paragraph }}
          />
        ))}

        {topic.slug === 'nearby' && nearbyAreas.map((area) => (
          <section key={area.en} className="mt-10">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">{area[locale as AppLocale]}</h2>
            {renderCards(area.places.flatMap(slug => related.filter(entry => entry.slug === slug)))}
          </section>
        ))}

        {guide && content.sections.slice(0, 2).map(renderSection)}

        {content.about && (
          <section className="mt-8 rounded-lg p-5 sm:p-7" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4">{content.about.heading}</h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{content.about.body}</p>
          </section>
        )}

        {visit && (
          <section className="mt-8 rounded-lg p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-xl font-semibold mb-4">{t.facts}</h2>
            <dl className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {[[planning.name, guide?.localName], [planning.district, guide?.district], [t.address, visit.address], [t.operator, visit.operator], [t.hours, visit.hours], [t.admission, visit.admission]]
                .filter(([, value]) => value).map(([label, value]) => (
                  <div key={label} className="py-3 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-3"><dt className="font-medium">{label}</dt><dd>{value}</dd></div>
                ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-4" style={{ color: 'var(--accent)' }}>
              <a className="underline" href={visit.map}>{visit.mapLabel ?? t.map}</a>
              {visit.official && <ExternalSourceLink className="underline" href={visit.official}>{t.official}</ExternalSourceLink>}
            </div>
          </section>
        )}
        {(guide ? content.sections.slice(2) : content.sections).map(renderSection)}

        {!guide && routeNote}

        {visit?.detailImage && !samePhoto(visit.image, visit.detailImage.image) && (
          <figure className="mt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...photoProps(visit.detailImage.image, locale as AppLocale)} className="max-h-[34rem] w-full rounded-lg object-contain" loading="lazy" decoding="async" />
          </figure>
        )}

        {content.checked && (
          <p className="text-sm mt-10 mb-4" style={{ color: 'var(--text-muted)' }}>
            {labels.checked}{locale === 'zh' ? '：' : ': '}{content.checked}
          </p>
        )}

        {content.sources && content.sources.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {labels.sourcesTitle}
            </h2>
            <ul className="space-y-2">
              {content.sources.map((source, i) => (
                <li key={i}>
                  <ExternalSourceLink
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {source.label}
                  </ExternalSourceLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        {content.faq.length > 0 && (
          <section id="faq" className="mt-12 scroll-mt-20">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {labels.faqTitle}
            </h2>
            <div className="space-y-3">
              {content.faq.map((item, i) => (
                <details
                  key={i}
                  className="rounded-lg p-4"
                  style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                >
                  <summary className="cursor-pointer font-medium" style={{ color: 'var(--text-primary)' }}>
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {visit && (
          <section className="mt-12">
            <h2 className="font-display text-xl font-semibold mb-4">{t.reviews}</h2>
            <a className="underline" href={visit.map} style={{ color: 'var(--accent)' }}>{content.h1} · {t.map}</a>
          </section>
        )}

        {visit?.directionsHeading && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold mb-3">{visit.directionsHeading}</h2>
            <address className="not-italic mb-2">{visit.address}</address>
            <a className="underline" href={visit.map} style={{ color: 'var(--accent)' }}>{visit.mapLabel}</a>
          </section>
        )}

        {topic.slug !== 'nearby' && related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {labels.relatedTitle}
            </h2>
            {renderCards(related)}
          </section>
        )}
      </div>
    </article>
  );
}
