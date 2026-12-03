import type { AppLocale } from '@/data/site';
import type { TopicContent } from './topics-types';
import data from './nearby-data.json';

export const nearbyPlaces = data;
export const nearbyLabels = {
  en: { nearby: 'Nearby attractions', intro: 'Explore museums, parks and landmarks around Letná and across the Vltava.', facts: 'Visitor information', address: 'Address', operator: 'Managed by', hours: 'Opening hours', admission: 'Admission', arrival: 'Getting there', map: 'Open in Google Maps', reviews: 'Visitor reviews on Google Maps', official: 'Hours, admission and programme', stop: 'Public transport stop', questions: ['Where should I start?', 'Which stop should I use?', 'When can I visit?', 'Do I need a ticket?', 'Where can I go next?'], schedule: 'See the venue calendar for your visit date.', ticket: 'Check the venue’s admission or event listing for prices and reservations.', free: 'The outdoor area is free to visit.', public: 'Public outdoor access.', event: 'Entry follows the event or screening schedule.', jewish: 'Follow the visitor calendar, including Saturday and holiday closures.', castle: 'The castle grounds open 06:00–22:00. Interior hours vary by season.', castleTicket: 'Public courtyards are free. Interior circuits require a ticket.' },
  cs: { nearby: 'Zajímavosti v okolí', intro: 'Prozkoumejte muzea, parky a památky v okolí Letné a na druhém břehu Vltavy.', facts: 'Praktické informace', address: 'Adresa', operator: 'Správce', hours: 'Otevírací doba', admission: 'Vstupné', arrival: 'Jak se tam dostat', map: 'Otevřít v Mapách Google', reviews: 'Hodnocení návštěvníků v Mapách Google', official: 'Otevírací doba, vstupné a program', stop: 'Zastávka MHD', questions: ['Kde začít prohlídku?', 'Na které zastávce vystoupit?', 'Kdy je možné přijít?', 'Potřebuji vstupenku?', 'Kam pokračovat v okolí?'], schedule: 'Otevírací dobu pro svůj termín najdete v návštěvnickém kalendáři.', ticket: 'Ceny a rezervace najdete v ceníku nebo u konkrétní akce.', free: 'Venkovní prostor je přístupný zdarma.', public: 'Volně přístupný venkovní prostor.', event: 'Vstup se řídí programem akce nebo projekce.', jewish: 'Sledujte kalendář návštěv včetně sobotních a svátečních uzavírek.', castle: 'Areál Hradu je otevřen od 6:00 do 22:00. Doba vstupu do budov závisí na sezóně.', castleTicket: 'Nádvoří jsou zdarma, prohlídkové okruhy v interiérech vyžadují vstupenku.' },
  zh: { nearby: '周边游览', intro: '从莱特纳出发，串联布拉格的博物馆、公园与伏尔塔瓦河两岸地标。', facts: '基础信息', address: '地址', operator: '管理主体', hours: '开放时间', admission: '门票', arrival: '交通方式', map: '在 Google 地图中打开', reviews: '在 Google 地图看游客评分与评价', official: '开放、票务与节目', stop: '公共交通下车站', questions: ['到了以后从哪里开始看？', '搭公共交通在哪一站下？', '什么时候可以去？', '需要买票吗？', '附近还能接着去哪里？'], schedule: '按出行日期查看场馆公布的开放安排。', ticket: '价格和预约方式见场馆票务或当场活动页面。', free: '户外公共区域免费。', public: '户外公共区域开放。', event: '入场时间按具体活动或放映场次安排。', jewish: '按访客日历安排行程，留意周六和节日闭馆。', castle: '城堡区 06:00–22:00 开放，建筑内部的参观时段按季节调整。', castleTicket: '公共庭院免费，参观建筑内部请购买对应路线的套票。' },
};

export function getNearbyContent(locale: string, slug: string): TopicContent | undefined {
  if (!(locale === 'en' || locale === 'cs' || locale === 'zh')) return undefined;
  const t = nearbyLabels[locale as AppLocale];
  if (slug === 'nearby') {
    return {
      h1: t.nearby, metaTitle: t.nearby + ' | Letná Park', metaDescription: t.intro,
      intro: t.intro, sections: [], faq: [], related: data.map((place) => place.slug),
    };
  }
  const index = data.findIndex((place) => place.slug === slug);
  if (index < 0) return;
  const place = data[index];
  const name = place.names[locale];
  const tip = place.tips[locale];
  const publicAccess = ['park', 'bridge', 'outside'].includes(place.kind);
  const hoursByKind: Record<string, string> = {
    park: t.public, bridge: t.public, outside: t.public,
    show: t.event, jewish: t.jewish, castle: t.castle,
  };
  const hours = hoursByKind[place.kind] ?? t.schedule;
  const admission = place.kind === 'castle' ? t.castleTicket
    : publicAccess || place.kind === 'garden' ? t.free : t.ticket;
  const highlights = { en: 'What to see', cs: 'Co si prohlédnout', zh: '景点看点' }[locale];
  const arrival = t.stop + ' · ' + place.stop;
  const next = data[index + 1] ?? data[index - 1];

  return {
    h1: name, metaTitle: name + ' | Letná Park', metaDescription: tip, intro: tip,
    sections: [{ heading: highlights, body: place.highlights[locale] }, { heading: t.arrival, body: arrival }],
    visit: { address: place.address, operator: place.operator, hours, admission, map: place.map, official: place.official, image: place.image },
    faq: t.questions.map((question, i) => ({
      question, answer: [tip, arrival, hours, admission, next.names[locale]][i],
    })),
    related: [next.slug, 'nearby'],
  };
}
