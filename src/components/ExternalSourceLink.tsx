import { useLocale } from 'next-intl';
import type { ComponentProps } from 'react';
import { externalLinkLanguage } from '@/content/external-link-languages';

const languageNames = {
  en: { cs: 'Czech', en: 'English' },
  cs: { cs: 'česky', en: 'anglicky' },
  zh: { cs: '捷克语', en: '英语' },
};

type Props = Omit<ComponentProps<'a'>, 'children'> & { href: string; children: string };

export default function ExternalSourceLink({ href, children, ...props }: Props) {
  const locale = useLocale();
  const language = externalLinkLanguage(href);
  const isCrossLanguage = language !== undefined && locale !== language;
  const names = locale === 'cs' ? languageNames.cs : locale === 'zh' ? languageNames.zh : languageNames.en;

  const marker = isCrossLanguage
    ? locale === 'zh' ? `（${names[language]}）` : `(${names[language]})`
    : undefined;
  // Keep the visible name and language together even in a screen reader's link list.
  const accessibleName = marker ? children + (locale === 'zh' ? '' : ' ') + marker : props['aria-label'];

  return (
    <a {...props} href={href} hrefLang={isCrossLanguage ? language : undefined} aria-label={accessibleName}>
      {children}
      {marker && (
        <span className="ms-1 whitespace-nowrap text-xs font-normal" data-link-language={language}>
          {marker}
        </span>
      )}
    </a>
  );
}
