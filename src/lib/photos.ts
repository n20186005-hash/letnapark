import photos from '@/content/photos.json';
import type { AppLocale } from '@/data/site';

type Photo = Record<AppLocale, string> & { width: number; height: number; alternate?: string };
const catalog: Record<string, Photo> = photos;

// The two Spanish Synagogue files are different resolutions of the same view.
export function samePhoto(main: string | undefined, detail: string) {
  return main && catalog[main]?.alternate === detail;
}

export function photoProps(src: string, locale: AppLocale) {
  const photo = catalog[src];
  const { width, height, alternate } = photo;
  const small = src.replace('/nearby/', '/responsive/').replace('.webp', '-720.webp');
  const candidates = width > 950
    ? [small + ' 720w', alternate && alternate + ' 900w', src + ' ' + width + 'w']
    : [];
  return {
    src, width, height, alt: photo[locale],
    srcSet: candidates.filter(Boolean).join(', ') || undefined,
    sizes: candidates.length ? '(min-width: 896px) 848px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)' : undefined,
  };
}
