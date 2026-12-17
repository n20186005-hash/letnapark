import { buildPageGraph, type PageData } from '@/lib/schema';

export default function PageSchema(data: PageData) {
  const json = JSON.stringify(buildPageGraph(data)).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
