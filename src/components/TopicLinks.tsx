import { getTranslations } from 'next-intl/server';
import { TOPIC_GROUPS, getTopicsByGroup } from '@/data/topics';
import { getTopicContent } from '@/content/topics';

// Server component: the six entry groups on the homepage that link every topic
// guide, so no topic page is orphaned.
export default async function TopicLinks({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'topics' });

  return (
    <section id="topics" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />
        <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t('intro')}
        </p>

        <div className="space-y-12">
          {TOPIC_GROUPS.map((group) => {
            const topics = getTopicsByGroup(group);
            return (
              <div key={group}>
                <h3 className="font-display text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {t(`groups.${group}`)}
                </h3>
                <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
                  {t(`groupsIntro.${group}`)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {topics.map((topic) => {
                    const content = getTopicContent(locale, topic.slug);
                    if (!content) return null;
                    return (
                      <a
                        key={topic.slug}
                        href={`/${locale}/${topic.slug}`}
                        className="block rounded-lg p-4 transition-colors"
                        style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}
                      >
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          {content.h1}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
