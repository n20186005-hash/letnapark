import type { AppLocale } from '@/data/site';
import type { TopicContent } from './topics-types';
import data from './nearby-data.json';
import { nearbyDetail } from './nearby-detail';

export const nearbyPlaces = data;
export const nearbyLabels = {
  en: { nearby: 'Nearby attractions', intro: 'Explore museums, parks and landmarks around Letná and across the Vltava.', facts: 'Visitor information', address: 'Address', operator: 'Managed by', hours: 'Opening hours', admission: 'Admission', arrival: 'Getting there', map: 'Open in Google Maps', reviews: 'Visitor reviews on Google Maps', official: 'Hours, admission and programme', stop: 'Public transport stop', questions: ['Where should I start?', 'Which stop should I use?', 'When can I visit?', 'Do I need a ticket?', 'Where can I go next?'], schedule: 'See the venue calendar for your visit date.', ticket: 'Check the venue’s admission or event listing for prices and reservations.', free: 'The outdoor area is free to visit.', public: 'Public outdoor access.', event: 'Entry follows the event or screening schedule.', jewish: 'Follow the visitor calendar, including Saturday and holiday closures.', castle: 'The castle grounds open 06:00–22:00. Interior hours vary by season.', castleTicket: 'Public courtyards are free. Interior circuits require a ticket.' },
  cs: { nearby: 'Zajímavosti v okolí', intro: 'Prozkoumejte muzea, parky a památky v okolí Letné a na druhém břehu Vltavy.', facts: 'Praktické informace', address: 'Adresa', operator: 'Správce', hours: 'Otevírací doba', admission: 'Vstupné', arrival: 'Jak se tam dostat', map: 'Otevřít v Mapách Google', reviews: 'Hodnocení návštěvníků v Mapách Google', official: 'Otevírací doba, vstupné a program', stop: 'Zastávka MHD', questions: ['Kde začít prohlídku?', 'Na které zastávce vystoupit?', 'Kdy je možné přijít?', 'Potřebuji vstupenku?', 'Kam pokračovat v okolí?'], schedule: 'Otevírací dobu pro svůj termín najdete v návštěvnickém kalendáři.', ticket: 'Ceny a rezervace najdete v ceníku nebo u konkrétní akce.', free: 'Venkovní prostor je přístupný zdarma.', public: 'Volně přístupný venkovní prostor.', event: 'Vstup se řídí programem akce nebo projekce.', jewish: 'Sledujte kalendář návštěv včetně sobotních a svátečních uzavírek.', castle: 'Areál Hradu je otevřen od 6:00 do 22:00. Doba vstupu do budov závisí na sezóně.', castleTicket: 'Nádvoří jsou zdarma, prohlídkové okruhy v interiérech vyžadují vstupenku.' },
  zh: { nearby: '周边游览', intro: '从莱特纳出发，串联布拉格的博物馆、公园与伏尔塔瓦河两岸地标。', facts: '基础信息', address: '地址', operator: '管理主体', hours: '开放时间', admission: '门票', arrival: '交通方式', map: '在 Google 地图中打开', reviews: '在 Google 地图看游客评分与评价', official: '开放、票务与节目', stop: '公共交通下车站', questions: ['到了以后从哪里开始看？', '搭公共交通在哪一站下？', '什么时候可以去？', '需要买票吗？', '附近还能接着去哪里？'], schedule: '按出行日期查看场馆公布的开放安排。', ticket: '价格和预约方式见场馆票务或当场活动页面。', free: '户外公共区域免费。', public: '户外公共区域开放。', event: '入场时间按具体活动或放映场次安排。', jewish: '按访客日历安排行程，留意周六和节日闭馆。', castle: '城堡区 06:00–22:00 开放，建筑内部的参观时段按季节调整。', castleTicket: '公共庭院免费，参观建筑内部请购买对应路线的套票。' },
};

const detailLabels = {
  en: {
    about: (name: string) => 'About ' + name,
    managed: (operator: string) => 'This site is managed by ' + operator + '.',
    advice: 'Visit tips',
    walk: 'Walking route', photo: 'Photo spots', directions: 'Address and directions',
    navigate: (name: string) => 'Directions to ' + name,
    photoQuestion: 'Where is a good place to take photos?',
    onwardQuestion: 'How can I continue the walk?',
    waterHours: 'The outdoor area opens daily 10:00–18:00. The tower follows its published visiting and programme hours.',
    waterAdmission: 'Viewing from the public street is free. A tower visit has a separate admission charge.',
  },
  cs: {
    about: (name: string) => 'O místě ' + name,
    managed: (operator: string) => 'O návštěvnický provoz se stará ' + operator + '.',
    advice: 'Tipy k návštěvě',
    walk: 'Pěší trasa', photo: 'Místa na focení', directions: 'Adresa a cesta',
    navigate: (name: string) => 'Trasa k místu ' + name,
    photoQuestion: 'Odkud se dá dobře fotit?',
    onwardQuestion: 'Jak pokračovat v procházce?',
    waterHours: 'Venkovní areál je otevřen denně od 10 do 18 hodin. Vstup do věže se řídí zveřejněnou otevírací dobou a programem.',
    waterAdmission: 'Pohled z veřejné ulice je zdarma. Na prohlídku věže se platí vstupné.',
  },
  zh: {
    about: (name: string) => '关于' + name,
    managed: (operator: string) => '这里由' + operator + '管理。',
    advice: '游览建议',
    walk: '步行游览路线', photo: '拍摄机位', directions: '地址与导航',
    navigate: (name: string) => '导航至' + name,
    photoQuestion: '从哪里拍照更合适？',
    onwardQuestion: '看完以后怎么继续走？',
    waterHours: '室外区域每日 10:00–18:00 开放。进塔参观按水塔公布的开放和活动安排。',
    waterAdmission: '在公共街道看水塔外观免费，进塔参观另购票。',
  },
};

const operatorZh: Record<string, string> = {
  'DDM Praha 7': '布拉格第七区儿童与青少年中心（DDM Praha 7）',
  'Římskokatolická farnost Praha-Holešovice': '布拉格霍莱绍维采罗马天主教堂区',
  'Národní galerie Praha': '布拉格国立美术馆',
  'Hlavní město Praha': '布拉格市政府',
  'Hlavní město Praha / TSK Praha': '布拉格市及其道路管理机构 TSK Praha',
  'Národní muzeum': '捷克国家博物馆',
  'Výstaviště Praha': '布拉格展览场运营方 Výstaviště Praha',
  'Česká filharmonie / Galerie Rudolfinum': '捷克爱乐乐团和鲁道夫美术馆',
  'Uměleckoprůmyslové museum v Praze': '布拉格工艺美术博物馆',
  'Židovské muzeum v Praze': '布拉格犹太博物馆',
  'Židovská obec v Praze': '布拉格犹太社群',
  'Správa Pražského hradu': '布拉格城堡管理处',
  'House of Lobkowicz': '洛布科维茨家族机构',
  'Senát Parlamentu České republiky': '捷克议会参议院',
  'Galerie hlavního města Prahy': '布拉格市立美术馆',
  'Botanická zahrada hl. m. Prahy': '布拉格市植物园管理机构',
  'Zoo Praha': '布拉格动物园',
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
  const labels = detailLabels[locale];
  const detail = nearbyDetail(slug, locale);
  const operator = locale === 'zh' ? operatorZh[place.operator] ?? place.operator : place.operator;
  const arrival = t.stop + ' · ' + place.stop;
  const address = /Praha/.test(place.address) ? place.address : place.address + ', Praha';
  const map = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(place.names.cs + ', ' + address);
  const visitHours = slug === 'letna-water-tower' ? labels.waterHours : hours;
  const visitAdmission = slug === 'letna-water-tower' ? labels.waterAdmission : admission;
  const next = data[index + 1] ?? data[index - 1];
  const questions = [...t.questions.slice(0, 4), labels.photoQuestion, labels.onwardQuestion];
  const answers = [detail.approach, arrival + ' — ' + detail.approach, visitHours, visitAdmission, detail.photograph, detail.onward];

  return {
    h1: name, metaTitle: name + ' | Letná Park', metaDescription: tip, intro: tip,
    about: { heading: labels.about(name), body: labels.managed(operator) + ' ' + detail.history },
    sections: [
      { heading: labels.advice, body: place.highlights[locale] },
      { heading: t.arrival, body: arrival + '\n\n' + detail.approach },
      { heading: labels.walk, list: [detail.approach, tip, detail.onward], ordered: true },
      { heading: labels.photo, body: detail.photograph },
    ],
    visit: {
      address, operator, hours: visitHours, admission: visitAdmission, map,
      mapLabel: labels.navigate(name), directionsHeading: labels.directions,
      official: place.official, image: place.image, detailImage: place.detailImage,
    },
    faq: questions.map((question, i) => ({ question, answer: answers[i] })),
    related: [next.slug, 'nearby'],
  };
}
