import { useLocale } from 'next-intl';
import type { ComponentProps } from 'react';
import { externalLinkLanguage } from '@/content/external-link-languages';

const languageNames = {
  en: { cs: 'Czech', en: 'English' },
  cs: { cs: 'česky', en: 'anglicky' },
  zh: { cs: '捷克语', en: '英语' },
};

type Props = ComponentProps<'a'> & { href: string };

export default function ExternalSourceLink({ href, children, ...props }: Props) {
  const locale = useLocale();
  const language = externalLinkLanguage(href);
  const isCrossLanguage = language !== undefined && locale !== language;
  const names = locale === 'cs' ? languageNames.cs : locale === 'zh' ? languageNames.zh : languageNames.en;

  return (
    <a {...props} href={href} hrefLang={isCrossLanguage ? language : undefined}>
      {children}
      {isCrossLanguage && (
        <span className="ms-1 whitespace-nowrap text-xs font-normal" data-link-language={language}>
          {locale === 'zh' ? `（${names[language]}）` : `(${names[language]})`}
        </span>
      )}
    </a>
  );
}
