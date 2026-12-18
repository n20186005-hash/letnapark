import { officialLink } from './official-links';
import searchCopy from './nearby-search.json';
import { nearbyRecommendations } from './routes';
import visitorData from './nearby-visitor.json';
import { planningLabels, stayNear, visitTime } from './nearby-planning';
import type { AppLocale } from '@/data/site';
import type { TopicContent } from './topics-types';
import data from './nearby-data.json';
import { nearbyDetail } from './nearby-detail';

export const nearbyPlaces = data;
export const nearbyLabels = {
  en: { nearby: 'Nearby attractions', intro: 'Explore museums, parks and landmarks around Letná and across the Vltava.', facts: 'Visitor information', address: 'Address', operator: 'Managed by', hours: 'Opening hours', admission: 'Admission', arrival: 'Getting there', map: 'Open in Google Maps', reviews: 'Visitor reviews on Google Maps', official: 'Hours, admission and programme', stop: 'Public transport stop', questions: ['What should I look out for?', 'Which stop should I use?', 'When can I visit?', 'Do I need a ticket?', 'Where can I go next?'], schedule: 'See the venue calendar for your visit date.', ticket: 'Check the venue’s admission or event listing for prices and reservations.', free: 'The outdoor area is free to visit.', public: 'Public outdoor access.', event: 'Entry follows the event or screening schedule.', jewish: 'Follow the visitor calendar, including Saturday and holiday closures.', castle: 'The castle grounds open 06:00–22:00. Interior hours vary by season.', castleTicket: 'Public courtyards are free. Interior circuits require a ticket.' },
  cs: { nearby: 'Zajímavosti v okolí', intro: 'Prozkoumejte muzea, parky a památky v okolí Letné a na druhém břehu Vltavy.', facts: 'Praktické informace', address: 'Adresa', operator: 'Správce', hours: 'Otevírací doba', admission: 'Vstupné', arrival: 'Jak se tam dostat', map: 'Otevřít v Mapách Google', reviews: 'Hodnocení návštěvníků v Mapách Google', official: 'Otevírací doba, vstupné a program', stop: 'Zastávka MHD', questions: ['Čeho si tu všimnout?', 'Na které zastávce vystoupit?', 'Kdy je možné přijít?', 'Potřebuji vstupenku?', 'Kam pokračovat v okolí?'], schedule: 'Otevírací dobu pro svůj termín najdete v návštěvnickém kalendáři.', ticket: 'Ceny a rezervace najdete v ceníku nebo u konkrétní akce.', free: 'Venkovní prostor je přístupný zdarma.', public: 'Volně přístupný venkovní prostor.', event: 'Vstup se řídí programem akce nebo projekce.', jewish: 'Sledujte kalendář návštěv včetně sobotních a svátečních uzavírek.', castle: 'Areál Hradu je otevřen od 6:00 do 22:00. Doba vstupu do budov závisí na sezóně.', castleTicket: 'Nádvoří jsou zdarma, prohlídkové okruhy v interiérech vyžadují vstupenku.' },
  zh: { nearby: '周边游览', intro: '从莱特纳出发，串联布拉格的博物馆、公园与伏尔塔瓦河两岸地标。', facts: '基础信息', address: '地址', operator: '管理单位', hours: '开放时间', admission: '门票', arrival: '交通方式', map: '在 Google 地图中打开', reviews: '在 Google 地图查看评分和评价', official: '开放时间、票价与活动安排', stop: '建议下车站', questions: ['这里有哪些看点？', '乘公共交通在哪站下车？', '什么时候可以去？', '需要买票吗？', '附近还能接着去哪里？'], schedule: '按出行日期查看场馆公布的开放安排。', ticket: '价格和预约方式见场馆票务或相应的活动页面。', free: '户外公共区域免费。', public: '户外公共区域开放。', event: '入场时间按具体活动或放映场次安排。', jewish: '按访客日历安排行程，留意周六和节日闭馆。', castle: '城堡区 06:00–22:00 开放，建筑内部的参观时段按季节调整。', castleTicket: '公共庭院免费，参观建筑内部请购买对应路线的套票。' },
};

const detailLabels = {
  en: {
    about: (name: string) => 'About ' + name,
    managed: (operator: string) => 'This site is managed by ' + operator + '.',
    advice: 'Visit tips',
    walk: 'Walking route', photo: 'Photo spots', directions: 'Address and directions',
    navigate: (name: string) => 'View ' + name + ' on Google Maps',
    photoQuestion: 'Where is a good place to take photos?',
    onwardQuestion: 'How can I continue the walk?',
  },
  cs: {
    about: (name: string) => 'O místě: ' + name,
    managed: (operator: string) => 'Správce: ' + operator,
    advice: 'Tipy k návštěvě',
    walk: 'Pěší trasa', photo: 'Místa na focení', directions: 'Adresa a cesta',
    navigate: (name: string) => 'Zobrazit na mapě: ' + name,
    photoQuestion: 'Odkud se dá dobře fotit?',
    onwardQuestion: 'Jak pokračovat v procházce?',
  },
  zh: {
    about: (name: string) => '关于' + name,
    managed: (operator: string) => '管理单位：' + operator,
    advice: '游览建议',
    walk: '步行游览路线', photo: '拍摄机位', directions: '地址与导航',
    navigate: (name: string) => '在 Google 地图中查看' + (/^[A-Za-z]/.test(name) ? ' ' : '') + name,
    photoQuestion: '从哪里拍照更合适？',
    onwardQuestion: '看完以后怎么继续走？',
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

const nearbyFaq = {
  "en": [
    {
      "question": "Which stops work for the museums on Kostelní?",
      "answer": "From Letenské náměstí follow Ovenecká towards the park. Look for number 44 for agriculture and 42 for technology."
    },
    {
      "question": "Where can I combine a park walk with a show?",
      "answer": "Start at Výstaviště, check your planetarium showtime and fit a walk by the Stromovka ponds around it."
    },
    {
      "question": "Can I visit the Jewish Museum sites on Saturday?",
      "answer": "The synagogues and Old Jewish Cemetery close on Saturdays and Jewish holidays. Save the circuit ticket for an open day."
    },
    {
      "question": "Does my Prague Castle circuit ticket include Lobkowicz Palace?",
      "answer": "The palace sells its own museum and concert tickets. Check the inclusions before booking both."
    },
    {
      "question": "What can I see in Troja in winter?",
      "answer": "Start at the zoo early. The château interiors close for winter and frost can close the garden too."
    },
    {
      "question": "Which bridge leads from the market towards Karlín?",
      "answer": "Follow signs for Štvanická lávka (HolKa) from the river side of Holešovice Market. Continue across both arms of the river for Karlín."
    }
  ],
  "cs": [
    {
      "question": "Kde vystoupit k muzeím v Kostelní?",
      "answer": "Z Letenského náměstí jděte Oveneckou směrem k parku. Zemědělské muzeum je v čísle 44, technické v čísle 42."
    },
    {
      "question": "Kde spojit procházku parkem s představením?",
      "answer": "Začněte na Výstavišti a podle času projekce v planetáriu si naplánujte procházku kolem rybníků ve Stromovce."
    },
    {
      "question": "Dá se v sobotu projít okruh Židovského muzea?",
      "answer": "Synagogy a Starý židovský hřbitov mají o sobotách a židovských svátcích zavřeno. Okruh si naplánujte na jiný den."
    },
    {
      "question": "Platí na prohlídku Lobkowiczkého paláce vstupenka na okruh Pražského hradu?",
      "answer": "Palác má vlastní vstupenky do muzea i na koncerty. Před nákupem si zkontrolujte rozsah vstupenky."
    },
    {
      "question": "Co je v zimě přístupné v Troji?",
      "answer": "Do zoo vyrazte ráno. Interiéry zámku jsou v zimě uzavřené a při mrazu se zavírá i zahrada."
    },
    {
      "question": "Který most vede od tržnice do Karlína?",
      "answer": "Na nábřeží u Holešovické tržnice hledejte Štvanickou lávku (HolKa). Do Karlína přejděte obě ramena řeky."
    }
  ],
  "zh": [
    {
      "question": "去 Kostelní 街的博物馆在哪站下？",
      "answer": "从 Letenské náměstí 沿 Ovenecká 往公园走，农业博物馆在 44 号，技术博物馆在 42 号。"
    },
    {
      "question": "想散步又想看场放映，去哪合适？",
      "answer": "从 Výstaviště 出发，先确认天文馆场次，再决定放映前还是放映后去斯特罗莫夫卡的池塘边散步。"
    },
    {
      "question": "周六能参观犹太博物馆各馆吗？",
      "answer": "犹太会堂和老犹太公墓在周六及犹太节日关闭，请另选开放日使用联票。"
    },
    {
      "question": "布拉格城堡常规联票含洛布科维茨宫吗？",
      "answer": "宫内博物馆与音乐会单独售票。若购买组合票，先看包含项目再订。"
    },
    {
      "question": "冬天去特罗亚能看什么？",
      "answer": "动物园冬季闭园较早，适合上午去。宫殿室内冬季关闭，遇霜冻花园也会关闭。"
    },
    {
      "question": "从市场走去卡林区过哪座桥？",
      "answer": "到霍莱绍维采市场临河一侧找 Štvanická lávka（HolKa）人行桥。经过岛上岔口继续过河才到卡林区。"
    }
  ]
};

export function getNearbyContent(locale: string, slug: string): TopicContent | undefined {
  if (!(locale === 'en' || locale === 'cs' || locale === 'zh')) return undefined;
  const t = nearbyLabels[locale as AppLocale];
  if (slug === 'nearby') {
    return {
      ...searchCopy.nearby[locale],
      intro: t.intro, sections: [], faq: nearbyFaq[locale], related: data.map((place) => place.slug),
    };
  }
  const index = data.findIndex((place) => place.slug === slug);
  if (index < 0) return;
  const place = data[index];
  const search = searchCopy[slug as keyof typeof searchCopy]?.[locale];
  if (!search) throw new Error('Missing nearby metadata for ' + locale + '/' + slug);
  const name = 'h1' in search ? search.h1 : place.names[locale];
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
  const map = slug === 'holka-footbridge' || slug === 'prague-castle' ? place.map : 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(place.names.cs + ', ' + address);
  const planning = planningLabels[locale];
  const visitor = (visitorData as Record<string, Record<AppLocale, { tagline: string; note: string; hours?: string; price?: string }>>)[slug][locale];
  const visitHours = visitor.hours ?? hours;
  const visitAdmission = visitor.price ?? admission;
  const stay = stayNear(locale, index);
  const district = index <= 13 || index >= 29 ? 'Praha 7'
    : index === 14 ? 'Praha 7 / Praha 8'
    : index === 15 ? 'Praha 7 / Praha 1' : 'Praha 1';
  const questions = [...t.questions.slice(0, 4), labels.photoQuestion, labels.onwardQuestion, planning.bookingQuestion];
  const answers = [place.highlights[locale], arrival + (locale === 'zh' ? '。' : '. ') + detail.approach, visitHours, visitAdmission, detail.photograph, detail.onward, visitor.note];

  return {
    ...search, h1: name, intro: tip,
    guide: { tagline: visitor.tagline, localName: place.names.cs, district },
    about: { heading: labels.about(name), body: labels.managed(operator) },
    sections: [
      { heading: labels.advice, body: visitTime(locale, index) },
      { heading: planning.features, body: place.highlights[locale] },
      { heading: t.hours, body: visitHours },
      { heading: t.admission, body: visitAdmission },
      { heading: t.arrival, body: arrival + '\n\n' + detail.approach },
      { heading: planning.heritage, body: detail.history },
      { heading: labels.walk, list: [detail.approach, tip, detail.onward], ordered: true },
      { heading: planning.notes, body: visitor.note },
      { heading: labels.photo, body: detail.photograph },
      { heading: planning.stay, body: stay },
    ],
    visit: {
      placeName: name, address, operator, hours: visitHours, admission: visitAdmission, map,
      mapLabel: labels.navigate(name), directionsHeading: labels.directions,
      official: officialLink(place.official, locale), image: place.image, detailImage: place.detailImage,
    },
    faq: questions.map((question, i) => ({ question, answer: answers[i] })),
    related: nearbyRecommendations[slug],
  };
}
