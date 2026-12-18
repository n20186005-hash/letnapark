import type { AppLocale } from '@/data/site';

// Same-place equivalents confirmed on the operators' or tourism authorities' sites.
const czech: Record<string, string> = {
  'https://www.museumkampa.cz/visit/': 'https://www.museumkampa.cz/navsteva/',
  'https://www.zoopraha.cz/en/before-visit': 'https://www.zoopraha.cz/navsteva',
  'https://www.botanicka.cz/en/for-visitors/basic-info/entrance-fees': 'https://www.botanicka.cz/pro-navstevniky/zakladni-informace/vstupne.html',
  'https://www.ngprague.cz/en/about/admission': 'https://www.ngprague.cz/o-nas/vstupne-a-objednavky-akci',
  'https://prague.eu/en/objevujte/bio-oko/': 'https://prague.eu/cs/objevujte/bio-oko/',
  'https://prague.eu/en/objevujte/charles-bridge-karluv-most/': 'https://prague.eu/cs/objevujte/karluv-most/',
  'https://prague.eu/en/objevujte/cross-club/': 'https://prague.eu/cs/objevujte/cross-club/',
  'https://prague.eu/en/objevujte/expo-58-art/': 'https://prague.eu/cs/objevujte/expo-58-art/',
  'https://prague.eu/en/objevujte/la-fabrika/': 'https://prague.eu/cs/objevujte/la-fabrika/',
  'https://prague.eu/en/objevujte/letna-water-tower/': 'https://prague.eu/cs/objevujte/vodarenska-vez-na-letne/',
  'https://prague.eu/en/objevujte/market-in-holesovice/': 'https://prague.eu/cs/objevujte/zeleninovy-trh-v-holesovicke-trznici/',
  'https://prague.eu/en/objevujte/old-town-square-staromestske-namesti/': 'https://prague.eu/cs/objevujte/staromestske-namesti/',
  'https://prague.eu/en/objevujte/prague-castle-prazsky-hrad/': 'https://prague.eu/cs/objevujte/prazsky-hrad/',
  'https://prague.eu/en/objevujte/royal-game-reserve-stromovka/': 'https://prague.eu/cs/objevujte/kralovska-obora-stromovka/',
  'https://prague.eu/en/objevujte/rudolfinum/': 'https://prague.eu/cs/objevujte/rudolfinum/',
  'https://prague.eu/en/objevujte/sea-world-morsky-svet/': 'https://prague.eu/cs/objevujte/morsky-svet/',
  'https://prague.eu/en/objevujte/svatopluk-cech-bridge/': 'https://prague.eu/cs/objevujte/cechuv-most/',
  'https://prague.eu/en/objevujte/the-church-of-st-anthony-of-padua-kostel-sv-antonina-paduanskeho/': 'https://prague.eu/cs/objevujte/kostel-sv-antonina-paduanskeho/',
  'https://prague.eu/en/objevujte/the-holka-footbridge/': 'https://prague.eu/cs/objevujte/lavka-holka/',
  'https://prague.eu/en/objevujte/vnitroblock/': 'https://prague.eu/cs/objevujte/vnitroblock/',
  'https://prague.eu/en/objevujte/wallenstein-garden-valdstejnska-zahrada/': 'https://prague.eu/cs/objevujte/valdstejnska-zahrada/',
  'https://pragueexhibitiongrounds.com/industrial-palace-opening/': 'https://pronajem.navystavisti.cz/otevirame-prumyslovy-palac/',
  'https://www.dox.cz/en/visit-us': 'https://www.dox.cz/navstivte-nas',
  'https://www.ghmp.cz/en/opening-hours-and-admission/ghmp-zamek-troja/': 'https://www.ghmp.cz/oteviraci-doba-a-vstupne/ghmp-zamek-troja/',
  'https://www.jewishmuseum.cz/en/info/visit/opening-hours/': 'https://www.jewishmuseum.cz/informace/navstivte-nas-rozcestnik/oteviraci-doba/',
  'https://www.lobkowicz.cz/en/lobkowicz-palace': 'https://www.lobkowicz.cz/lobkowiczky-palac',
  'https://www.ngprague.cz/en/about/buildings/convent-of-st-agnes-of-bohemia': 'https://www.ngprague.cz/o-nas/budovy/klaster-sv-anezky-ceske',
  'https://www.nm.cz/en/visit-us/buildings/lapidarium-of-the-national-museum': 'https://www.nm.cz/navstivte-nas/objekty/lapidarium-narodniho-muzea',
  'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel': 'https://www.ntm.cz/zakladni-informace/objekty/letensky-kolotoc-v-praze',
  'https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague': 'https://www.nzm.cz/navstivte-nas/oteviraci-doba/nzm-praha',
  'https://www.planetum.cz/en/planetarium-prague/': 'https://www.planetum.cz/planetarium-praha/',
  'https://www.synagogue.cz/en/old-new-synagogue': 'https://www.synagogue.cz/staronova-synagoga',
  'https://www.upm.cz/en/visiting/opening-hours/': 'https://www.upm.cz/navstivte-nas/oteviraci-doba/',
};

const english: Record<string, string> = {
  'https://www.letenskyzamecek.cz/': 'https://www.letenskyzamecek.cz/en/',
  'https://www.ntm.cz/': 'https://www.ntm.cz/en',
};

const chinese: Record<string, string> = {
  'https://prague.eu/en/objevujte/charles-bridge-karluv-most/': 'https://www.visitczechia.com/zh-cn/things-to-do/places/landmarks/urban-architecture/c-prague-charles-bridge-and-bridge-towers',
  'https://prague.eu/en/objevujte/old-town-square-staromestske-namesti/': 'https://www.visitczechia.com/zh-cn/things-to-do/places/landmarks/urban-architecture/c-prague-old-town-square',
  'https://prague.eu/en/objevujte/prague-castle-prazsky-hrad/': 'https://www.visitczechia.com/zh-cn/things-to-do/places/landmarks/castles-and-ruins/c-prague-castle',
  'https://www.synagogue.cz/en/old-new-synagogue': 'https://www.visitczechia.com/zh-cn/things-to-do/places/landmarks/jewish-monuments/c-prague-old-new-synagogue',
};

export function officialLink(url: string | undefined, locale: AppLocale) {
  if (!url) return undefined;
  const localized = { cs: czech, en: english, zh: chinese };
  return localized[locale][url] ?? (locale === 'zh' ? english[url] : undefined) ?? url;
}
