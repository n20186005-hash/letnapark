import type { TopicContent, TopicMeta } from '@/types/topic';
import { getTopicContent } from '@/content/topics';

// Server component: renders one topic guide. All links are plain anchors with an
// explicit locale prefix so the language switcher and hreflang stay consistent.
export default function TopicPage({
  locale,
  topic,
  content,
  labels,
}: {
  locale: string;
  topic: TopicMeta;
  content: TopicContent;
  labels: {
    home: string;
    group: string;
    faqTitle: string;
    relatedTitle: string;
    sourcesTitle: string;
    checked: string;
    backToHome: string;
  };
}) {
  const related = (content.related || [])
    .map((slug) => ({ slug, item: getTopicContent(locale, slug) }))
    .filter((entry) => entry.item);

  return (
    <article className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <a
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-medium mb-10 transition-colors"
          style={{ color: 'var(--accent)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          {labels.backToHome}
        </a>

        <nav aria-label="Breadcrumb" className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>
          <a href={`/${locale}`} className="underline" style={{ color: 'var(--text-muted)' }}>{labels.home}</a>
          <span className="mx-2">›</span>
          <span>{labels.group}</span>
          <span className="mx-2">›</span>
          <span style={{ color: 'var(--text-secondary)' }}>{content.h1}</span>
        </nav>

        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
          {content.h1}
        </h1>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {content.intro.split('\n\n').map((paragraph, i) => (
          <p
            key={i}
            className="text-base sm:text-lg leading-relaxed mb-5"
            style={{ color: 'var(--text-secondary)' }}
            dangerouslySetInnerHTML={{ __html: paragraph }}
          />
        ))}

        {content.sections.map((section, i) => (
          <section key={i} className="mt-10 scroll-mt-20">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {section.heading}
            </h2>
            {section.body?.split('\n\n').map((paragraph, j) => (
              <p key={j} className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {paragraph}
              </p>
            ))}
            {section.list && section.list.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 mb-4">
                {section.list.map((item, j) => (
                  <li key={j} className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {content.checked && (
          <p className="text-sm mt-10 mb-4" style={{ color: 'var(--text-muted)' }}>
            {labels.checked}: {content.checked}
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
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {content.faq.length > 0 && (
          <section className="mt-12">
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

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-xl sm:text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
              {labels.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map(({ slug, item }) => (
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
          </section>
        )}
      </div>
    </article>
  );
}
