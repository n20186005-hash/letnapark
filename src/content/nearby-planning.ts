import type { AppLocale } from '@/data/site';

export const planningLabels = {
  en: { explore: 'Explore the site', features: 'Highlights', heritage: 'History, architecture and culture', notes: 'Before you go', stay: 'Where to stay', rating: 'Rating and reviews on Google Maps', name: 'Local name', district: 'District', bookingQuestion: 'What should I plan before setting out?', stayQuestion: 'Where should I stay to reach it easily?' },
  cs: { explore: 'Prozkoumejte místo', features: 'Hlavní zajímavosti', heritage: 'Historie, architektura a kultura', notes: 'Před návštěvou', stay: 'Kde se ubytovat', rating: 'Hodnocení a recenze v Mapách Google', name: 'Místní název', district: 'Městská část', bookingQuestion: 'Co si připravit před cestou?', stayQuestion: 'Kde se ubytovat pro snadnou cestu?' },
  zh: { explore: '探索景点', features: '景区特色', heritage: '发现魅力：历史、建筑与文化', notes: '游览须知', stay: '住宿建议', rating: '在 Google 地图查看评分与评价', name: '当地名称', district: '所在城区', bookingQuestion: '出发前要先安排什么？', stayQuestion: '住在哪一带往返方便？' },
};

export function stayNear(locale: AppLocale, index: number) {
  const areas = {
    letna: {
      en: 'Stay around Letenské náměstí for an easy walk to the park and a tram connection into Holešovice. Choose a side street off the square if you prefer quieter evenings.',
      cs: 'Ubytujte se kolem Letenského náměstí kvůli pěší cestě do parku a tramvaji do Holešovic. Pro klidnější večery zvolte některou boční ulici.',
      zh: '住在 Letenské náměstí 附近，步行可去莱特纳公园，也能搭电车到霍莱绍维采。想要夜间安静一些，可选广场旁的支路。',
    },
    holesovice: {
      en: 'Look around Holešovice or the Letná side of Strossmayerovo náměstí. For a late event, choose somewhere near your departure stop and check the night tram before buying tickets.',
      cs: 'Hledejte ubytování v Holešovicích nebo u Strossmayerova náměstí směrem na Letnou. U pozdní akce volte místo u své zastávky a před nákupem vstupenek zkontrolujte noční tramvaj.',
      zh: '可住霍莱绍维采，或 Strossmayerovo 广场靠莱特纳的一侧。安排晚场时优先选靠回程站的位置，购票前先查夜间电车。',
    },
    oldTown: {
      en: 'Staré Město or Josefov works for a morning visit on foot. A stay near Staroměstská puts tram and metro connections within reach after a riverside or museum circuit.',
      cs: 'Pro ranní pěší návštěvu se hodí Staré Město nebo Josefov. Ubytování u Staroměstské nabízí tramvaj i metro po procházce u řeky nebo návštěvě muzeí.',
      zh: '想清早步行看景点，可住老城区或约瑟夫城。住在 Staroměstská 站附近，逛完河岸或博物馆后方便接电车和地铁。',
    },
    castle: {
      en: 'Stay in Hradčany for an early walk into the castle area, or near Malostranská for public transport. If you have luggage, check the hill and cobblestones between your accommodation and the stop.',
      cs: 'Na brzkou pěší cestu k Hradu zvolte Hradčany, kvůli MHD okolí Malostranské. Se zavazadly počítejte se svahem a dlažbou mezi zastávkou a ubytováním.',
      zh: '想一早走进城堡区可住 Hradčany，重视公共交通可选 Malostranská 一带。拖行李时先看住宿到车站之间的坡度和石板路。',
    },
    malaStrana: {
      en: 'Choose Malá Strana or Újezd if you want the river and gardens within walking distance. For a short stay that includes both banks, pick somewhere close to a tram stop.',
      cs: 'Zvolte Malou Stranu nebo Újezd, chcete-li mít řeku a zahrady pěšky. Při krátkém pobytu na obou březích se hodí ubytování u tramvaje.',
      zh: '想步行去河岸与花园，可住小城区或 Újezd。短住又想串联两岸时，选电车站旁更方便。',
    },
    troja: {
      en: 'For a Troja day trip, stay near Nádraží Holešovice for a straightforward bus connection. If the zoo or gardens are your main plan, check the return stop and last bus before leaving.',
      cs: 'Na výlet do Troji se hodí ubytování u Nádraží Holešovice se snadným přestupem na autobus. Při návštěvě zoo či zahrad si před cestou zjistěte zpáteční zastávku a poslední spoj.',
      zh: '去特罗亚一日游，可住在 Nádraží Holešovice 站周边，便于转公交。以动物园或植物园为主时，出发前存好回程站与末班车。',
    },
  };
  const area = index < 4 ? 'letna' : index <= 14 ? 'holesovice'
    : index === 22 || index === 23 ? 'castle'
    : [24, 25, 27].includes(index) ? 'malaStrana'
    : index >= 29 ? 'troja' : 'oldTown';
  return areas[area][locale];
}

const visitMinutes = [
  [20, 40], [15, 30], [75, 120], [60, 120], [60, 90], [20, 40], [45, 60], [45, 75],
  [90, 150], [45, 90], [30, 60], [20, 30], [30, 60], [20, 30], [20, 45], [15, 30],
  [30, 60], [60, 100], [25, 45], [30, 45], [20, 35], [25, 45], [120, 180], [60, 90],
  [30, 60], [25, 45], [30, 60], [60, 90], [60, 100], [180, 300], [60, 100], [90, 150],
] as const;

export function visitTime(locale: AppLocale, index: number) {
  if (index === 6) return {
    en: 'Allow only a brief exterior stop while the museum is closed.',
    cs: 'Během uzavření počítejte jen s krátkou zastávkou venku.',
    zh: '闭馆期间只需安排短暂停留，看看外观。',
  }[locale];
  const [lower, upper] = visitMinutes[index];
  const range = lower + '–' + upper;
  const show = [4, 10, 11, 13, 16].includes(index);
  const exterior = index === 5;
  return {
    en: show ? 'Allow time for arrival and ticket checks in addition to the length of the event.'
      : 'Allow ' + range + ' minutes for ' + (exterior ? 'the exterior and a walk through the exhibition grounds.' : 'this stop at an unhurried pace.'),
    cs: show ? 'K délce programu připočtěte čas na příchod a kontrolu vstupenek.'
      : 'Vyhraďte si ' + range + ' minut na ' + (exterior ? 'exteriér a procházku areálem Výstaviště.' : 'klidnou návštěvu.'),
    zh: show ? '按票面时长安排活动，再额外留出步行到入口和验票的时间。'
      : '建议预留 ' + range + ' 分钟' + (exterior ? '看外观并沿展览场步行。' : '慢慢参观。'),
  }[locale];
}
