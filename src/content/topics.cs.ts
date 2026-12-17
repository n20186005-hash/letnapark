import type { TopicContentMap } from './topics-types';

// České tematické průvodce. Fakta stejná jako v angličtině: Prague City Tourism
// (prague.eu), NTM, NZM, Letenský zámeček a Letní Letná.
export const topicsCs: TopicContentMap = {
  viewpoints: {
    h1: 'Vyhlídky v Letenských sadech – odkud uvidíte pražské mosty',
    metaTitle: 'Vyhlídky na Letné – mosty, Metronom a zahradní restaurace',
    metaDescription: 'Od Hanavského pavilonu uvidíte několik mostů za sebou, od Metronomu přímo Čechův most. Projděte se od zámečku na západ a zjistěte, kde čekat svah.',
    intro: 'Chcete-li jediný záběr s řadou mostů, začněte na západě u Hanavského pavilonu. Na delší procházku vyrazte od zahradní restaurace na východě a sledujte, jak se po cestě podél řeky mění úhel pohledu.',
    sections: [
      {
        heading: '1. Zahradní restaurace u Letenského zámečku',
        body: 'Z Letenského náměstí jděte Oveneckou k muzeím a z Kostelní vystoupejte kolem kolotoče. U zámečku hledejte mezi stromy průhledy na střechy za Vltavou. Na veřejné promenádě můžete měnit místo i bez posezení u stolu.'
      },
      {
        heading: '2. Metronom a Čechův most',
        body: 'Řeku mějte po levé ruce. U podstavce někdejšího pomníku se otevře pohled v ose Čechova mostu na protější břeh. Zastavte se pod podstavcem a zvažte výstup. Nahoru vedou schody nebo velmi strmá rampa.'
      },
      {
        heading: '3. Mosty od Hanavského pavilonu',
        body: 'Pokračujte na západ k Hanavskému pavilonu. Na veřejné vyhlídce před ním se podívejte podél oblouku řeky, aby se mosty seřadily za sebou. Od Metronomu je přístup strmější. Do samotné budovy vedou schody.'
      },
      {
        heading: '4. Letenská pláň a cesta zpět',
        body: 'Volná plocha u zastávky Sparta naproti stadionu se hodí ke srazu. Kvůli fotkám mostů se držte promenády nad řekou. Od zahradní restaurace k pavilonu si se zastávkami nechte 60 až 90 minut. Kratší variantu zakončete u Metronomu a vraťte se.'
      }
    ],
    faq: [
      {
        question: 'Odkud dostanu do záběru několik mostů?',
        answer: 'Z veřejné vyhlídky u Hanavského pavilonu. Než přiblížíte obraz, najděte řadu mostů v oblouku řeky.'
      },
      {
        question: 'Odkud uvidím Čechův most přímo před sebou?',
        answer: 'Zastavte se u Metronomu nad schodištěm od mostu. V ose mostu se díváte směrem ke Starému Městu.'
      },
      {
        question: 'Musím si kvůli výhledu něco objednat?',
        answer: 'Ne. Využijte veřejnou promenádu u zámečku nebo vyhlídku před pavilonem. Stoly patří restauracím.'
      },
      {
        question: 'Kde vystoupit, když chci jen k pavilonu?',
        answer: 'Zvolte Chotkovy sady a vstup z Badeniho ulice. Počítejte s nerovným asfaltem a svahem u vyhlídky.'
      },
      {
        question: 'Mohu obejít podstavec Metronomu?',
        answer: 'Ano. Obejděte podstavec zezadu po cestě na straně Letenské pláně. Dál u pavilonu vás ještě čeká svah.'
      },
      {
        question: 'Jak si s kočárkem zkrátit procházku?',
        answer: 'Vstupte od Korunovační za budovou ministerstva vnitra. Projděte část prostřední promenády a před prudším západním úsekem se stejnou cestou vraťte.'
      }
    ],
    related: [
      'getting-here',
      'map',
      'accessibility',
      'sunset',
      'photography',
      'at-night',
      'hanavsky-pavilion',
      'beer-garden',
      'letenska-plan'
    ],
    sources: [
      {
        label: 'Prague City Tourism – bezbariérová trasa po Letné',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – přístupy a sklony cest',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Mapy Google – Letenské sady',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'prosinec 2026'
  },

  sunset: {
    h1: 'Západ slunce v Letenských sadech: kdy přijít a kde stát',
    metaTitle: 'Západ slunce na Letné: Místa, Období a Časy',
    metaDescription: 'Kdy a kde sledovat západ slunce na Letné: jak se slunce pohybuje v průběhu roku, kterou terasu zvolit, co s sebou a jak se po setmění vrátit.',
    intro: 'Na Letné si vyberte, zda chcete vidět samotný západ slunce, nebo mosty ve večerním světle. S obloukem řeky se mění i směr pohledu. K Hanavskému pavilonu přijďte ještě za světla, ať si prohlédnete cestu.',
    sections: [
      {
        heading: 'Kam slunce zapadá',
        body: 'Kolem rovnodennosti slunce zapadá přibližně na západě, v létě severozápadně a v zimě jihozápadně. Za stromy nebo domy může zmizet dřív. Ze stejného místa se mosty a slunce do záběru vždy nevejdou.',
        list: [
          'Kolem rovnodennosti se z vybrané cesty podívejte na západní obzor.',
          'V létě sledujte teplé světlo na střechách za řekou.',
          'V zimě si vyberte cestu zpět ještě za světla.',
        ],
      },
      {
        heading: 'Kdy přijít',
        body: 'Zjistěte si čas západu slunce v Praze pro daný den. Na vyhlídku dorazte s předstihem 30 až 45 minut. Na procházku od zahradní restaurace na západ s focením si předtím nechte dalších 60 až 90 minut.',
      },
      {
        heading: 'Co mít v popředí',
        list: [
          'Řada mostů: veřejná vyhlídka před Hanavským pavilonem.',
          'Střechy mezi stromy: promenáda u Letenského zámečku.',
          'Čechův most v přímé ose: cesta u Metronomu.',
          'Volná obloha u stadionu: Letenská pláň dál od řeky.',
        ],
      },
      {
        heading: 'Návrat po setmění',
        body: 'Před setměním ověřte zpáteční spoj v PID. Od pavilonu zamiřte přes Badeniho na Chotkovy sady. Od zámečku se vraťte přes Kostelní a Oveneckou na Letenské náměstí. Mokrá dlažba na svahu může klouzat.',
      },
    ],
    faq: [
      {
        question: 'V kolik hodin je na Letné západ slunce?',
        answer: 'Vyhledejte západ slunce pro Prahu na konkrétní den v místním čase. Za stromy může slunce zmizet dříve. Počítejte i s cestou zpět.',
      },
      {
        question: 'Dá se v létě na Letné sledovat západ slunce?',
        answer: 'Ano. V létě slunce zapadá na severozápadě, takže při pohledu přes řeku můžete zachytit hlavně odražené světlo.',
      },
      {
        question: 'Je Letná v noci bezpečná?',
        answer: 'Cestu si projděte za světla. Držte se osvětlených cest, vynechte prudké zkratky a na pozdní návrat si vezměte světlo.',
      },
      {
        question: 'Potřebuji na západ slunce na Letné vstupenku?',
        answer: 'Ne. Park, cesty i všechny vyhlídky jsou zdarma v kteroukoli hodinu.',
      },
      {
        question: 'Zapadá slunce vždy za Hradem?',
        answer: 'Ne. Ověřte datum i směr z konkrétního místa. Stačí popojít a poloha vůči Hradu se změní.',
      },
      {
        question: 'Odkud fotit světla mostů?',
        answer: 'Přijďte k vyhlídce před Hanavským pavilonem před soumrakem a prohlédněte si svah na zpáteční cestě.',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here', 'walking-route'],
    sources: [
      { label: 'Čas a směr západu slunce v Praze', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  map: {
    h1: 'Mapa Letenských sadů – vstupy, cesty a orientační body',
    metaTitle: 'Mapa Letenských sadů – vstupy, Metronom a vyhlídky',
    metaDescription: 'Od zahradní restaurace přes Metronom k Hanavskému pavilonu. Najděte na mapě správnou zastávku, vstup i místa s prudkým sklonem.',
    intro: 'Odkaz na Mapy Google níže otevře Letenské sady. Při pěší cestě zadávejte jednotlivé orientační body zvlášť. Značka parku neoznačuje konkrétní vchod.',
    sections: [
      {
        heading: 'Od východu na západ s řekou po levé ruce',
        body: 'Začněte u Letenského zámečku vedle zahradní restaurace. Po promenádě jděte k Pražskému metronomu nad Čechovým mostem. Dál na západ leží Hanavský pavilon s výhledem na řadu mostů. Při opačné cestě budete mít řeku vpravo.'
      },
      {
        heading: 'Tři přístupy na Letnou',
        list: [
          'Východ: Letenské náměstí → Ovenecká → muzea v Kostelní → krátké prudké stoupání po dlažbě u kolotoče.',
          'Střed: Korunovační → rovná asfaltová cesta za ministerstvem vnitra → hlavní parkové cesty.',
          'Západ: Chotkovy sady → Badeniho → západní část sadů. Pozor na praskliny a příčný sklon.'
        ]
      },
      {
        heading: 'Co z mapy snadno přehlédnete',
        body: 'Nábřeží a horní promenáda vypadají v mapě blízko sebe. Schodiště proti Čechovu mostu však spojuje dvě různé výškové úrovně. I v parku vás čeká další výstup na podstavec Metronomu. Cesta k pavilonu se u vyhlídky také svažuje.'
      },
      {
        heading: 'Místo srazu dál od řeky',
        body: 'Letenská pláň je volná plocha proti stadionu. Na sraz u zastávky Sparta si domluvte i stranu ulice. Za výhledem na řeku pokračujte do Letenských sadů.'
      }
    ],
    faq: [
      {
        question: 'Pod jakým názvem hledat park?',
        answer: 'Hledejte Letenské sady v Praze 7. Název Letenská pláň vás zavede na sousední volnou plochu.'
      },
      {
        question: 'Podle čeho najdu zahradní restauraci?',
        answer: 'Zadejte Letenský zámeček. Přicházíte-li od muzeí, u vstupu do parku uvidíte kolotoč.'
      },
      {
        question: 'Je pavilon východně od Metronomu?',
        answer: 'Leží západně. K Hanavskému pavilonu jděte s Vltavou po levé ruce.'
      },
      {
        question: 'Jaký bod zadat, abych se vyhnul schodům od řeky?',
        answer: 'Začněte na Korunovační a jděte za budovu ministerstva vnitra. Ověřte, že navržená cesta zůstává nahoře na Letné.'
      },
      {
        question: 'Kde je toaleta na trase městské procházky?',
        answer: 'Městský průvodce uvádí částečně přístupnou toaletu u občerstvení Na Baště poblíž bašty sv. Tomáše. Ověřte si otevírací dobu.'
      },
      {
        question: 'Mohu se řídit čísly tramvají na tištěné mapě?',
        answer: 'Mapu použijte pro orientaci v parku. Aktuální spoj vyhledejte v PID podle názvu zastávky a data cesty.'
      }
    ],
    related: [
      'getting-here',
      'viewpoints',
      'accessibility',
      'parking',
      'walking-route',
      'facilities'
    ],
    sources: [
      {
        label: 'PID – vyhledání spojení',
        url: 'https://pid.cz/'
      },
      {
        label: 'Prague City Tourism – bezbariérová trasa po Letné',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – přístupy a sklony cest',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Mapy Google – Letenské sady',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'prosinec 2026'
  },

  'getting-here': {
    h1: 'Jak se dostat do Letenských sadů tramvají, metrem i pěšky',
    metaTitle: 'Tramvají do Letenských sadů – kde vystoupit a kudy dál',
    metaDescription: 'Vyberte si zastávku podle cíle. Přestup na Hradčanské, cesta k zahradní restauraci, rovný vstup od Korunovační a přístup k vyhlídce od Chotkových sadů.',
    intro: 'Nejdřív si vyberte cíl v parku, pak hledejte spoj. Bod na nábřeží může být na mapě těsně u vyhlídky, ale ve skutečnosti vás od ní dělí dlouhé schodiště.',
    sections: [
      {
        heading: 'Přestup z metra A na Hradčanské',
        body: 'Hledejte tramvaj směrem na Spartu a Letenské náměstí. Před nástupem zkontrolujte seznam zastávek konkrétního spoje. Jedete-li autobusem nebo vlakem, zadejte do PID rovnou cílovou tramvajovou zastávku, ať vidíte i přestup.'
      },
      {
        heading: 'K zahradní restauraci, nebo ke stadionu?',
        body: 'K zahradní restauraci vystupte na Letenském náměstí. Jděte Oveneckou k muzeím, přejděte Kostelní a vystoupejte po krátké dlážděné cestě u kolotoče. Pokračujte k Letenskému zámečku. Máte-li sraz na Letenské pláni naproti stadionu, vystupte na Spartě.'
      },
      {
        heading: 'Pohodlnější vstup do sadů',
        body: 'Od zastávky Korunovační v ulici Milady Horákové vede za budovou ministerstva vnitra rovná asfaltová cesta přímo do středu sadů. S kočárkem se tak vyhnete prudšímu výjezdu od muzeí.'
      },
      {
        heading: 'Pěšky od řeky nebo od západu',
        body: 'Ze Starého Města vede Čechův most přímo ke schodišti pod Metronomem. Chcete-li začít u Hanavského pavilonu, vyhledejte si spoj do zastávky Chotkovy sady. Z Badeniho ulice vstoupíte do parku téměř po rovině, u pavilonu už je svah.'
      }
    ],
    faq: [
      {
        question: 'Jakou zastávku zadat pro cestu k zahradní restauraci?',
        answer: 'Pro tramvaj zadejte Letenské náměstí, pro pěší část Letenský zámeček. Náměstí a zámeček jsou dvě různá místa.'
      },
      {
        question: 'Dojedu metrem až do parku?',
        answer: 'Ne. Na Hradčanské na trase A přestupte na tramvaj podle toho, ke které části parku míříte.'
      },
      {
        question: 'Platí stejný přestup i při výluce?',
        answer: 'Vyhledejte spoj v PID pro den a čas cesty. Ověřte nástupní i výstupní zastávku, při výluce se mohou změnit obě.'
      },
      {
        question: 'Stačí pro cestu na vozíku nízkopodlažní tramvaj?',
        answer: 'Ověřte také přístup na obě nástupiště v daném směru. Pro rovný vstup do parku prověřte nejdřív zastávku Korunovační.'
      },
      {
        question: 'Mohu odjet z jiné zastávky?',
        answer: 'Ano. Po cestě na západ kolem Metronomu k pavilonu si před odchodem do Badeniho ulice ověřte odjezdy ze zastávky Chotkovy sady.'
      },
      {
        question: 'Dá se z nábřežní cyklotrasy vyjet přímo na vyhlídku?',
        answer: 'Cyklotrasa vede pod parkem. V přímém směru od Čechova mostu jsou schody. Výjezd na Letnou si proto naplánujte zvlášť v cyklistické mapě.'
      }
    ],
    related: [
      'map',
      'viewpoints',
      'accessibility',
      'from-old-town',
      'from-prague-airport',
      'from-main-station',
      'lesser-town-walk',
      'parking'
    ],
    sources: [
      {
        label: 'PID – vyhledání spojení',
        url: 'https://pid.cz/'
      },
      {
        label: 'Prague City Tourism – bezbariérová trasa po Letné',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – přístupy a sklony cest',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Mapy Google – Letenské sady',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'prosinec 2026'
  },

  parking: {
    "h1": "Parkování u Letné: zóny, parkoviště a park-and-ride",
    "metaTitle": "Parkování u Letné: Zóny, Parkoviště a P+R",
    "metaDescription": "Kde parkovat u Letenských sad v Praze: rezidentské modré zóny, placená parkoviště, která se plní první, park-and-ride, výluky při akcích a jak oficiálně zkontrolovat ceny.",
    "intro": "Před jízdou k parku ověřte provoz Garáží Letná v ulici Milady Horákové. Na delší výlet zvažte přestup na metro na P+R Letňany.",
    "sections": [
      {
        "heading": "Parkování v ulici: co zóny znamenají",
        "body": "Řiďte se značkou v daném úseku. V modré zóně mohou návštěvníci zaplatit online až za tři hodiny. Ověřte místní limit, registrační značku vozu a kód úseku."
      },
      {
        "heading": "Placená parkoviště",
        "body": "Ke Garážím Letná přijíždějte z Milady Horákové proti ulici U Sparty. U vjezdu zkontrolujte sazbu a případná omezení."
      },
      {
        "heading": "Od P+R Letňany metrem",
        "body": "Z Letňan jeďte metrem C na Vltavskou. V PID vyhledejte navazující tramvaj na Letenské náměstí k muzeím nebo na Spartu k pláni."
      },
      {
        "heading": "Jak oficiálně zkontrolovat sazby",
        "body": "Porovnejte cenu za celou dobu stání včetně zpáteční jízdy MHD. Pro stání přes noc si ověřte podmínky provozovatele."
      },
      {
        "heading": "Akční dny",
        "body": "Velké akce na Letenské pláni přinášejí dočasné výluky a řízení provozu kolem plošiny. V tyto dny pokládejte parkování v okolí za nepoužitelné, použijte P+R a počítejte s plnými tramvemi oběma směry."
      }
    ],
    "faq": [
      {
        "question": "Je v neděli parkování zdarma?",
        "answer": "Zkontrolujte provozní dobu na značce v daném úseku. Samotný víkend bezplatné stání nezaručuje."
      },
      {
        "question": "Stačí v modré zóně parkovací kotouč?",
        "answer": "Kotouč nenahrazuje úhradu. V provozní době zaplaťte online a dodržte časový limit."
      },
      {
        "question": "Co zadat do navigace?",
        "answer": "Vyhledejte Garáže Letná. Bod uprostřed parku vás může zavést k pěší cestě místo ke vjezdu."
      },
      {
        "question": "Dá se z Letňan dojít na Letnou pěšky?",
        "answer": "Jde o dvě různé části Prahy. Počítejte s metrem C na Vltavskou a přestupem na tramvaj."
      },
      {
        "question": "Kde nechat auto na půl dne?",
        "answer": "Porovnejte garáže s P+R. Čtyři hodiny už přesahují návštěvnický limit modré zóny v provozní době."
      },
      {
        "question": "Co se mění při fotbale?",
        "answer": "Zkontrolujte omezení u stadionu a zpáteční spoj v PID. Po zápase počítejte s frontami."
      }
    ],
    "related": [
      "getting-here",
      "map",
      "events",
      "letenska-plan",
      "accessibility"
    ],
    "sources": [
      {
        "label": "Parking Praha – P+R Letňany",
        "url": "https://parking.praha.eu/en/parking-options-in-prague/pr-park-ride/letnany/"
      },
      {
        "label": "Parking Praha – Modrá zóna",
        "url": "https://parking.praha.eu/en/parking-options-in-prague/parking-in-zones/blue-zone/"
      },
      {
        "label": "PID",
        "url": "https://pid.cz/en/"
      },
      {
        "label": "Google Maps – Garáže Letná",
        "url": "https://www.google.com/maps/search/?api=1&query=Gar%C3%A1%C5%BEe%20Letn%C3%A1%2C%20Praha%207"
      }
    ],
    "checked": "prosinec 2026"
  },

  'letenska-plan': {
    h1: 'Letenská pláň: k čemu plochá plocha vedle Letenských sad slouží',
    metaTitle: 'Letenská pláň Vysvětlena: Rozdíl od Letenských sad',
    metaDescription: 'Co je Letenská pláň a čím se liší od Letenských sad: rovná otevřená plocha pro sport, trhy a open-air koncerty a jak jsou obě oblasti spojené pěšky.',
    intro: 'Letenská pláň je volná plocha naproti stadionu. Letenské sady jsou park nad řekou. Před výběrem zastávky se domluvte na konkrétním místě srazu.',
    sections: [
      {
        heading: 'Rozdíl v jedné větě',
        body: 'Letenské sady = park s vyhlídkovou zdí, promenádami a pavilonem. Letenská pláň = otevřená pláň pro sport, trhy, skateboarding a open-air koncerty. Park je místo, kam jdeš pro výhled; pláň je místo, kde Praha pořádá velké venkovní akce.',
      },
      {
        heading: 'Co se na pláni děje',
        list: [
          'Open-air koncerty a festivaly, většinou v létě',
          'Sezónní trhy a pouťové akce',
          'Volná plocha pro sport, směrem k řece je u Metronomu samostatný prostor pro skateboardisty',
          'Každodenní využití: venčení psů, draci, běh, neoficiální fotbal',
        ],
      },
      {
        heading: 'Jak jsou obě propojeny',
        body: 'Od Sparty přejděte na pláň naproti stadionu. Směrem k řece dojdete k cestám za Metronomem. Na samotný podstavec vedou schody nebo velmi strmá rampa.',
      },
      {
        heading: 'Co čekat v akční den',
        body: 'Části pláně se uzavřou, tramvaje jedou plné a hluk se nese celým kopcem. Pokud jste přišli pro klidnou vyhlídku, před cestou si ověřte situaci s akcemi – park samotný obvykle zůstane otevřený, atmosfééra ale ne.',
      },
    ],
    faq: [
      {
        question: 'Je Letenská pláň stejná jako Letný park?',
        answer: 'Sousedí spolu. Pláň leží u stadionu, z promenády v sadech je výhled na řeku.',
      },
      {
        question: 'Proč je Letenská pláň známá?',
        answer: 'Konala se tu velká shromáždění včetně demonstrací v listopadu 1989. Na podstavci někdejšího Stalinova pomníku dnes stojí Metronom.',
      },
      {
        question: 'Kde přesně je Letenská pláň?',
        answer: 'V Praze 7 proti stadionu u zastávky Sparta. Za výhledem na řeku pokračujte do Letenských sadů.',
      },
      {
        question: 'Kde vystoupit na sraz u stadionu?',
        answer: 'Zvolte Spartu a domluvte se na straně ulice.',
      },
      {
        question: 'Kudy z pláně za výhledem na řeku?',
        answer: 'Jděte k Metronomu a dál k promenádě nad řekou.',
      },
      {
        question: 'Jsou všechny festivalové vstupy u Sparty?',
        answer: 'Ne. Ověřte bránu na vstupence, zvlášť u akcí poblíž Hanavského pavilonu.',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints', 'map'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná – praktické informace (areál a zastávky)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'prosinec 2026',
  },

  'beer-garden': {
    h1: 'Pivní zahrada na Letné: terasa s pražskou panoramou',
    metaTitle: 'Zahrádka na Letné – tramvaj, platba v hotovosti a výhled',
    metaDescription: 'Jak dojít od tramvaje k zahradní restauraci u Letenského zámečku, čím zaplatit a kde se projít, když jsou stoly obsazené.',
    intro: 'Zahradní restaurace je u Letenského zámečku na východě sadů. Mezi stromy zahlédnete střechy za řekou. Za výhledem na několik mostů za sebou pokračujte na západ až za Metronom.',
    sections: [
      {
        heading: 'Kde je a co dostanete',
        body: 'Do mapy zadejte Letenský zámeček, Letenské sady 341. Venkovní zahrádka a restaurace v přízemí mají odlišný provoz. Po veřejné promenádě se můžete projít i bez objednávky.',
        list: [
          'Z Letenského náměstí jděte Oveneckou k muzeím a z Kostelní vystoupejte po krátké dlážděné cestě kolem kolotoče.',
          'Přízemí zámečku je částečně bezbariérové; vyšší patra jen schody',
          'Vedle terasy je dětské hřiště',
        ],
      },
      {
        heading: 'Otevírací doba a sezóna',
        body: 'Před cestou si ověřte provoz přímo na stránce zahrádky. I v otevřeném parku může být výčep zavřený. Otevírací doba restaurace se nemusí shodovat s provozem zahrádky.',
      },
      {
        heading: 'Praktické tipy',
        list: [
          'Místa s nejlepším výhledem se v teplé víkendy berou první – přijďte před západem',
          'Vezměte si hotovost. Podle provozovatele lze na zahrádce platit pouze hotově.',
          'V rušných večerech se stoly sdílejí; je to pivní zahrada, ne restaurace',
          'Odpad odevzdejte do popelnic – trávníky jsou obývákem okolí',
        ],
      },
      {
        heading: 'Alternativy v okolí',
        body: 'Pokud je plno, vydejte se po veřejné cestě s řekou po levé ruce. U Metronomu uvidíte Čechův most, od Hanavského pavilonu řadu mostů. Závěr cesty k pavilonu je prudký.',
      },
    ],
    faq: [
      {
        question: 'Kde je pivní zahrada na Letné?',
        answer: 'U Letenského zámečku ve východní části sadů. Od tramvaje na Letenském náměstí jděte Oveneckou k muzeím.',
      },
      {
        question: 'Je pivní zahrada na Letné v zimě otevřená?',
        answer: 'Pro konkrétní den se informujte u provozovatele. I ze sousední veřejné cesty je výhled na řeku, pokud má výčep zavřeno.',
      },
      {
        question: 'Stojí vstup do pivní zahrady na Letné něco?',
        answer: 'Ne. Vstup je zdarma a platíte jen za to, co si u pultu objednáte.',
      },
      {
        question: 'Mohu na zahrádce platit kartou?',
        answer: 'Provozovatel uvádí na zahrádce pouze hotovost. Připravte si ji předem.',
      },
      {
        question: 'Uvidím řeku i bez místa u stolu?',
        answer: 'Ano. Z veřejné promenády vedle zahrádky se podívejte mezi stromy.',
      },
      {
        question: 'Jak se vyhnout svahu u kolotoče?',
        answer: 'Vstupte od Korunovační za ministerstvem a k zámečku pokračujte středem parku.',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Letenský zámeček – zahrádky', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček – stránky provozovatele', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'prosinec 2026',
  },

  metronome: {
    h1: 'Pražský Metronom na Letné: historie a současnost',
    metaTitle: 'Metronom v Praze (Letná): Historie, Rozměry a Návštěva',
    metaDescription: 'Metronom v Letenských sadech: kinetická plastika z roku 1991 na podstavci Stalinova pomníku, její rozměry, skate areál pod ní a jak se na plošinu dostat.',
    intro: 'Pražský metronom stojí nad Čechovým mostem na podstavci někdejšího Stalinova pomníku. Z parkové cesty se díváte přímo v ose mostu. Ke kyvadlu vás čeká ještě výstup.',
    sections: [
      {
        heading: 'Co to je',
        body: 'Metronom je kinetická plastika Vratislava Karla Nováka, instalovaná v roce 1991. S kyvným ramenem měří asi 25 metrů a váží kolem sedmi tun; kyvné rameno kývá v oblouku šedesáti stupňů a je vyváženo kyvným kladivem s dvoutunovou zátěží. Pohonný mechanismus je uložen v pyramidové bázi. Občas se mu říká Stroj času.',
      },
      {
        heading: 'Proč tam stojí',
        body: 'Podstavec je to, co zbylo ze Stalinova pomníka – patnáctiapůlmeterské žulové sochy odhalené 1. května 1955 a zbořené koncem roku 1962. Město základnu neodstranilo a nic monumentálního na jeho místo nepostavilo; dali na něj nědo pomíjivého a pohyblivého. Vtip je součástí významu: metronom udává rytmus, což je tichý komentář k režimu, který tvrdil, že historie je u konce.',
      },
      {
        heading: 'Návštěva plošiny',
        list: [
          'Od řeky u Čechova mostu vede dlouhé schodiště. Od Korunovační se do sadů dostanete po rovině za budovou ministerstva vnitra.',
          'Prostor pod ní je fungující skate spot, takže počítejte s deskami, koly a diváky',
          'Na podstavec vedou schody nebo velmi strmá rampa. Obejdete ho zezadu po cestě na straně Letenské pláně.',
          'Za řadou mostů pokračujte na západ k Hanavskému pavilonu. U vyhlídky se sklon cesty zvětšuje.',
        ],
      },
      {
        heading: 'Skate kultura dole',
        body: 'Rovnatý prostor pod Metronomem je jeden z nejznámějších skate areálů ve střední Evropě a je jím už desítky let. Je to sdílený veřejný prostor: skateboardisté mají na rampách prioritu, ale průchod je běžný. V létě se tam také konají alternativní programy a malé akce.',
      },
    ],
    faq: [
      {
        question: 'Co je Metronom v Letenských sadech?',
        answer: 'Kinetická plastika Vratislava Karla Nováka z roku 1991, stojící na podstavci zbořeného Stalinova pomníku. S kyvným ramenem měří asi 25 metrů.',
      },
      {
        question: 'Je Metronom Stalinův pomník?',
        answer: 'Ne. Nahradil Stalinův pomník, který byl odhalen v roce 1955 a zbořen v roce 1962. Z pomníku zůstal jen betonový podstavec.',
      },
      {
        question: 'Dá se vystoupit na plošinu Metronomu?',
        answer: 'Ano, ale nahoru vedou ze všech stran schody nebo velmi strmé rampy, takže pro invalidní vozík či kočárek není vhodná. Vyhlídku pod ní lze sledovat volně.',
      },
      {
        question: 'Který most je přímo pod Metronomem?',
        answer: 'Čechův most. Schodiště spojuje nábřeží s parkem nad mostem.',
      },
      {
        question: 'Jak se vyhnu schodům od nábřeží?',
        answer: 'Začněte nahoře na Korunovační a jděte asfaltovou cestou za ministerstvem do sadů.',
      },
      {
        question: 'Kudy odtud k pavilonu?',
        answer: 'Na západ s řekou vlevo. Před vyhlídkou počítejte s prudším svahem.',
      },
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset', 'accessibility', 'map'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism – Letná', url: 'https://prague.eu/en' },
    ],
    checked: 'prosinec 2026',
  },

  'hanavsky-pavilion': {
    h1: 'Hanavský pavilon: litinový vyhled na Letné',
    metaTitle: 'Hanavský Pavilon (Letná): Historie, Terasa a Přístup',
    metaDescription: 'Hanavský pavilon v Letenských sadech: litinová výstavní hala z roku 1891, terasa před ní, jak strmé jsou přístupy a jaké očekávat přístupnosti.',
    intro: 'Hanavský pavilon stojí západně od Metronomu. Z veřejné vyhlídky před ním se otevírá pohled na oblouk Vltavy s několika mosty za sebou. Kvůli fotografii nemusíte dovnitř.',
    sections: [
      {
        heading: 'Stavba',
        body: 'Pavilon vznikal jako výstavní a propagační pavilon Železárny Komárov pro Zemskou jubilejní výstavu 1891. Historicky to byla první pražská stavba z litiny a betonu a její zdobné neobarokní tvary jsou u průmyslového produktu záměrně exotické. Stojí na skalním výběžku na Letenské pláni, trochu stranou od hlavní promenády.',
      },
      {
        heading: 'Terasa',
        body: 'Dívejte se podél řeky. V širším záběru najděte mosty mezi stromy a pak výřez zužte. Pro pohled přímo v ose Čechova mostu jděte na východ k Metronomu.',
      },
      {
        heading: 'Přístup a stoupání',
        list: [
          'Cesta od Metronomu je strmější, má téměř dvojnásobný sklon oproti přístupu z druhé strany.',
          'Od zastávky Chotkovy sady vstupte z Badeniho ulice. Zpočátku je převýšení malé, ale asfalt je popraskaný a má příčný sklon. I mírnější přístup u pavilonu má sklon kolem 6 %.',
          'K pavilonu samému vedou schody; terasa před ním je dosažitelná z chodníku',
        ],
      },
      {
        heading: 'Přístupnost a současné využití',
        body: 'Pavilon je chráněná historická stavba a jeho interiér se využívá pro kulturní a komerční účely, které se v čase mění. Nepředpokládejte, že se dostanete dovnitř – považujte terasu za vyhlídku a na místě si ověřte, zda je něco otevřeno.',
      },
    ],
    faq: [
      {
        question: 'Co je Hanavský pavilon?',
        answer: 'Výstavní pavilon z litiny a betonu postavený pro Zemskou jubilejní výstavu 1891 Železárnou Komárov – historicky první taková pražská stavba.',
      },
      {
        question: 'Je vyhlídka u Hanavského pavilonu zdarma?',
        answer: 'Ano. Terasa venku je veřejná a volně přístupná v každou hodinu; jen vstup do budovy závisí na jejím aktuálním využití.',
      },
      {
        question: 'Je Hanavský pavilon bezbariérový?',
        answer: 'Do budovy vedou schody a i k venkovní vyhlídce vede svah. Pokud jsou prudší úseky překážkou, zvolte promenádu od Korunovační a před pavilonem se vraťte.',
      },
      {
        question: 'Jaký název zadat do mapy?',
        answer: 'Hledejte Hanavský pavilon v Praze 7. Vyhlídka na mosty je před budovou.',
      },
      {
        question: 'Která zastávka se hodí pro přístup od západu?',
        answer: 'Vystupte na Chotkových sadech a vstupte z Badeniho ulice. Zpáteční spoj ověřte zvlášť.',
      },
      {
        question: 'Dojdu odtud k zahradní restauraci u zámečku?',
        answer: 'Ano. Jděte na východ kolem Metronomu s řekou vpravo. Počítejte se svahem u pavilonu.',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history', 'map'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism – Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilon/' },
    ],
    checked: 'prosinec 2026',
  },

  'walking-route': {
    h1: 'Procházka Letnou od zámečku k vyhlídce na mosty',
    metaTitle: 'Pěšky Letnou – zámeček, Metronom a vyhlídka na mosty',
    metaDescription: 'Od Letenského zámečku na západ k Hanavskému pavilonu za 60 až 90 minut se zastávkami. Kratší procházku můžete otočit u Metronomu.',
    intro: 'Od zahradní restaurace jděte k pavilonu s Vltavou po levé ruce. Můžete skončit u zastávky Chotkovy sady nebo se vrátit stejnou cestou. Vyberte si návrat předem, zvlášť pokud se chcete vyhnout prudkým svahům.',
    sections: [
      {
        heading: 'Trasa krok za krokem',
        list: [
          'Vystupte na Letenském náměstí a jděte Oveneckou k muzeím.',
          'Přejděte Kostelní a vystoupejte krátkým dlážděným svahem u kolotoče.',
          'U Letenského zámečku se od zahrádky podívejte mezi stromy přes řeku.',
          'Po horní promenádě pokračujte na západ k Metronomu nad Čechovým mostem.',
          'Strmou rampu a schody obejděte za podstavcem ze strany pláně.',
          'Pokračujte na západ k Hanavskému pavilonu. Před posledním úsekem zvažte sklon cesty.',
          'Z veřejné cesty před pavilonem se podívejte podél řeky na řadu mostů.',
          'Přes Badeniho dojděte k tramvaji na Chotkovy sady, nebo se vraťte s řekou po pravé ruce.',
        ],
      },
      {
        heading: 'Čas a náročnost',
        body: 'Od zahradní restaurace k pavilonu si s focením nechte 60 až 90 minut. Připočtěte příchod od tramvaje, cestu zpět a případnou návštěvu muzea.',
      },
      {
        heading: 'Zkrácené varianty',
        list: [
          'Jedna vyhlídka: k pavilonu vstupte z Badeniho a počítejte se závěrečným svahem.',
          'Krátká procházka: u Metronomu se před prudším úsekem k pavilonu vraťte.',
          'Půl dne: přidejte Národní technické muzeum na Kostelní ulici a kolotoč',
        ],
      },
      {
        heading: 'Povrchy a počasí',
        body: 'Hlavní cesty mají asfaltový povrch nebo mozaikovou dlažbu. Po dešti pozor na kluzkou dlažbu ve svahu z Kostelní a na rozblácené zkratky. Před sestupem k řece zkontrolujte stav cesty.',
      },
    ],
    faq: [
      {
        question: 'Jak dlouhá je pěší trasa po Letné?',
        answer: 'Na cestu jedním směrem se zastávkami si nechte 60 až 90 minut. Návrat pěšky zabere další čas.',
      },
      {
        question: 'Je chůze po Letné náročná?',
        answer: 'Prostřední část je mírnější. Počítejte se stoupáním u muzeí a prudší cestou od Metronomu k pavilonu.',
      },
      {
        question: 'Dá se Letná projet s kočárkem?',
        answer: 'Začněte na Korunovační a jděte po rovné asfaltové cestě za ministerstvem vnitra. Projděte část hlavní promenády a vraťte se stejnou cestou.',
      },
      {
        question: 'Kde začít procházku nad řekou?',
        answer: 'Jako první bod zadejte Letenský zámeček. Na západ půjdete s řekou po levé ruce.',
      },
      {
        question: 'Musím vystoupat na podstavec?',
        answer: 'Ne. Obejděte ho ze strany pláně a pokračujte na západ.',
      },
      {
        question: 'Kde skončit bez návratu stejnou cestou?',
        answer: 'Od pavilonu vyjděte do Badeniho ulice a ověřte tramvaje ze zastávky Chotkovy sady.',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka', 'viewpoints'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  'from-old-town': {
    h1: 'Ze Starého Města do Letenských sad pěšky',
    metaTitle: 'Staré Město na Letnou: Pěší Trasa a Doprava',
    metaDescription: 'Jak se dostat z pražského Starého Města na Letnou: pěší trasa přes řeku a nahoru, jak dlouho trvá a rychlejší alternativy tramvají a metrem.',
    intro: 'Ze Staroměstského náměstí vede přímá cesta k Metronomu přes Čechův most a dlouhé schodiště. Pro pohodlnější vstup jeďte MHD nahoru na Letnou.',
    sections: [
      {
        heading: 'Pěší trasa',
        body: 'Ze Staroměstského náměstí jděte Pařížskou přes Čechův most. Schody přímo před vámi vedou k Metronomu. Nahoře jděte na západ k Hanavskému pavilonu nebo na východ k zahradní restauraci.',
        list: [
          'Začátek: Staroměstské náměstí, dále Pařížskou',
          'Čas: 20–30 minut běžným tempem, se zastávkami víc',
          'Výstup: asi 40 m od hladiny na terasu',
          'Povrch: městské ulice a schody – pohodlná obuv, ne podpatky',
        ],
      },
      {
        heading: 'Dopravní alternativy',
        body: 'Ze Staroměstské nebo Můstku jeďte metrem A na Hradčanskou. V PID vyhledejte tramvaj směrem na Spartu a Korunovační, vyhnete se schodům od řeky.',
      },
      {
        heading: 'Načasování chůze',
        body: 'Schody projděte pokud možno za světla. Před západem slunce se rozhodněte, zda zůstat u Metronomu, nebo pokračovat na západ k vyhlídce na mosty.',
      },
      {
        heading: 'Spojení s hradem',
        body: 'Pražský hrad i Letná jsou na stejném břehu. Ze západní části sadů pokračujte po lávce k Chotkovým sadům, Vltavu znovu přecházet nemusíte.',
      },
    ],
    faq: [
      {
        question: 'Kolik času si nechat ze Staroměstského náměstí?',
        answer: 'Ze Staroměstského náměstí přes Čechův most počítejte zhruba s 20 až 30 minutami, se zastávkami či pomalejším výstupem déle.',
      },
      {
        question: 'Jak spojit metro a tramvaj ze Starého Města?',
        answer: 'Jeďte metrem A na Hradčanskou, pak tramvají na Korunovační pro střed sadů nebo na Letenské náměstí k muzeím.',
      },
      {
        question: 'Dá se z Karlova mostu dojít na Letnou?',
        answer: 'Ano. Přejděte Karlův most, pokračujte Malou Stranou a stoupejte severovýchodně na plošinu – dejte tomu asi 30 minut.',
      },
      {
        question: 'Který most vede ke schodům?',
        answer: 'Z Pařížské přejděte Čechův most ke schodům pod Metronomem.',
      },
      {
        question: 'Kam nahoře za výhledem na více mostů?',
        answer: 'Jděte na západ k Hanavskému pavilonu. Před vyhlídkou je svah.',
      },
      {
        question: 'Mohu se vrátit bez sestupu po schodech?',
        answer: 'Ano. Vyhledejte spoj z Korunovační zpět do centra.',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: 'Prague City Tourism – Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/' },
      { label: 'Prague City Tourism – Karlův most', url: 'https://prague.eu/cs/objekt/mista/93/karluv-most' },
    ],
    checked: 'prosinec 2026',
  },

  accessibility: {
    h1: 'Letenské sady na vozíku nebo s kočárkem',
    metaTitle: 'Letná bez bariér – rovný vstup, sklony cest a toalety',
    metaDescription: 'Kudy po rovině od Korunovační, jak obejít podstavec Metronomu a kde čekat prudší svahy u muzeí a Hanavského pavilonu.',
    intro: 'Pro krátkou procházku s co nejmenším převýšením začněte na Korunovační, držte se asfaltových cest uprostřed parku a vraťte se stejnou trasou. Delší městská trasa kolem muzeí začíná jinde a zahrnuje stoupání.',
    sections: [
      {
        heading: 'Od Korunovační tam a zpět',
        body: 'Z ulice Milady Horákové pokračujte po rovné asfaltové cestě za budovou ministerstva vnitra. Na hlavní promenádě si vyberte lavičku jako místo srazu. Svahům u Metronomu se vyhnete cestou za podstavcem směrem k Letenské pláni. Před sestupem k řece se vraťte.'
      },
      {
        heading: 'Trasa kolem muzeí a stoupání z Kostelní',
        body: 'Prague City Tourism popisuje trasu dlouhou 2,9 km z Letenského náměstí přes Oveneckou k muzeím. Naproti technickému muzeu uvádí sklon asi 6 % na 20 m. Průzkum Přes bariéry tu u dlážděného přístupu uvádí 15 % na přibližně 30 m. Údaje se mohou týkat různých úseků. Pokud potřebujete mírný sklon, zvolte raději vstup od Korunovační.'
      },
      {
        heading: 'Podstavec a pavilon jsou dva různé výstupy',
        body: 'Promenáda vede pod Metronomem. Nahoru vedou schody nebo velmi strmá rampa. Dál na západ je cesta k Hanavskému pavilonu od Metronomu téměř dvakrát strmější než přístup z druhé strany se sklonem asi 6 %. Odbočku můžete vynechat. Do budovy vedou další schody.'
      },
      {
        heading: 'Povrchy cest a cesta tramvají',
        body: 'Ze zastávky Chotkovy sady přes Badeniho je převýšení zpočátku malé, ale popraskaný asfalt a příčný sklon mohou komplikovat jízdu. V PID ověřte nízkopodlažní spoj a přístup na obě nástupiště. Zpáteční směr vyhledejte zvlášť.'
      }
    ],
    faq: [
      {
        question: 'Kudy se vyhnu stoupání od muzeí?',
        answer: 'Zvolte Korunovační v ulici Milady Horákové. Za ministerstvem vede do středu parku rovná asfaltová cesta.'
      },
      {
        question: 'Musím absolvovat celou trasu 2,9 km?',
        answer: 'Ne. Vyberte si krátký úsek hlavní promenády a vraťte se po něm. Nechte si rezervu na cestu k tramvaji.'
      },
      {
        question: 'Dostanu se z promenády bez potíží až ke kyvadlu?',
        answer: 'Ne. Pokud jsou schody nebo prudká rampa překážkou, zůstaňte pod podstavcem a pokračujte za ním po horní části parku.'
      },
      {
        question: 'Musím kvůli vyhlídce na mosty do restaurace?',
        answer: 'Vyhlídka je před Hanavským pavilonem. I když vynecháte schody do restaurace, k vyhlídce vede svažitá cesta.'
      },
      {
        question: 'Kde je částečně přístupná toaleta?',
        answer: 'Městský průvodce uvádí Na Baště u bašty sv. Tomáše. V přístupové dlažbě jsou široké spáry. Před cestou si ověřte provozní dobu a zda vám rozměry kabiny vyhovují.'
      },
      {
        question: 'Je nábřeží vhodná zpáteční cesta s kočárkem nebo vozíkem?',
        answer: 'Vyhněte se prudkým pěšinám a schodům ke Štefánikovu mostu. Vraťte se horními cestami ke zvolené zastávce tramvaje.'
      }
    ],
    related: [
      'getting-here',
      'map',
      'viewpoints',
      'with-kids',
      'facilities',
      'walking-route'
    ],
    sources: [
      {
        label: 'PID – vyhledání spojení',
        url: 'https://pid.cz/'
      },
      {
        label: 'Prague City Tourism – bezbariérová trasa po Letné',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – přístupy a sklony cest',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Mapy Google – Letenské sady',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'prosinec 2026'
  },

  'opening-hours-fees': {
    h1: 'Otevírací doba a vstupné na Letně, rozdělené podle zařízení',
    metaTitle: 'Otevírací Doba a Vstupné na Letně (2026)',
    metaDescription: 'Veřejné cesty a vyhlídky jsou zdarma. Provoz zahrádky, muzeí a kolotoče ověřte zvlášť.',
    intro: 'Letná není jedno místo s jednou otevírací dobou a pochopit to před návštěvou je nejužitečnější. Park se nikdy nezavírá a nikdy nic nestojí; věci na něm a kolem něj mají každý svého provozovatele, časy a ceny.',
    sections: [
      {
        heading: 'Park a vyhlídky',
        body: 'Letenské sady a Letenská pláň jsou veřejná městská zeleň: otevřeno 24 hodin denně, každý den, celoročně, zdarma. Terasa, promenády ani otevřená pláň nemají bránu, zavírací dobu ani vstupné.',
      },
      {
        heading: 'Věci, které časy a ceny mají',
        list: [
          'Zahrádka u Letenského zámečku: za objednávku zaplatíte hotově. Provoz si ověřte u obsluhy.',
          'Letenský kolotoč – provoz v sezóně (2026: 1. 5. až 28. 9.) v pátek, sobotu, neděli a svátky; jedna jízda 120 Kč, lístky jen na místě',
          'Národní technické muzeum – za vstupné, obvykle zavřeno v pondělí; aktuální časy na ntm.cz',
          'Národní zemědělské muzeum – za vstupné, viz nzm.cz',
          'Expo 58 ART – ověřte termíny veřejných výstav',
        ],
      },
      {
        heading: 'Dočasné akce',
        body: 'Koncerty, festivaly a trhy na Letenské pláni jedou podle vlastních programů a mohou uzavřít části plošiny. Časy akcí určují pořadatelé, ne městský park, takže vždy zkontrolujte konkrétní výpis akce.',
      },
      {
        heading: 'Co to prakticky znamená',
        body: 'Na Letnu můžete kdykoli a zdarma, včetně svítání i po setmění. Pokud chcete pivní zahradu, kolotoč nebo muzea, návštěvu stavějte na jejich časy – a ověřte si je v den návštěvy, protože sezónní provozovatelé mění časy bez velkého předstihem.',
      },
    ],
    faq: [
      {
        question: 'Kdy se Letenské sady otevírají a zavírají?',
        answer: 'Nezavírají se. Park a vyhlídková terasa jsou otevřené 24 hodin denně, celoročně, zdarma.',
      },
      {
        question: 'Je Letná zdarma?',
        answer: 'Veřejná promenáda je zdarma. Na zahrádce platíte za objednávku. Ceny kolotoče, muzeí a akcí ověřte zvlášť.',
      },
      {
        question: 'Kdy je Letenský kolotoč v provozu?',
        answer: 'V sezóně 2026 od 1. 5. do 28. 9., v pátek, sobotu, neděli a svátky. Jedna jízda stojí 120 Kč a koupí se jen na místě.',
      },
      {
        question: 'Je na Letně v noci něco otevřeno?',
        answer: 'Ano, venkovní cesty zůstávají otevřené. Ověřte zpáteční spoj a nespoléhejte se na pozdní občerstvení.',
      },
      {
        question: 'Bere zahrádka karty?',
        answer: 'Provozovatel zahrádky uvádí platbu pouze v hotovosti.',
      },
      {
        question: 'Může akce ovlivnit přístup?',
        answer: 'Ano. U oplocených částí pláně sledujte vyznačené obchůzky.',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček – zahrádky', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'NTM – Letenský kolotoč (časy a jízdné)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM – otevírací doba', url: 'https://www.ntm.cz/' },
    ],
    checked: 'prosinec 2026',
  },

  facilities: {
    "h1": "Zařízení na Letné: toalety, voda, hřiště a popelnice",
    "metaTitle": "Zařízení na Letné: Toalety, Voda, Hřiště a Popelnice",
    "metaDescription": "Kde jsou u Letenských sad toalety, hřiště, občerstvení a popelnice, co je sezónní a co si s sebou vzít.",
    "intro": "Letná je městský park, ne řízená atrakce, takže zařízení jsou omezená a zčásti sezónní. Poctivé shrnutí: toalety a občerstvení jsou na dvou místech, hřiště je výborné a jinak moc nic – vodu si vezměte a odpad si odneste.",
    "sections": [
      {
        "heading": "Toalety",
        "body": "Veřejná toaleta v občerstvení Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová (kabina asi 157 cm široká, skládací a pevná madla). Pivní zahrada a restaurace v zámečku mají vlastní zákaznické zázemí. S toaletami jinde na plošině nepočítejte, zvlášť v zimě."
      },
      {
        "heading": "Pitná voda",
        "body": "Vodu si vezměte s sebou. Před cestou po hřebeni se na doplnění zeptejte v otevřeném občerstvení."
      },
      {
        "heading": "Hřiště",
        "body": "U křižovatky u bašty sv. Tomáše, podél rovné asfaltové silnice, je velké nápadité hřiště – vítaná zastávka pro rodiny na bezbariérové trase. Menší hřiště stojí vedle pivní zahrady kolem Letenského zámečku."
      },
      {
        "heading": "Občerstvení a popelnice",
        "list": [
          "Na Baště – občerstvení s venkovní terasou poblíž bašty sv. Tomáše",
          "Pivní zahrada a restaurace zámečku na východním konci parku",
          "Kiosky podél hlavní promenády, většinou sezónní",
          "Popelnice jsou v rušných bodech; v klidných časech si odpad vyneste"
        ]
      },
      {
        "heading": "Co si vzít",
        "body": "Vodu, vrstvu na vítr na hřebeni a malé sáček na odpad. V zimě svítilnu – osvětlení alejí je spíše střední a na bočních cestách je park opravdu tmavý."
      }
    ],
    "faq": [
      {
        "question": "Jsou na Letně toalety?",
        "answer": "Ano – veřejná toaleta v Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová a pivní zahrada a restaurace zámečku mají zákaznické zázemí."
      },
      {
        "question": "Je na Letně pitná voda?",
        "answer": "Zvlášť v létě si vezměte vlastní vodu. Na možnost doplnění se zeptejte u otevřeného stánku."
      },
      {
        "question": "Je na Letně hřiště?",
        "answer": "Ano. Velké hřiště je u bašty sv. Tomáše a menší vedle pivní zahrady kolem Letenského zámečku."
      },
      {
        "question": "Vejdu se na toaletu Na Baště s vozíkem?",
        "answer": "Kabina je široká asi 157 cm a má madla. Příjezd vede přes nerovnou dlažbu. Předem ověřte prostor k otočení a přístup."
      },
      {
        "question": "Koupím v zimě něco k jídlu?",
        "answer": "Sezónní stánky mohou mít zavřeno. Svačinu si kupte u Letenského náměstí před vstupem do parku."
      },
      {
        "question": "Kam s odpadem po pikniku?",
        "answer": "Použijte koš, ve kterém je ještě místo. Když je plný, odneste zbytky i obaly, aby se k nim nedostala zvířata."
      }
    ],
    "related": [
      "accessibility",
      "with-kids",
      "picnic",
      "map",
      "opening-hours-fees"
    ],
    "sources": [
      {
        "label": "Prague City Tourism – Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      }
    ],
    "checked": "prosinec 2026"
  },

  'with-kids': {
    h1: 'Letná s dětmi: hřiště, kočárky a tempo',
    metaTitle: 'Letná s Dětmi: Hřiště, Kočárky a Tipy',
    metaDescription: 'Návštěva Letenských sad s dětmi: dvě hřiště, trasa vhodná pro kočárek, kolotoč, toalety a jak rozvrhnout rodinné odpoledne.',
    intro: 'S dětmi si vyberte mezi kolotočem u muzeí a mírnější cestou do středu sadů od Korunovační. S kočárkem můžete vynechat výstup k Metronomu.',
    sections: [
      {
        heading: 'Procházka se dvěma hřišti na výběr',
        body: 'Ke kolotoči a hřišti u zámečku jděte přes Oveneckou a Kostelní. S kočárkem zvažte vstup od Korunovační a krátkou procházku ke hřišti u občerstvení Na Baště.',
        list: [
          'Před odpoledním spánkem si vyberte jen jedno hřiště.',
          'Na nerovné dlažbě a ve svazích počítejte s časovou rezervou.',
          'Toalety: v Na Baště (částečně bezbariérové) a v restauraci zámečku',
        ],
      },
      {
        heading: 'S kočárkem ano i ne',
        body: 'Z Korunovační vede rovná asfaltová cesta za ministerstvem vnitra. Vstup z Kostelní u muzeí má krátké prudké stoupání. Schody a rampu obejděte za podstavcem Metronomu.',
      },
      {
        heading: 'Kolotoč',
        body: 'Letenský kolotoč, dřevený kolotoč z roku 1892 v původním dvanáctistěném pavlonu, jezdí v sezóně (2026: 1. 5. až 28. 9.) v pátek, sobotu, neděli a svátky. Jízda stojí 120 Kč a kupuje se na místě. Stojí v Letenských sadech naproti Nárnímu technickému muzeu.',
      },
      {
        heading: 'Tempo a praktické věci',
        list: [
          'Na rodinný okruh se zastávkou dejte dvě hodiny',
          'Hřeben je větrný: i v létě vezměte vrstvy',
          'Spolehlivé pítko není; vezměte vodu',
          'U vyhlídkové zdi držte děti pod dohledem',
        ],
      },
    ],
    faq: [
      {
        question: 'Jsou Letenské sady dobré pro děti?',
        answer: 'Ano. U zámečku spojíte hřiště s kolotočem, od středních cest můžete zamířit ke hřišti u občerstvení Na Baště.',
      },
      {
        question: 'Můžu s kočárkem na letenskou vyhlídku?',
        answer: 'Z Korunovační se držte hlavních cest a před prudkým úsekem k pavilonu se vraťte. Na podstavec Metronomu nemusíte.',
      },
      {
        question: 'Kdy je Letenský kolotoč v provozu?',
        answer: 'V sezóně 2026 od 1. 5. do 28. 9., v pátek, sobotu, neděli a svátky; 120 Kč za jízdu, zaplacení na místě.',
      },
      {
        question: 'Které hřiště spojit s kolotočem?',
        answer: 'Zvolte hřiště u Letenského zámečku na východě.',
      },
      {
        question: 'Kde si naplánovat zastávku na toaletu?',
        answer: 'Ověřte provoz toalety Na Baště u bašty sv. Tomáše.',
      },
      {
        question: 'Mohou děti sledovat skateboardisty z cesty?',
        answer: 'S dětmi zůstaňte na kraji mimo rozjezd a dopad.',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM – Letenský kolotoč', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'prosinec 2026',
  },

  picnic: {
    "h1": "Piknik na Letně: kde se rozložit a co vědět",
    "metaTitle": "Piknik na Letně: Nejlepší Trávníky, Pravidla a Zásoby",
    "metaDescription": "Piknik na Letné, nákup jídla cestou do parku, stín a pravidla Prahy 7 pro grilování.",
    "intro": "Piknik na trávě je to, k čemu Letná je – přinejmenším pro Pražany. V teplý večer se trávníky plní dekami a nikomu to nevadí, dokud dodržíte základní pravidla.\n\nTahle stránka řeší, kde se posadit, co je vlastně dovolené a jak to udělat, aniž byste se stali tím, na koho si každy stěžuje.",
    "sections": [
      {
        "heading": "Kde se rozložit",
        "list": [
          "Trávníky kolem promenády ve středu parku – nejblíž vyhlídkové zdi",
          "Otevřená tráva Letenské pláně – víc prostoru, víc větru, ve všední dny míň lidí",
          "Terasovitá oblast kolem Letenského zámečku – blízko hřiště a pivní zahrady",
          "Vyhněte se sportovním plochám a skate areálu pod Metronomem"
        ]
      },
      {
        "heading": "Pravidla a etiketa",
        "body": "Letenské sady jsou městská zeleň, takže platí běžná pravidla parku: žádné grilování ani otevřený oheň, žádné sklo na trávnících, kde to tabule zakazují, psi na vodítku tam, kde se to vyžaduje, a žádné poškozování stromů a trávníků. Hudbu si držte u sebe – celý kopec vás slyší. Místní zvyk je odnést každý kus odpadu nebo ho dát do nejbližší popelnice."
      },
      {
        "heading": "Zásoby",
        "body": "Nakupte u Letenského náměstí a vydejte se Oveneckou k parku. Vodu vezměte i v případě, že plánujete zastávku u stánku."
      },
      {
        "heading": "Načasování",
        "body": "Místo si vyberte za světla, ať vidíte na terén. Před západem slunce si nechte čas na sbalení a návrat k hlavním cestám."
      }
    ],
    "faq": [
      {
        "question": "Dá se na Letně piknikovat?",
        "answer": "Ano – piknik na trávnících je jedním z hlavních využití parku. Jen žádné grilování ani otevřený oheň a odpad si odneste."
      },
      {
        "question": "Kde je nejlepší místo na piknik na Letné?",
        "answer": "Trávníky podél střední promenády kvůli výhledu, nebo otevřená tráva Letenské pláně, když chcete víc prostoru a míň lidí."
      },
      {
        "question": "Jsou u Letny obchody na piknikové zásoby?",
        "answer": "Nakupte u Letenského náměstí před cestou do parku. Nechte si dost vody i na cestu zpět."
      },
      {
        "question": "Smím použít jednorázový gril?",
        "answer": "Praha 7 v Letenských sadech grilování nepovoluje. Přineste si studené jídlo."
      },
      {
        "question": "Kam si sednout v horku?",
        "answer": "Hledejte stín na trávě u alejí. Na otevřené pláni je v poledne málo stínu."
      },
      {
        "question": "Potřebuji deku?",
        "answer": "Pokud chcete mít jistotu místa, vezměte ji. Společné stoly a lavičky už mohou být obsazené."
      }
    ],
    "related": [
      "facilities",
      "with-kids",
      "viewpoints",
      "seasons",
      "letenska-plan"
    ],
    "checked": "prosinec 2026",
    "sources": [
      {
        "label": "Praha 7 – Pořádání pikniků",
        "url": "https://www.praha7.cz/potrebuji-zaridit/poradani-akci/poradani-pikniku/"
      }
    ]
  },

  running: {
    h1: 'Běh na Letně: trasy, povrchy a stoupání',
    metaTitle: 'Běh na Letné – trasy, povrchy a svahy',
    metaDescription: 'Naplánujte běh po promenádě, najděte rovný vstup od Korunovační a zvažte stoupání u Hanavského pavilonu.',
    intro: 'Pro lehký běh začněte na Korunovační a držte se středních cest. Pro větší převýšení přidejte úsek u Hanavského pavilonu na západě. I po příjezdu tramvají na Letenské náměstí vás u muzeí čeká svah.',
    sections: [
      {
        heading: 'Kde se otočit',
        body: 'Začněte za ministerstvem vnitra u Korunovační. Běžte středem sadů k Metronomu, oběhněte podstavec zezadu a pro lehčí trasu se otočte před svahem u pavilonu.',
        list: [
          'Krátká trasa: po střední promenádě tam a zpět.',
          'Kopce: je-li cesta volná, pokračujte k Hanavskému pavilonu.',
          'Delší trasa: pokud se nekoná akce, přidejte pláň u Sparty.',
        ],
      },
      {
        heading: 'Povrchy a stoupání',
        body: 'Střídá se asfalt a mozaiková dlažba. Pozor na mokré kameny u Kostelní a prudší úsek západně od Metronomu k pavilonu.',
      },
      {
        heading: 'Sdílení prostoru',
        body: 'Hřeben je v soumraku plný chodců a rovnatý prostor pod Metronomem je skate spot se slepými místy. Na úzkých cestách předveďte, v skate zóně zpomalte a s davy na zdi večer počítejte.',
      },
      {
        heading: 'Praktické poznámky',
        list: [
          'Spolehlivá pitná voda není – vezměte lahev',
          'Hřeben je větrný: v zimě rozhoduje větrovka',
          'Osvětlení je střední, v noci volte osvětlené trasy',
          'Tramvaje na Letenském náměstí jsou snadným startem i cílem',
        ],
      },
    ],
    faq: [
      {
        question: 'Dá se na Letně běhat?',
        answer: 'Ano. Držte se hlavních cest a u vyhlídek i rušných křížení zpomalte.',
      },
      {
        question: 'Je Letná dobrá na běh?',
        answer: 'Na lehký, zajímavý běh ano – rovné cesty, zpevněný povrch a výhled – ne na strukturované tratě.',
      },
      {
        question: 'Kam si dám vodu nebo batoh při běhu na Letné?',
        answer: 'Není tu žádný úschovna. Jeďte na lehko, nebo využijte obchody a kavárny kolem Letenského náměstí před a po.',
      },
      {
        question: 'Kde začít bez stoupání?',
        answer: 'Využijte asfaltovou cestu od Korunovační za ministerstvem.',
      },
      {
        question: 'Kde přidat kopec?',
        answer: 'Cesta od Metronomu k pavilonu je u vyhlídky prudší.',
      },
      {
        question: 'Kde zpomalit?',
        answer: 'Zpomalte u křížení cest, skateboardistů a na rušných vyhlídkách.',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  cycling: {
    h1: 'Na kole na Letnu a kolem ní',
    metaTitle: 'Na Kole na Letnou: Nabřežní Trasy a Pravidla',
    metaDescription: 'Jak dojet na Letnu na kole: trasy podél řeky, jak strmé je stoupání, kde je cyklistika v parku omezená a jak ji zkombinovat s procházkou na vyhlídku.',
    intro: 'Cyklistika na Letnu je jeden z nejpříjemnějších přístupů: nábřežní cesty jsou rovné a souvislé a výstup od břehu na plošinu je krátký, ale poctivý. Uvnitř parku je cyklistika v praxi omezená – po promenádách kolo veďte.',
    sections: [
      {
        heading: 'Příjezd na kole',
        body: 'Cyklostezky podél Vltavy spojují Staré Město, Holešovice a Karlín s úpatím Letné. Odtud stoupáte zhruba čtyřicet metrů na plošinu. Sdílená kola jsou všude, ale pravidla provozovatele pro jízdu v parcích a na kopci si ověřte před vyjetím.',
      },
      {
        heading: 'Stoupání',
        body: 'Nábřežní trasa vede pod schody u Čechova mostu. Výjezd si vyberte v cyklomapě. Pěší přístup z Kostelní má krátký prudký úsek.',
      },
      {
        heading: 'Cyklistika v parku',
        body: 'Letenské sady jsou park s preferencí chodců: promenády jsou plné chodců, psů a dětí, takže jezděte jen tam, kde je cyklistika výslovně povolena, a jinak kolo veďte. Otevřená pláň Letenské pláně se používá neformálně, ale sdílí se s chodci a akční infrastrukturou.',
      },
      {
        heading: 'Spojení kola a chůze',
        body: 'Praktická kombinace pro většinu návštěvníků je projet nábřeží, zamknout kolo u Letenského náměstí nebo v Holešovicích a vyjít nahoru pěšky. Před odložením kola si ověřte pravidla parkování sdílených kol a zóny – v zakázaných místech se kola odebírají.',
      },
    ],
    faq: [
      {
        question: 'Dá se v Letenských sadech jezdit na kole?',
        answer: 'Park upřednostňuje chodce, takže po promenádách kolo veďte. Jezděte po nábřežních trasách a zamkněte kolo před výstupem.',
      },
      {
        question: 'Jak strmé je stoupání na Letnu na kole?',
        answer: 'Nábřeží leží hluboko pod promenádou. Od Čechova mostu vedou schody a cesta u muzeí v Kostelní je místy prudká.',
      },
      {
        question: 'Jsou u Letny sdílená kola?',
        answer: 'Ano, sdílená kola fungují po celé centrální Praze a po nábřežních trasách. Případné parkovací zóny u Letenského náměstí si před dokončením jízdy ověřte v mapě provozovatele.',
      },
      {
        question: 'Vyjedu přímo od Čechova mostu?',
        answer: 'Přímo před vámi jsou schody. Předem zvolte značenou cyklotrasu.',
      },
      {
        question: 'Kde při focení sesednout?',
        answer: 'Sesedněte před rušnou vyhlídkou a ponechte volný průchod.',
      },
      {
        question: 'Je u muzeí mírný nájezd?',
        answer: 'Ne. Pěší cesta u kolotoče je krátká a strmá.',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  skateboarding: {
    h1: 'Skateboarding na Letně: areál pod Metronomem',
    metaTitle: 'Skate na Letně: Areál pod Metronomem',
    metaDescription: 'Skate areál pod Metronomem na Letné: co to za místo je, kdo ho používá, jak se tam dostat a jak se dívat, aniž byste někomu stáli v cestě.',
    intro: 'Rovnatý prostor pod Metronomem je jeden z nejznámějších skate spotů ve střední Evropě a je jím už desítky let. Prague City Tourism ho popisuje téměř jako kultovní místo, kde začátečníci i profesionálé sdílejí stejnou plochu.\n\nPro návštěvníky je to podívaná; pro skejťáky fungující park.',
    sections: [
      {
        heading: 'Spot',
        body: 'Areál leží přímo pod plošinou Metronomu, na přístupu k podstavci bývalého Stalinova pomníka. Povrch je kombinace dlážděné plochy a účelových ramp a otevřená strana usnadňuje sledování. V létě se v prostoru pod ním také konají alternativní programy a malé akce.',
      },
      {
        heading: 'Kdo ho používá',
        list: [
          'Místní skejťáci všech úrovní, většinou pozdější odpoledne a večer',
          'Část prostoru sdílí jezdci na BMX a koloběžkách',
          'Diváci sedí na okolních krajnicích',
          'Filmuje se často – na fotku si vemte dlouhý objektiv',
        ],
      },
      {
        heading: 'Jak se tam dostat',
        body: 'Přijďte od Letenské pláně za podstavec nebo od zámečku po promenádě na západ. Zastavte se u kraje plochy pro skateboardisty. Na podstavec vedou schody nebo prudká rampa.',
      },
      {
        heading: 'Etiketa sledování',
        body: 'Držte se okrajů prostoru a mimo linky, kterými jezdci projíždějí. Nestůjte pod rampami a nesedejte na překážky. Fotit je v pořádku z perimetru, ale když se blíží jízda, ustupte. Spot je sdílený veřejný prostor a funguje proto, že návštěvníci nestojí v cestě.',
      },
    ],
    faq: [
      {
        question: 'Kde je letenský skate spot?',
        answer: 'Pod Metronomem nad Čechovým mostem, mezi zahradní restaurací na východě a Hanavským pavilonem na západě.',
      },
      {
        question: 'Můžou na Letně skejťat i začátečníci?',
        answer: 'Spot používají začátečníci i profesionálé, ale je rušný – pokud se učíte, přijďte na pracovní den brzy.',
      },
      {
        question: 'Můžou návštěvníci skejťáky sledovat?',
        answer: 'Ano, z perimetru. Držte se mimo rampy a jízdní linky, zvlášť když právě někdo jede.',
      },
      {
        question: 'Kudy z pláně ke skateboardistům?',
        answer: 'Jděte za podstavec Metronomu a přistupte k okraji plochy.',
      },
      {
        question: 'Vede průchozí cesta přes horní plošinu?',
        answer: 'Ne. Cesta za podstavcem obchází schody i rampu.',
      },
      {
        question: 'Odkud fotit most mimo dráhu jezdců?',
        answer: 'Z promenády proti Čechovu mostu mimo dráhu jezdců.',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night', 'getting-here'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'prosinec 2026',
  },

  photography: {
    h1: 'Fotografování na Letné: pozice, objektivy a světlo',
    metaTitle: 'Fotografie na Letné: Místa, Objektivy a Nejlepší Světlo',
    metaDescription: 'Vyfoťte mosty od Hanavského pavilonu a Čechův most od Metronomu. Jak zvolit ohnisko a pracovat se světlem na Letné.',
    intro: 'Letná je spíš široké panorama než vertikála: fotíte napříč řekou do města. To znamená, že užitečné vybavení je standardní zoom a krátký teleobjektiv a užitečná dovednost je vybrat pro dané světlo správnou část hřebene.',
    sections: [
      {
        heading: 'Pozice',
        list: [
          'Východ: zarámujte střechy mezi stromy u Letenského zámečku.',
          'Západ: z veřejné cesty před Hanavským pavilonem zachytíte několik mostů najednou.',
          'U Metronomu srovnejte střed záběru s osou Čechova mostu. Nechte prostor bruslařům.',
          'U zahrádky zkuste do popředí zahrnout lavičku. Nezataraste cestu.',
          'Letenská pláň: otevřená obloha u stadionu, dál od vyhlídek na mosty.',
        ],
      },
      {
        heading: 'Objektivy a nastavení',
        body: 'Nejprve do širokého záběru zahrňte oblouk řeky. U pavilonu delším ohniskem vynechte blízké větve. Na telefonu před digitálním přiblížením porovnejte základní fotoaparát a teleobjektiv.',
      },
      {
        heading: 'Směr světla',
        body: 'S řekou se stáčí i cesta. Předem si zjistěte směr západu slunce pro daný den. Pokud mosty splývají v protisvětle, popojděte nebo počkejte, až vyniknou světla mostů.',
      },
      {
        heading: 'Drony a etiketa',
        body: 'Nechte volné cesty i podesty. Před leteckým fotografováním ověřte místo a datum v oficiální aplikaci DroneMap a zjistěte, jaká povolení potřebujete.',
      },
    ],
    faq: [
      {
        question: 'Kde se na Letné nejlépe fotí?',
        answer: 'Řadu mostů vyfotíte před Hanavským pavilonem. Přímo na Čechův most se dívejte od Metronomu.',
      },
      {
        question: 'Dá se na Letné létat s dronem?',
        answer: 'Vstup do parku nezakládá právo létat. Ověřte aktuální zóny a podmínky v DroneMap. Pokud si oprávnění neověříte, fotografujte ze země.',
      },
      {
        question: 'Jaký objektiv je na Letnou nejlepší?',
        answer: 'Na zákrut řeky stačí běžný zoom. U pavilonu zkuste kratší teleobjektiv pro těsnější záběr mostů.',
      },
      {
        question: 'Vyfotím most i bez výstupu na podstavec?',
        answer: 'Ano. Zkuste cestu pod Metronomem proti Čechovu mostu a nechte volný prostor pro skateboardisty.',
      },
      {
        question: 'Jak zachytit oblouk řeky mobilem?',
        answer: 'U pavilonu začněte hlavním fotoaparátem. Popojděte, aby větve nekryly mosty, a pak záběr zužte.',
      },
      {
        question: 'Kde začít s večerním focením?',
        answer: 'Máte-li málo času, začněte u pavilonu kvůli mostům. S rezervou foťte nejdřív střechy u zahrádky a jděte na západ.',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion', 'walking-route'],
    sources: [
      { label: 'Čas a směr západu slunce v Praze', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Řízení letového provozu – DroneMap', url: 'https://aim.rlp.cz/index.php?lang=en&p=uas-drones' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  'at-night': {
    h1: 'Letná v noci: osvětlené cesty, východy a cesta domů',
    metaTitle: 'Letná v Noci: Osvětlené Trasy, Bezpečnost a Doprava',
    metaDescription: 'Návštěva Letenských sad po setmění: které cesty jsou osvětlené, jak vypadají Metronom a panorama v noci, jak se dostat zpět k tramvaji a rozumné opatření.',
    intro: 'Letná je jednou z mála pražských vyhlídek, které se dají po setmění vážně použít – zdarma, otevřené a plné místních. Protihodnotou je, že osvětlení alejí je spíš střední než silné a park se po opuštění hlavní promenády rychle zatmívá.',
    sections: [
      {
        heading: 'Jak to vypadá',
        body: 'Za soumraku zkuste pohled od Metronomu v ose Čechova mostu. Most je výrazným motivem, i když se kyvadlo nehýbe nebo nesvítí.',
      },
      {
        heading: 'Které cesty jsou osvětlené',
        list: [
          'Od zámečku se vraťte po dlážděném svahu do Kostelní a Oveneckou na Letenské náměstí.',
          'Cesta po hřebeni ke Metronomu – střední osvětlení, míň lidí',
          'Boční cesty a nezpevněné zkratky – temné; v noci se jim vyhněte',
          'Letenská pláň – otevřená a exponovaná, téměř bez osvětlení',
        ],
      },
      {
        heading: 'Cesta domů',
        body: 'Od západní vyhlídky vyhledejte v PID Chotkovy sady, od střední promenády Korunovační. Před odchodem ověřte spoj i nástupiště.',
      },
      {
        heading: 'Rozumná opatření',
        body: 'Terasa a promenáda se po setmění používají a ve společnosti působí bezpečně, ale stále je to noční městský park: držte se osvětlených cest, na zdi schovejte telefony a foťáky a pozdě v noci se vyhněte prázdným úsekům Letenské pláně. V zimě si vemte svítilnu.',
      },
    ],
    faq: [
      {
        question: 'Je Letná v noci otevřená?',
        answer: 'Ano – park je otevřený 24 hodin a vyhlídka je populární noční destinací.',
      },
      {
        question: 'Je Letná v noci bezpečná?',
        answer: 'Hlavní promenáda a terasa se po setmění používají a běžně jsou v pořádku. Držte se osvětlených cest, vyhněte se bočním cestám a otevřené pláni a dávejte běžný městský pozor.',
      },
      {
        question: 'Jak se dostanu z Letny v noci zpět?',
        answer: 'V PID zadejte čas a směr návratu. Od zahrádky vyhledejte Letenské náměstí, od pavilonu Chotkovy sady.',
      },
      {
        question: 'Která zastávka je u západního východu?',
        answer: 'Z Badeniho ověřte odjezdy ze zastávky Chotkovy sady.',
      },
      {
        question: 'Musím kvůli večerním fotkám nahoru na podstavec?',
        answer: 'Ne. Zkuste osu mostu z cesty pod Metronomem.',
      },
      {
        question: 'Bude ještě otevřená zahrádka?',
        answer: 'Před pozdní návštěvou si zvlášť ověřte provoz výčepu.',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'letensky-chateau': {
    h1: 'Letenský zámeček: vila s pivní zahradou',
    metaTitle: 'Letenský Zámeček: Vila, Pivní Zahrada a Návštěva',
    metaDescription: 'Letenský zámeček na Letné: novorenesanční vila s dvoupatrovou věží, restaurace a velká pivní zahrada kolem ní, hřiště a jak se dostat.',
    intro: 'Letenský zámeček je stavba, kterou většina návštěvníků vyfotí, aniž zná její jméno: novorenesanční vila s dvoupatrovou věží, stojící na východním konci Letenských sad, s velkou pivní zahradou a hřištěm kolem sebe.\n\nJe to také sociální srdce parku – místo, kam místní skutečně chodí, ne jen se dívají.',
    sections: [
      {
        heading: 'Stavba',
        body: 'Zámeček je novorenesanční vila s dvoupatrovou věží a okolí je nejživější zónou parku: částečně bezbariérová restaurace v přízemí, velká pivní zahrada a dětské hřiště na rovném zpevněném terénu. Vyšší patra jsou dostupná jen po schodech.',
      },
      {
        heading: 'Co tu dnes je',
        list: [
          'Restaurace v přízemí – částečně bezbariérová, s přístupnou zahradou',
          'Venkovní zahrádka: vezměte si hotovost a ověřte si provoz zvlášť.',
          'Dětské hřiště vedle terasy',
          'Budova je také oblíbeným místem pro svatby a soukromé akce',
        ],
      },
      {
        heading: 'Návštěva',
        body: 'Z Letenského náměstí jděte Oveneckou k muzeím. Přejděte Kostelní a vystoupejte kolem kolotoče k zámečku na adrese Letenské sady 341. Mírnější přístup vede od Korunovační středem sadů.',
      },
      {
        heading: 'Proč na parku záleží',
        body: 'Bez zámečku by Letná byla vyhlídka s trávou. S ním má park fungující sociální život: večerní drink s panoramatem, hřiště pro okolí a kotvu pro východní konec promenády. Je to také referenční bod bezbariérové trasy Prague City Tourism.',
      },
    ],
    faq: [
      {
        question: 'Co je Letenský zámeček?',
        answer: 'Novorenesanční vila s dvoupatrovou věží na východním konci Letenských sad (Letenské sady 341), s restaurací, velkou pivní zahradou a hřištěm kolem.',
      },
      {
        question: 'Dá se jít do Letenského zámečku?',
        answer: 'Restaurace v přízemí je otevřená návštěvníkům; horní patra jsou jen po schodech a slouží soukromým akcím. Aktuální přístup si ověřte u provozovatele.',
      },
      {
        question: 'Je pivní zahrada na Letně u zámečku?',
        answer: 'Velká panoramatická pivní zahrada na Letně je právě ta kolem Letenského zámečku na východním konci parku.',
      },
      {
        question: 'Kudy od tramvaje k zámečku?',
        answer: 'Z Letenského náměstí jděte Oveneckou do Kostelní ke kolotoči.',
      },
      {
        question: 'Kde je hřiště?',
        answer: 'Vedle zahrádky ve východní části parku.',
      },
      {
        question: 'Kudy k Metronomu?',
        answer: 'Po promenádě na západ s řekou po levé ruce.',
      },
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček – zahrádky', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček – stránky provozovatele', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism – Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: 'prosinec 2026',
  },

  'letna-carousel': {
    h1: 'Letenský kolotoč: nejstarší zachovaný kolotoč v Evropě',
    metaTitle: 'Letenský Kolotoč: Dřevěný Kolotoč z roku 1892',
    metaDescription: 'Letenský kolotoč v Letenských sadech: dřevený kolotoč z roku 1892 v původním dvanáctistěném pavlonu, provozuje ho Národní technické muzeum – sezóna 2026, dny a cena jízdy.',
    intro: 'Málokdo si všimne dřevěného pavilonu s dvanáctistěnnou půdou vedle cesty vzhůru z Kostelní ulice. Je to nejstarší zachovaný kolotoč v Evropě: dřevený stroj postavený tesařským mistrem Matějem Bílkem z Vinohrad na konci 19. století, na Letně od roku 1894 a stále v sezóně v provozu.',
    sections: [
      {
        heading: 'Kolotoč',
        body: 'Kolotoč pochází z roku 1892 a nejprve stál v Královských Vinohradech, o dva roky později se přesunul na Letnou, kde zůstal dodnes. Jde o kolotoč s podlahovými koni a vozíky, uloženými v původním novorenesančním dřevěném pavilonu s dvanáctistěnnou půdou a pyramidální střechou. Prague City Tourism ho označuje za docela nejstarší zachovaný kolotoč v Evropě.',
      },
      {
        heading: 'Sezóna a jízdné',
        list: [
          'Sezóna 2026: 1. 5. až 28. 9.',
          'Provoz v pátek, sobotu, neděli a svátky',
          'Jedna jízda: 120 Kč, všechny věkové kategorie',
          'Lístky je možné zakoupit pouze na místě',
        ],
      },
      {
        heading: 'Kdo ho provozuje',
        body: 'Kolotoč provozuje Národní technické muzeum, jehož hlavní budova stojí přímo naproti na Kostelní ulici. Proto je jízda tady nejdětsštějším úvodem do muzejní čtvrti na Letné.',
      },
      {
        heading: 'Kde ho najdete',
        body: 'Z Letenského náměstí jděte Oveneckou k muzeím. Kolotoč stojí u krátké strmé dlážděné cesty do parku přes Kostelní naproti Národnímu technickému muzeu.',
      },
    ],
    faq: [
      {
        question: 'Kdy je Letenský kolotoč v provozu?',
        answer: 'V sezóně 2026 od 1. 5. do 28. 9., v pátek, sobotu, neděli a svátky.',
      },
      {
        question: 'Kolik stojí jízda na Letenském kolotoči?',
        answer: '120 Kč za jednu jízdu, pro všechny věkové kategorie. Lístky se prodávají pouze na místě.',
      },
      {
        question: 'Jak starý je Letenský kolotoč?',
        answer: 'Dřevěný kolotoč pochází z roku 1892 a na Letně je od roku 1894; považuje se za nejstarší zachovaný kolotoč v Evropě.',
      },
      {
        question: 'Které muzeum je proti cestě ke kolotoči?',
        answer: 'Národní technické muzeum v Kostelní.',
      },
      {
        question: 'Je od muzea stoupání?',
        answer: 'Ano. U kolotoče je krátký prudký dlážděný úsek.',
      },
      {
        question: 'Kam s dětmi, když se nejezdí?',
        answer: 'Pokračujte ke hřišti u Letenského zámečku.',
      },
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM – Letenský kolotoč (sezóna, dny, cena)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism – The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: 'prosinec 2026',
  },

  'expo-58': {
    "h1": "Expo 58 ART v bývalé Bruselské restauraci",
    "metaTitle": "Expo 58 ART Praha – stavba, výstavy a přístup",
    "metaDescription": "Kde v Letenských sadech najít bývalou restauraci z Expo 58, odkud si prohlédnout prosklené průčelí a kdy je přístupná galerie.",
    "intro": "V prosklené budově nad Vltavou kdysi obědvali návštěvníci bruselské světové výstavy. Dnes tu na východě Letné najdete Expo 58 ART.",
    "sections": [
      {
        "heading": "Restaurace na světové výstavě",
        "body": "Československý areál pro Brusel v roce 1958 navrhli František Cubr, Josef Hrubý a Zdeněk Pokorný. Na Letné stojí jeho restaurační část."
      },
      {
        "heading": "Z Bruselu na Letnou",
        "body": "Po výstavě byla restaurace rozebrána a znovu sestavena nad řekou. Z veřejné cesty sledujte, jak prosklená stěna kopíruje svah."
      },
      {
        "heading": "K čemu dnes slouží",
        "body": "Expo 58 ART pořádá výstavy a předaukční přehlídky. U vybraného díla si ověřte termín a poslední den veřejné prohlídky."
      },
      {
        "heading": "Návštěva",
        "body": "Od kolotoče a Letenského zámečku pokračujte horními cestami na východ. Cílem jsou Letenské sady 1500/80."
      }
    ],
    "faq": [
      {
        "question": "Přestěhoval se sem celý pavilon?",
        "answer": "Na Letné byla znovu sestavena jen restaurace z československého areálu."
      },
      {
        "question": "Dá se tu poobědvat?",
        "answer": "Název Bruselská restaurace připomíná původní využití. Na oběd si ověřte provoz nedalekého Letenského zámečku."
      },
      {
        "question": "Mohu dovnitř mezi výstavami?",
        "answer": "Pokud galerie na daný den neuvádí veřejnou prohlídku, počítejte jen s exteriérem."
      },
      {
        "question": "Odkud vyfotit prosklení?",
        "answer": "Z veřejné cesty zaberte oblouk ze strany a nechte volný vstup do galerie."
      },
      {
        "question": "Jakou adresu zadat?",
        "answer": "Letenské sady 1500/80, Praha 7. Pokud jste už nahoře, držte se cest v parku."
      },
      {
        "question": "Co přidat ke krátké zastávce venku?",
        "answer": "Vraťte se ke kolotoči a dál k muzeím v Kostelní. Předem ověřte jejich otevírací dobu."
      }
    ],
    "related": [
      "history",
      "national-technical-museum",
      "letna-carousel",
      "walking-route",
      "getting-here"
    ],
    "sources": [
      {
        "label": "Prague City Tourism – Expo 58 ART",
        "url": "https://prague.eu/en/objevujte/expo-58-art/"
      },
      {
        "label": "Expo 58 ART",
        "url": "https://expo58art.cz/kontakt"
      }
    ],
    "checked": "prosinec 2026"
  },

  'national-technical-museum': {
    h1: 'Národní technické muzeum a Letná: půldenní kombinace',
    metaTitle: 'Národní Technické Muzeum a Letná: Půldenní Průvodce',
    metaDescription: 'Spojení Národního technického muzea (Kostelní 42, Praha 7) s Letnou: co zhlédnout, otevírací dny, kolotoč vedle a reálný půldenní plán.',
    intro: 'Národní technické muzeum stojí přímo před Letnou na Kostelní ulici – největší technické muzeum v České republice se 26 stálými expozicemi ve třech budovách. Park a muzeum jsou přirozeným párem na půl dne: odpolední hodiny v interiéru, večerní světlo na hřebeni.',
    sections: [
      {
        heading: 'Na čem stojí',
        list: [
          'Expozice Doprava – nejslavnější stálá expozice muzea, od aut a motorek po železnici a letectví',
          'Galerie fotografie, knihtisku a astronomie – silné na historii obrazu',
          'Jednotémata rozptýlená po komplexu; všechno nejde zvládnout při jedné návštěvě',
          'Letenský kolotoč naproti budově – jízda 120 Kč v sezóně',
        ],
      },
      {
        heading: 'Otevírání a vstupné',
        body: 'Hlavní budova je zavřená v pondělí, ostatní dny obvykle dennimi hodinami (naposledy do 18:00). Vstupenky se prodávají na jedno vstupní a po opuštění budovy neplatí. Aktuální časy, ceny a případné dočasné výluky si před cestou ověřte na stránkách muzea.',
      },
      {
        heading: 'Chůze mezi muzeem a parkem',
        body: 'Přejděte Kostelní ke kolotoči. Krátký dlážděný svah vede k Letenskému zámečku. Potřebujete-li mírnější cestu, zvažte vstup za ministerstvem vnitra od Korunovační.',
      },
      {
        heading: 'Reálný půl dne',
        list: [
          'Příjezd metrem A na Hradčanskou nebo tramvají na Letenské náměstí',
          'Nejprve muzeum, v brzkém odpoledni (dejte 2 hodiny)',
          'Kolem kolotoče vystoupejte k zahradní restauraci.',
          'Po promenádě pokračujte na západ k Metronomu.',
          'Pokud zbývá čas a světlo, pokračujte k vyhlídce u Hanavského pavilonu.',
        ],
      },
    ],
    faq: [
      {
        question: 'Je Národní technické muzeum blízko Letné?',
        answer: 'Ano. Vstup do parku u kolotoče je přes Kostelní. Krátká dlážděná cesta je strmá.',
      },
      {
        question: 'Je Národní technické muzeum v pondělí zavřené?',
        answer: 'Hlavní budova je v pondělí zavřená. Aktuální otevírací dobu a ceny vstupenek najdete na ntm.cz.',
      },
      {
        question: 'Dá se muzeum a Letná zažít za jeden den?',
        answer: 'Pohodlně. Dvě hodiny v muzeu plus chůze po hřebeni a západ slunce dávají přirozený půl dne.',
      },
      {
        question: 'Kterou zastávku zvolit k muzeu?',
        answer: 'Z Letenského náměstí jděte Oveneckou do Kostelní.',
      },
      {
        question: 'Je výstup do sadů mírný?',
        answer: 'U kolotoče počítejte s prudším dlážděným úsekem.',
      },
      {
        question: 'Kterou vyhlídku zvolit po muzeu při nedostatku času?',
        answer: 'Začněte u zámečku s výhledem na řeku. Pavilon je dál na západ za Metronomem.',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM – oficiální stránky', url: 'https://www.ntm.cz/' },
      { label: 'Prague City Tourism – National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: 'prosinec 2026',
  },

  'national-agricultural-museum': {
    "h1": "Národní zemědělské muzeum vedle Letné",
    "metaTitle": "Národní Zemědělské Muzeum (Letná): Průvodce",
    "metaDescription": "Národní zemědělské muzeum na Kostelní ulici, vedle Národního technického muzea a Letné: funkcionalistická budova, střešní terasa a jak navštívit.",
    "intro": "Národní zemědělské muzeum v Kostelní 44 nabízí zemědělské stroje, expozice o potravinách a při otevřené střeše vyhlídku na Prahu.",
    "sections": [
      {
        "heading": "Budova a sbírka",
        "body": "Muzeum zaujímá funkcionalistickou budovu z druhé poloviny 30. let od architekta Milana Babušky – stejného jako jeho technické dvojče naproti. Expozice pokrývají zemědělství, lesnictví, potravinářství a venkovský život v českých zemích, se solidní sbírkou strojů a pro zájemce o venkov opravdu užitečnou sítí poboček."
      },
      {
        "heading": "Střešní terasa",
        "body": "Na částečně zatravněnou střechu vede výtah. Zvlášť za špatného počasí se na recepci zeptejte, zda je terasa otevřená."
      },
      {
        "heading": "Přístup",
        "body": "K hlavnímu vchodu vede přístupové schodiště s čtyřdílnou rampou a ze zadní strany budovy je druhé upravené vstupové místo se svislou plošinou. Dva výtahy spojují sklep se střešní terasou a k dispozici jsou upravené toalety – jde o jednu z bezbariérovějších muzejních budův v Praze."
      },
      {
        "heading": "Spojení s Letnou",
        "body": "Z Letenského náměstí jděte Oveneckou do Kostelní. Cesta do parku proti muzeím prudce stoupá. Pro mírnější přístup do parku zvolte Korunovační."
      }
    ],
    "faq": [
      {
        "question": "Co je v Národním zemědělském muzeu?",
        "answer": "Expozice o zemědělství, lesnictví, potravinářství a venkovském životě v českých zemích, ve funkcionalistické budově Milana Babušky z 30. let na Kostelní ulici, vedle Národního technického muzea."
      },
      {
        "question": "Má zemědělské muzeum vyhlídku?",
        "answer": "Ze střechy je výhled na Prahu. Než vyjedete výtahem, ověřte na recepci, zda je otevřeno."
      },
      {
        "question": "Je Národní zemědělské muzeum bezbariérové?",
        "answer": "Do velké míry ano: ramponatý přístup, druhé upravené vstupní místo s plošinou, výtahy na střešní terasu a upravené toalety."
      },
      {
        "question": "Jak rozeznám obě muzea?",
        "answer": "Zemědělské sídlí v Kostelní 44. Sousední technické muzeum v čísle 42 má vlastní vstupenky."
      },
      {
        "question": "Mohu přijít v pondělí?",
        "answer": "Běžně je otevřeno od úterý do neděle od 9 do 17 hodin. Sváteční výjimky ověřte u pražské pobočky."
      },
      {
        "question": "Co vybrat při krátké návštěvě s dětmi?",
        "answer": "Zaměřte se na zemědělské stroje. Před zavírací dobou nechte rezervu na cestu výtahem dolů."
      }
    ],
    "related": [
      "national-technical-museum",
      "accessibility",
      "half-day-itinerary",
      "expo-58",
      "map"
    ],
    "sources": [
      {
        "label": "Prague City Tourism – National Museum of Agriculture",
        "url": "https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/"
      },
      {
        "label": "Prague City Tourism – Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "NZM Praha",
        "url": "https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague"
      }
    ],
    "checked": "prosinec 2026"
  },

  'to-stromovka': {
    "h1": "Pěšky z Letny do Stromovky",
    "metaTitle": "Z Letny do Stromovky: Pěší Trasa a Co Zhlédnout",
    "metaDescription": "Pěšky z Kostelní přes Oveneckou do horní části Stromovky nebo od Výstaviště k rybníkům a planetáriu.",
    "intro": "Nejprve vyberte cíl. Od letenských muzeí dojdete do horní části parku, od Výstaviště je blíž k planetáriu a dolním cestám.",
    "sections": [
      {
        "heading": "Trasa",
        "body": "Z Kostelní jděte Oveneckou na sever. Na Letenském náměstí přejděte koleje po přechodu a pokračujte Oveneckou do parku poblíž Místodržitelského letohrádku. K rybníkům sejděte po značených cestách."
      },
      {
        "heading": "Čím se Stromovka liší",
        "body": "Stromovka je údolní park – rovný, lesnatý, ohraničený řekou a železnicí – zatímco Letná je hřeben s výhledem. Stromovka je lepší na dlouhou stínovou procházku, planetárium a akvárium; Letná na panorama a západ slunce. Jsou to doplňky, ne náhrady."
      },
      {
        "heading": "Praktické poznámky",
        "body": "Pro dolní přístup vyhledejte v PID tramvaj na Výstaviště. K planetáriu jděte parkem mimo oplocené plochy akcí."
      }
    ],
    "faq": [
      {
        "question": "Kolik času si nechat?",
        "answer": "Od muzeí k hornímu okraji parku si volným tempem vyhraďte asi půl hodiny. Připočtěte sestup k rybníkům."
      },
      {
        "question": "Musím přes železnici?",
        "answer": "Oveneckou přijdete z jihu bez přecházení železnice."
      },
      {
        "question": "Kudy s kočárkem k rybníkům?",
        "answer": "Od Výstaviště se vyhnete dlouhému klesání od horního okraje. Sledujte místní objížďky."
      },
      {
        "question": "Potřebuji vstupenku na výstaviště?",
        "answer": "Veřejné cesty v parku jsou zdarma. U uzavřených bran se držte směrovek do Stromovky."
      },
      {
        "question": "Kde skončit při západu slunce?",
        "answer": "Pro výhled na řeku zakončete cestu na Letné. Od rybníků počítejte s časem na výstup."
      },
      {
        "question": "Lze přidat akvárium?",
        "answer": "Mořský svět je v areálu Výstaviště. Než odejdete z parku, ověřte poslední vstup a vstupné."
      }
    ],
    "related": [
      "walking-route",
      "cycling",
      "running",
      "prague-parks-comparison",
      "map"
    ],
    "checked": "prosinec 2026",
    "sources": [
      {
        "label": "Prague City Tourism – Stromovka",
        "url": "https://prague.eu/en/objevujte/royal-game-reserve-stromovka/"
      },
      {
        "label": "PID",
        "url": "https://pid.cz/en/"
      }
    ]
  },

  'to-prague-castle': {
    h1: 'Pěšky z Letny na Pražský hrad',
    metaTitle: 'Z Letny na Pražský Hrad: Pěší Trasa a Čas',
    metaDescription: 'Z Letné přes lávku do Chotkových sadů a dál k Pražskému hradu. Ověřte si přístup do zahrad i možnost dojet tramvají.',
    intro: 'Pražský hrad a Letná leží na stejném břehu Vltavy. Ze západní části Letenských sadů můžete pokračovat po výšině. Nemusíte sestupovat k řece ani přecházet Karlův most.',
    sections: [
      {
        heading: 'Pěší trasa',
        body: 'Od zahradní restaurace jděte na západ kolem Metronomu. Pokračujte k Badeniho ulici a přejděte po lávce do Chotkových sadů. Zamiřte ke Královskému letohrádku a ověřte, které vstupy do hradu jsou otevřené.',
        list: [
          'První orientační bod: Chotkovy sady',
          'Další bod: Královský letohrádek',
          'Vstup do zahrad závisí na sezoně a otevírací době.',
          'Při zavřených zahradách ověřte přístup od zastávky Pražský hrad.',
        ],
      },
      {
        heading: 'Varianty trasy',
        list: [
          'Za snímkem mostů odbočte před lávkou k Hanavskému pavilonu. Počítejte se svahem.',
          'Pro kratší cestu začněte na západě Letné u Badeniho ulice.',
          'Karlův most si můžete přidat až po návštěvě hradu cestou přes Malou Stranu.',
        ],
      },
      {
        heading: 'Odpočívadla a tempo',
        body: 'Než se zdržíte na vyhlídkách, ověřte si poslední vstup do vybraného objektu. Areál hradu a jednotlivé budovy mají různé otevírací doby.',
      },
      {
        heading: 'Dopravní alternativa',
        body: 'V PID vyhledejte spoj do zastávky Pražský hrad. Odtud se řiďte značením k druhému nádvoří.',
      },
    ],
    faq: [
      {
        question: 'Jak odhadnout čas cesty na hrad?',
        answer: 'Zadejte skutečný výchozí bod, Chotkovy sady a otevřený vstup. Od zahradní restaurace navíc projdete park, od Badeniho už jste u lávky.',
      },
      {
        question: 'Dá se z Letny dojít na Pražský hrad?',
        answer: 'Ano. Přes lávku do Chotkových sadů zůstanete na stejném břehu Vltavy.',
      },
      {
        question: 'Je chůze z Letny na hrad náročná?',
        answer: 'Horní trasa se vyhne sestupu k řece. U Badeniho je nerovný povrch a odbočka k pavilonu je strmější.',
      },
      {
        question: 'Kterou lávku hledat?',
        answer: 'Hledejte lávku přes silnici mezi Letenskými a Chotkovými sady.',
      },
      {
        question: 'Co když je Královská zahrada zavřená?',
        answer: 'Ověřte přístup od zastávky Pražský hrad směrem k druhému nádvoří.',
      },
      {
        question: 'Má smysl odbočit k pavilonu?',
        answer: 'Kvůli mostům ano. Máte-li pevný čas vstupu na hrad, svažitou odbočku vynechte.',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here', 'map'],
    sources: [
      { label: 'Prague City Tourism – Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'Pražský hrad – vstupy', url: 'https://www.hrad.cz/en/prague-castle-for-visitors/how-to-get-to-castle' },
      { label: 'Pražský hrad – oficiální stránky', url: 'https://www.hrad.cz/en' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'from-prague-airport': {
    h1: 'Z letiště Praha do Letenských sad',
    metaTitle: 'Letiště Praha na Letnou: Dopravní Průvodce',
    metaDescription: 'Jak se dostat z Letiště Václava Havla Praha do Letenských sad: trolejbus a metro, doba přepravy, poznámky k batožině a poslední úsek pěšky.',
    intro: 'Cestu si rozdělte na trolejbus, metro a tramvaj k vybrané části Letné. Připočtěte čas na zavazadla a závěrečnou pěší cestu.',
    sections: [
      {
        heading: 'Městskou hromadnou dopravou',
        body: 'Jeďte trolejbusem 59 na Nádraží Veleslavín a metrem A na Hradčanskou. Hledejte tramvaj směrem na Spartu. Před nástupem ověřte zastávku Korunovační nebo Letenské náměstí.',
        list: [
          'V PID zadejte příletový terminál a cílovou zastávku tramvaje.',
          'Přestupy: Nádraží Veleslavín a Hradčanská',
          'K muzeím vystupte na Letenském náměstí a jděte Oveneckou.',
        ],
      },
      {
        heading: 'S batožinou',
        body: 'S kufrem na kolečkách se cestou od Korunovační vyhnete prudké dlažbě u kolotoče. Ověřte výtahy v metru a přístup na nástupiště ve vašem směru.',
      },
      {
        heading: 'Taxíkem a ridesharem',
        body: 'Taxík nebo rideshare z letiště trvá 30–45 minut podle provozu a vysadí vás na horní plošině. Cenový mechanismus si před vyjetím potvrďte a v době špiček počítejte s pomalými příjezdy k Letné.',
      },
      {
        heading: 'V den cesty',
        body: 'Spojení z letiště se občas mění kvůli opravám. Aktuální trasu si v den cesty ověřte v plánovači PID nebo na dopravní stránce letiště a jízdenku kupte před nástupem.',
      },
    ],
    faq: [
      {
        question: 'Jak se dostanu z letiště Praha na Letnou?',
        answer: 'Trolejbusem 59 na Nádraží Veleslavín, metrem A na Hradčanskou a dál tramvají k vybranému vstupu.',
      },
      {
        question: 'Jak dlouho trvá cesta z letiště na Letnou?',
        answer: 'V PID zadejte čas příletu. Připočtěte výdej zavazadel a chůzi od poslední zastávky na vyhlídku.',
      },
      {
        question: 'Můžu na Letnou vzít batožinu z letiště?',
        answer: 'S kufrem zvolte asfaltovou cestu od Korunovační za ministerstvem vnitra. Vyhněte se schodům od řeky.',
      },
      {
        question: 'Jaký cíl zadat pro cestu k zahrádce?',
        answer: 'Zadejte Letenské náměstí a pokračujte Oveneckou k muzeím a ke kolotoči.',
      },
      {
        question: 'Jede metro A od terminálu?',
        answer: 'Ne. Na metro A přestoupíte z trolejbusu 59 na Nádraží Veleslavín.',
      },
      {
        question: 'Co ověřit při pozdním příletu?',
        answer: 'Zadejte do PID čas po vyzvednutí kufrů a ověřte poslední spoj zpět z parku.',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID – letiště a nádraží', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'from-main-station': {
    h1: 'Z hlavního nádraží Praha na Letnou',
    metaTitle: 'Hlavní Nádraží Praha na Letnou: Dopravní Průvodce',
    metaDescription: 'Jak se dostat z Praha hlavní nádraží do Letenských sad: varianty metrem a tramvají, pěší trasa, časy přepravy a co dělat se sestupem na konci.',
    intro: 'Z hlavního nádraží porovnejte v PID nejbližší spoj s cestou metrem přes Muzeum. Jako cíl zadejte zastávku u vybraného vstupu.',
    sections: [
      {
        heading: 'Metrem a tramvají',
        body: 'Jeďte metrem C na Muzeum, pak trasou A na Hradčanskou. Přestupte na tramvaj směrem na Spartu a ověřte cílovou zastávku na tabuli.',
        list: [
          'Přestupy: Muzeum a Hradčanská',
          'K muzeím: z Letenského náměstí pěšky Oveneckou',
          'Vhodné pro: příchod meziměstským vlakem s lehkým batůžkem',
        ],
      },
      {
        heading: 'S kufrem',
        body: 'Z Korunovační vede rovná asfaltová cesta za ministerstvem vnitra. Od Letenského náměstí přes muzea vás čeká krátké prudké stoupání po dlažbě.',
      },
      {
        heading: 'Pěšky',
        body: 'Pěšky je to zhruba 3 km a 35–45 minut: na sever a západ přes centrum, přes řeku a pak nahoru. Je to příjemná trasa, když máte čas a žádnou batožinu, a vede kolem většiny centrálních pamětihodností.',
      },
      {
        heading: 'S batožinou',
        body: 'S těžkými zavazadly si na nádraží ověřte možnost úschovy. S kufrem na kolečkách se vyhněte schodům u Čechova mostu.',
      },
    ],
    faq: [
      {
        question: 'Jak se dostanu z Hlavního nádraží na Letnou?',
        answer: 'Jeďte trasou C na Muzeum a A na Hradčanskou. Dál tramvají na Korunovační pro promenádu nebo na Letenské náměstí k muzeím.',
      },
      {
        question: 'Je z hlavního nádraží přímá tramvaj na Letnou?',
        answer: 'Zadejte do PID Hlavní nádraží a cílovou zastávku. Ověřte, zda je spoj přímý a kterým východem se dostanete na nástupiště.',
      },
      {
        question: 'Jak daleko je pěšky z hlavního nádraží na Letnou?',
        answer: 'Asi 3 kilometry, 35–45 minut, včetně výstupu na plošinu.',
      },
      {
        question: 'Kde přestoupím mezi linkami metra?',
        answer: 'Na Muzeu přestupte z C na A směrem na Hradčanskou. Na tramvaj přestoupíte až tam.',
      },
      {
        question: 'Kde vystoupit s kufrem na kolečkách?',
        answer: 'Zvažte Korunovační kvůli rovné asfaltové cestě a ověřte si přístup na nástupiště.',
      },
      {
        question: 'Stihnu procházku mezi vlaky?',
        answer: 'Ověřte oba spoje v PID, nechte si čas na nástupiště a při krátkém přestupu zvolte jednu vyhlídku.',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map'],
    sources: [
      { label: 'PID – letiště a nádraží', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'lesser-town-walk': {
    h1: 'Z Malé Strany nahoru do Letenských sad',
    metaTitle: 'Malá Strana na Letnou: Pěší Trasa a Čas',
    metaDescription: 'Jak dojít z Malé Strany nahoru do Letenských sad: stoupání, vzdálenost a čas, kde jsou schody a alternativy tramvají a metrem.',
    intro: 'Malá Strana leží přímo pod letenskou plošinou na stejném břehu řeky, takže chůze je krátká – a strmá. Je to nejpřímější pěší přístup k parku a ten, kterého po dopoledni na hradě využívá většina návštěvníků.',
    sections: [
      {
        heading: 'Chůze',
        body: 'Z Malé Strany se vydejte severovýchodně směrem k řece a pak stoupejte ulicemi pod Letnou nahoru na plošinu. Je to spíš setrvačný 15–20minutový výstup než horská cesta, po městských ulicích a schodech, a vyjdete u pivní zahrady na východním konci Letenských sad.',
        list: [
          'Čas: 15–20 minut do kopce',
          'Výstup: asi 40 m od hladiny řeky',
          'Povrch: ulice a schody – ne na podpatcích ani nestabilních kolečkách',
        ],
      },
      {
        heading: 'Výběr linie',
        body: 'Z Malé Strany na Letnou vede několik ulic; praktický rozdíl je ve stínu a schodech. Vyberte tu nejširší, kterou najdete, odpočiňte si tam, kde se výhled otevírá, a mířte k zámečku a pivní zahradě spíš než k hlavní zdi – ušetří vám zpáteční jízdu po hřebeni.',
      },
      {
        heading: 'Spojení s hradem',
        body: 'Tohle je přirozená druhá půlka hradního dopoledne: z Pražského hradu sestupte Malou Stranou a pak vystupte na Letnu pro odpolední panorama. Verzi hrad–Letná najdete podrobněji v samostatném průvodci.',
      },
      {
        heading: 'Když nechcete stoupat',
        body: 'Z Malostranské jeďte metrem A na Hradčanskou a ověřte tramvaj na Korunovační. Asfaltová cesta za ministerstvem se vyhne výstupu od řeky.',
      },
    ],
    faq: [
      {
        question: 'Jak dlouho trvá chůze z Malé Strany na Letnou?',
        answer: 'Asi 15–20 minut do kopce po ulicích a schodech.',
      },
      {
        question: 'Je chůze z Malé Strany na Letnou strmá?',
        answer: 'Ano – zhruba 40 metrů výstupu po ulicích a schodech. Vyberte nejširší trasu a odpočiňte si tam, kde se výhled otevírá.',
      },
      {
        question: 'Můžu se vyhnout výstupu z Malé Strany na Letnou?',
        answer: 'Ano. Zvolte spoj na Korunovační ke střednímu vstupu. Při cestě přes Letenské náměstí čekejte svah u muzeí.',
      },
      {
        question: 'Přecházím z Malé Strany Vltavu?',
        answer: 'Ne. Obě místa leží na levém břehu.',
      },
      {
        question: 'Kde vystoupit pro začátek na západě?',
        answer: 'Vyhledejte Chotkovy sady a vstupte z Badeniho ulice.',
      },
      {
        question: 'Je přístup k pavilonu po rovině?',
        answer: 'Ne. I mírnější strana má u vyhlídky svah.',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – přístup do sadů', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'half-day-itinerary': {
    h1: 'Letná za půl dne: reálný itinerář',
    metaTitle: 'Letná za Půl Dne: Muzeum, Hřeben a Západ Slunce',
    metaDescription: 'Naplánujte si muzeum, posezení u zámečku a procházku kolem Metronomu na západ k vyhlídce na mosty podle času západu slunce.',
    intro: 'Plánujte od času západu slunce zpět. Na promenádu s focením počítejte s 60 až 90 minutami a podle otevírací doby vyberte muzeum nebo kolotoč.',
    sections: [
      {
        heading: 'Itinerář',
        list: [
          'Jeďte tramvají na Letenské náměstí a jděte Oveneckou k muzeím.',
          'Vyberte si jedno muzeum nebo ověřte provoz kolotoče.',
          'Z Kostelní vystoupejte k zahrádce u Letenského zámečku.',
          'Po promenádě jděte na západ k Metronomu s výhledem na Čechův most.',
          'Pokud vám sklon vyhovuje, pokračujte za výhledem na mosty k Hanavskému pavilonu.',
          'Ještě za světla si vyberte místo na večer.',
          'Ověřte tramvaj ze zastávky Chotkovy sady nebo se vraťte stejnou cestou.',
        ],
      },
      {
heading: 'Varianty',
        body: 'Za deště zůstaňte déle uvnitř. S kočárkem začněte na Korunovační a držte se středních cest. Při focení si předem vyberte závěr u Metronomu nebo pavilonu.',
      },
      {
        heading: 'Co je potřeba zarezervovat nebo ověřit',
        body: 'Vstupenky do muzea se kupují na místě, jízda na kolotoči pouze na místě. Před cestou si ověřte aktuální časy muzea (hlavní budova je v pondělí zavřená) a situaci s akcemi na Letenské pláni. Nic jiného rezervovat nemusíte.',
      },
    ],
    faq: [
      {
        question: 'Kolik času na Letně potřebuji?',
        answer: 'Hodinu pokryje vyhlídku; půl dne vám přidá muzeum, kolotoč, chůzi po hřebeni a západ slunce.',
      },
      {
        question: 'Kdy je na Letně nejlepší čas?',
        answer: 'Pozdní odpoledne do západu slunce – světlo je nejlepší, jednodenní návštěvníci jsou pryč a terasa je zároveň nejrušnější a nejhezčí.',
      },
      {
        question: 'Dá se muzeum a Letná zažít za jeden den?',
        answer: 'Ano, pohodlně – dvě hodiny v muzeu plus chůze po hřebeni a západ slunce dávají přirozený půl dne.',
      },
      {
        question: 'Co vynechat za krátkého zimního odpoledne?',
        answer: 'Vyberte jeden objekt a jednu vyhlídku. Vyjděte ještě za světla.',
      },
      {
        question: 'Kde se s dětmi otočit?',
        answer: 'U Metronomu se vraťte na východ ke hřišti u zámečku.',
      },
      {
        question: 'Kudy odejít po focení mostů?',
        answer: 'Od pavilonu jděte přes Badeniho na Chotkovy sady a ověřte tramvaj v PID.',
      },
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    sources: [
      { label: 'Čas a směr západu slunce v Praze', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  history: {
    "h1": "Historie Letny: z vinic na balkón města",
    "metaTitle": "Historie Letny: Vinice, Stalin a Metronom",
    "metaDescription": "Doložená časová osa Letenských sad: vinice mimo hradbami, výstava 1891, Stalinův pomník z roku 1955, jeho zboření v roce 1962, Metronom z roku 1991 a demonstrace 1989.",
    "intro": "Při procházce Letnou spojíte park z 19. století, místo někdejšího pomníku a pláň, kde se v roce 1989 scházeli demonstranti.",
    "sections": [
      {
        "heading": "Vinice a hradby",
        "body": "Než se z Letenského náspu stal park, byla to vinice a otevřená půda mimo hradbami. Cenou byla pozice – skalnatý okraj zhruba čtyřicet metrů nad Vltavou, s výhledem napříč na Staré Město – a právě ona nakonec přiměla město, aby ji zveřejnilo."
      },
      {
        "heading": "Park 19. století a výstava 1891",
        "body": "Letná byla v 19. století vysázena jako veřejná zeleň a koncipována pro promenády: aleje podél hřebene, trávníky a dlažbená terasa následující opěrnou zeď nad řekou. Zemská jubilejní výstava 1891 přinesla litinový Hanavský pavilon, postavený Železárnou Komárov a historicky první pražskou stavbu z litiny a betonu. Dřevěný kolotoč, který v Letenských sadech jezdí dodnes, pochází ze stejné doby."
      },
      {
        "heading": "Stalinův pomník a jeho zboření",
        "body": "Největší stavbou, jaká kdy na plošině stála, byl Stalinův pomník: patnáctiapůlmetrová žulová socha Otakara Švece, odhalená 1. května 1955 po více než pěti letech práce a tehdy největší ztvárnění Stalina na světě. Byla zbořena koncem roku 1962 a zůstal jen obrovský betonový podstavec."
      },
      {
        "heading": "Metronom a moderní park",
        "body": "Na Letenské pláni se konaly demonstrace 25. a 26. listopadu 1989. V květnu 1991 se na straně k řece nad podstavcem bývalého pomníku rozběhl Metronom Vratislava Karla Nováka."
      },
      {
        "heading": "Zdroje a další čtení",
        "body": "Proměny parku popisuje Prague City Tourism. Radio Prague International připomíná víkendové demonstrace a přesun z centra na pláň."
      }
    ],
    "faq": [
      {
        "question": "Kdy vznikly Letenské sady?",
        "answer": "Plošina byla vysázena jako veřejná zeleň v 19. století, na půdě, která byla dříve vinicí mimo hradbami."
      },
      {
        "question": "Co stálo na místě Metronomu dřív?",
        "answer": "Stalinův pomník – patnáctiapůlmetrová žulová socha odhalená 1. května 1955 a zbořená koncem roku 1962. Z pomníku zůstal jen betonový podstavec."
      },
      {
        "question": "Co se na Letně stalo v roce 1989?",
        "answer": "Plošina hostila velké demonstrace během protestů roku 1989, které vedly k Sametové revoluci; podrobnosti najdete v samostatném průvodci."
      },
      {
        "question": "Která stavba pochází z výstavy roku 1891?",
        "answer": "Hanavský pavilon vznikl pro Jubilejní výstavu a později byl přenesen do západní části parku."
      },
      {
        "question": "Stál tu kolotoč od začátku?",
        "answer": "Z Vinohrad byl na Letnou přemístěn v roce 1894. Najdete ho u Letenského zámečku."
      },
      {
        "question": "Jak spojit památky do jedné procházky?",
        "answer": "Od kolotoče jděte na západ k Metronomu a dál k Hanavskému pavilonu. Pláň leží dál od řeky."
      }
    ],
    "related": [
      "stalin-monument",
      "velvet-revolution",
      "metronome",
      "hanavsky-pavilion",
      "letna-carousel",
      "expo-58"
    ],
    "sources": [
      {
        "label": "Prague City Tourism – Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "Prague City Tourism – Hanavský Pavilion",
        "url": "https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilon/"
      },
      {
        "label": "Prague City Tourism – Letenské sady",
        "url": "https://prague.eu/en/objevujte/letna-parks-letenske-sady/"
      },
      {
        "label": "Radio Prague International – Letná",
        "url": "https://english.radio.cz/places-velvet-revolution-3-wenceslas-square-and-letna-plain-8115621"
      }
    ],
    "checked": "prosinec 2026"
  },

  'stalin-monument': {
    "h1": "Místo Stalinova pomníku na Letné",
    "metaTitle": "Stalinův Pomník Praha: Místo na Letné 1955–1962",
    "metaDescription": "Stalinův pomník na Letné: patnáctiapůlmetrová žulová socha odhalená v roce 1955, její zboření v roce 1962, co dnes na podstavci zbývá a jak ho Metronom nahradil.",
    "intro": "Největší věcí, jaká kdy na Letně stála, nebyl park. Sedm let nesla tato plošina největší ztvárnění Stalina na světě – a toto místo je dnes stále čitelné, když víte, na co se dívat.",
    "sections": [
      {
        "heading": "Co se postavilo",
        "body": "Stalinův pomník byl patnáctiapůlmetrovou žulovou sochou sochaře Otakara Švece, odhalenou 1. května 1955 po více než pěti letech práce. Byla to tehdy největší reprezentace Stalina kdekoli na světě a stála na obrovském betonovém podstavci – základ, který v Letenských sadech stojí dodnes."
      },
      {
        "heading": "Zboření",
        "body": "V roce 1962 během destalinizace odstřelili dělníci sousoší trhavinami. Široký podstavec nad řekou zůstal."
      },
      {
        "heading": "Co dodnes přežívá",
        "list": [
          "Obrovský betonový podstavec, dnes plošina pro Metronom",
          "Měřítko místa: už samotný podstavec vysvětluje, proč byla vybrána právě tahle plošina",
          "Skate areál pod ním, který přístup k podstavci využívá jako funkční spot"
        ]
      },
      {
        "heading": "Metronom jako náhrada",
        "body": "Metronom Vratislava Karla Nováka se tu poprvé rozběhl 15. května 1991. Z Čechova mostu uvidíte celé schodiště, podstavec i plastiku nad řekou."
      }
    ],
    "faq": [
      {
        "question": "Kdy byl Stalinův pomník v Praze zbořen?",
        "answer": "Koncem roku 1962, sedm let po svém odhalení 1. května 1955."
      },
      {
        "question": "Jak velký byl Stalinův pomník na Letné?",
        "answer": "Žulová socha měřila 15,5 metru a byla tehdy největším ztvárněním Stalina na světě."
      },
      {
        "question": "Co dnes stojí na místě Stalinova pomníku?",
        "answer": "Metronom, kinetická plastika instalovaná v roce 1991 na zachovaném betonovém podstavci."
      },
      {
        "question": "Co zadat do mapy?",
        "answer": "Hledejte Pražský metronom. Sousoší už nestojí a Letenská pláň je dál od řeky."
      },
      {
        "question": "Uvidím podstavec bez stoupání po schodech od řeky?",
        "answer": "Je vidět z Čechova mostu. Blíž se dostanete horní cestou parkem. Na podstavec vedou schody a prudká rampa."
      },
      {
        "question": "Kde se bezpečně zastavit na fotku?",
        "answer": "Zůstaňte na okraji promenády mimo dráhu skateboardistů a nechte volné podesty schodiště."
      }
    ],
    "related": [
      "metronome",
      "history",
      "velvet-revolution",
      "skateboarding",
      "viewpoints"
    ],
    "sources": [
      {
        "label": "Prague City Tourism – Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "Prague City Tourism – Metronom",
        "url": "https://prague.eu/en/objevujte/metronome/"
      }
    ],
    "checked": "prosinec 2026"
  },

  'velvet-revolution': {
    "h1": "Letná a Sametová revoluce 1989",
    "metaTitle": "Letná a Sametová Revoluce: Demonstrace 1989",
    "metaDescription": "Co se na Letenské pláni stalo během demonstrací roku 1989, které vedly k Sametové revoluci, a jak toto místo souvisí s událostmi, které změnily Československo.",
    "intro": "Ve dnech 25. a 26. listopadu 1989 zaplnili demonstranti Letenskou pláň. Rozměry shromáždění si představíte na volné ploše naproti stadionu.",
    "sections": [
      {
        "heading": "Proč se používala právě tato pláň",
        "body": "Letenská pláň je velká, rovná, otevřená plocha na okraji centra s několika dopravními přístupy – přesně to, co masové shromáždění potřebuje. Během listopadových demonstrací 1989 se stala jedním z míst, kde se scházely davy naplněné centrální Prahou."
      },
      {
        "heading": "Co je dobře doložené",
        "body": "Když už Václavské náměstí davům nestačilo, přesunuly se víkendové demonstrace na Letnou. V pondělí 27. listopadu následovala generální stávka."
      },
      {
        "heading": "Jak toto místo čteme dnes",
        "body": "Pláň a Metronom jsou dvě různá místa. Směrem k řece dojdete k podstavci Stalinova pomníku zbořeného v roce 1962. Metronom přibyl roku 1991."
      },
      {
        "heading": "Kde se dočtete víc",
        "body": "Radio Prague International sleduje cestu demonstrací z Václavského náměstí na Letnou. Než zamíříte k řece, porovnejte dobové snímky s dnešní plání."
      }
    ],
    "faq": [
      {
        "question": "Co se na Letně stalo v roce 1989?",
        "answer": "Letenská pláň byla použita k shromažďování během listopadových demonstrací 1989, které vedly k Sametové revoluci a konci komunistické vlády."
      },
      {
        "question": "Stál tu v roce 1989 Metronom?",
        "answer": "Ne, instalován byl v roce 1991. Místo shromáždění hledejte na otevřené pláni."
      },
      {
        "question": "Jaká data hledat u archivních fotografií?",
        "answer": "Hledejte 25. a 26. listopad 1989. Generální stávka 27. listopadu byla samostatnou událostí."
      },
      {
        "question": "Kde vystoupit u pláně?",
        "answer": "Na zastávce Sparta přejděte po přechodu přes Milady Horákové směrem k pláni."
      },
      {
        "question": "Dostanu se sem bez schodů od řeky?",
        "answer": "Přijďte od stadionu. Pláň je nahoře, výstup od Čechova mostu tak vynecháte."
      },
      {
        "question": "Lze přejít pláň během festivalu?",
        "answer": "Část plochy může být oplocená. Držte se veřejných cest po obvodu a ověřte plán vstupů pořadatele."
      }
    ],
    "related": [
      "history",
      "stalin-monument",
      "metronome",
      "letenska-plan",
      "events"
    ],
    "sources": [
      {
        "label": "Radio Prague International – Letná",
        "url": "https://english.radio.cz/places-velvet-revolution-3-wenceslas-square-and-letna-plain-8115621"
      },
      {
        "label": "Prague City Tourism – Letenské sady",
        "url": "https://prague.eu/en/objevujte/letna-parks-letenske-sady/"
      }
    ],
    "checked": "prosinec 2026"
  },

  events: {
    h1: 'Akce na Letenské pláni: jak zjistit, co se jede',
    metaTitle: 'Akce na Letenské Pláni: Jak Zjistit Program',
    metaDescription: 'Dlouhodobý průvodce kontrolou akcí na Letenské pláni: oficiální výpisy, festivalový areál mezi Kramářovou vilou a Hanavským pavilonem, nejbližší zastávky a dopravní dopady.',
    intro: 'Letenská pláň je hlavní pražské místo pro venkovní akce a programy se mění každý týden. Tahle stránka je schválně dlouhodobým návodem, ne živým kalendářem: říká vám, kde se dívat, kde je festivalový areál a co akční den s parkem dělá.',
    sections: [
      {
        heading: 'Kde se oficiálně podívat',
        list: [
          'Prague City Tourism (prague.eu) – oficiální výpisy městských akcí',
          'Google Maps – hledejte „Letenská pláň“ pro místní stránku a poslední aktualizace',
          'Vlastní stránky pořadatele konkrétního festivalu či koncertu',
          'PID pro dopravní změny a zatížení v akční den',
        ],
      },
      {
        heading: 'Kde je festivalový areál',
        body: 'Pláň naproti stadionu a festivalový areál u Hanavského pavilonu mají různé přístupy. Před výběrem zastávky ověřte vstup na vstupence.',
      },
      {
        heading: 'Co akční den s parkem dělá',
        body: 'Části pláně se zavřou, tramvaje jedou plné oběma směry a hluk se nese celým kopcem – včetně vyhlídky několik stovek metrů dál. Park sám obvykle zůstane otevřený, ale pokud jste přišli pro klidnou terasu, před cestou si situaci s akcemi ověřte.',
      },
      {
        heading: 'Vstupenky a plánování',
        body: 'Před představením si podle mapy vstupů pořadatele naplánujte návrat. V PID ověřte změny zastávek při odchodu diváků.',
      },
    ],
    faq: [
      {
        question: 'Jak zjistím, co se na Letenské pláni jede?',
        answer: 'Podívejte se do výpisu akcí Prague City Tourism na prague.eu, na místní stránku Letenské pláně v Google Maps, nebo na web konkrétního pořadatele.',
      },
      {
        question: 'Kde je festivalový areál na Letné?',
        answer: 'Ověřte název místa. Pro Letenskou pláň hledejte Spartu, pro Letní Letnou aktuální mapu vstupů u Hanavského pavilonu od pořadatele.',
      },
      {
        question: 'Můžu za akce navštívit Letenské sady?',
        answer: 'Obvykle ano – park sám zůstává otevřený – ale části pláně se zavírají, tramvaje jsou plné a hluk se nese celým kopcem.',
      },
      {
        question: 'Kde si dát sraz u pláně?',
        answer: 'U Sparty si upřesněte stranu stadionu nebo parku.',
      },
      {
        question: 'Pojede tramvaj obvyklou trasou?',
        answer: 'Před cestou zkontrolujte v PID výluky v den akce.',
      },
      {
        question: 'Jak se vyhnout davu při odchodu?',
        answer: 'Ověřte značené východy a vyberte zastávku mimo oplocený areál.',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution', 'map'],
    sources: [
      { label: 'Letní Letná – praktické informace (areál a zastávky)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: 'Prague City Tourism', url: 'https://prague.eu/en' },
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/' },
    ],
    checked: 'prosinec 2026',
  },

  'letni-letna': {
    h1: 'Letní Letná: letní festival cirkusu a divadla na Letné',
    metaTitle: 'Letní Letná: Průvodce Festivalem, Termín a Vstupenky',
    metaDescription: 'Průvodce festivalem Letní Letná, mezinárodním festivalem současného cirkusu a divadla každý srpen v Letenských sadech: místo, program, vstupenky a doprava.',
    intro: 'Letní Letná je mezinárodní festival současného cirkusu a divadla, který se každý srpen koná v Letenských sadech mezi Kramářovou vilou a Hanavským pavilonem. Více než dvě desetiletí udává tón nového cirkusu v České republice.',
    sections: [
      {
        heading: 'Festival',
        body: 'Letní Letná představuje mezinárodní současný cirkus společně s českým novým cirkusem, divadlem pro děti a doprovodným programem, s představeními ve stanech a na otevřených scénách po festivalovém areálu. Festival se koná v srpnu, zhruba dva týdny.',
      },
      {
        heading: 'Místo a doprava',
        body: 'Areál leží mezi Kramářovou vilou a Hanavským pavilonem. Ověřte mapu vstupů u pořadatele a v PID vyhledejte spoj na Chotkovy sady nebo Hradčanskou.',
      },
      {
        heading: 'Vstupenky a plánování',
        list: [
          'Vstupenky na populární představení se vyprodávají dlouho dopředu – rezervujte brzy',
          'Kupujte jen na oficiálních stránkách festivalu',
          'Během festivalu počítejte s davy, výlukami a plnými tramvajemi',
          'Parkování v okolí je fakticky nemožné; použijte P+R',
        ],
      },
      {
        heading: 'Návštěva kolem festivalu',
        body: 'Zbytek Letenských sad zůstává během festivalu otevřený a vyhlídku lze projet – ale atmosféra na kopci je atmosférou festivalu. Když chcete klidný park, přijďte dřív během dne nebo si vyberte datum mimo festivalové dva týdny.',
      },
    ],
    faq: [
      {
        question: 'Kdy je Letní Letná?',
        answer: 'Každý srpen, zhruba dva týdny. Termíny a program aktuálního ročníku najdete na oficiálních stránkách festivalu.',
      },
      {
        question: 'Kde se Letní Letná koná?',
        answer: 'V Letenských sadech mezi Kramářovou vilou a Hanavským pavilonem – v festivalovém areálu na letenské plošině.',
      },
      {
        question: 'Jak se dostanu na Letní Letnou?',
        answer: 'Na den představení porovnejte v PID Chotkovy sady a Hradčanskou. Ke vstupu podle vstupenky pokračujte po festivalovém značení.',
      },
      {
        question: 'Je Sparta vždy správná zastávka?',
        answer: 'Ne. Areál je u pavilonu. Vstup ověřte na festivalové mapě.',
      },
      {
        question: 'Stihnu před představením vyfotit mosty?',
        answer: 'Před frontou počítejte se svahem u pavilonu a případnými obchůzkami.',
      },
      {
        question: 'Jak naplánovat pozdní návrat?',
        answer: 'V PID zadejte předpokládaný konec a ověřte východ u zastávky.',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here', 'map'],
    sources: [
      { label: 'Letní Letná – oficiální stránky', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná – praktické informace', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'prosinec 2026',
  },

  seasons: {
    h1: 'Nejlepší čas na návštěvu Letny: po ročních obdobích',
    metaTitle: 'Nejlepší Čas na Letnou: Srovnání Ročních Období',
    metaDescription: 'Kdy navštívit Letenské sady: jaro a podzim pro čisté výhledy, léto pro dlouhé večery a pivní zahradu, zima pro prázdné terasy – s rozdíly počasí, světla a zařízení.',
    intro: 'Letná funguje v každém ročním období, ale funguje jinak. Park se nikdy nezavírá, takže otázka nezní, zda tam můžete jít, ale co dostanete: světlo, davy a to, která zařízení jsou vůbec otevřená.',
    sections: [
      {
        heading: 'Jaro (březen–květen)',
        body: 'Kolem jarní rovnodennosti slunce zapadá přibližně na západě. Ověřte si směr pro konkrétní den. Na začátku jara zvlášť zkontrolujte provoz kolotoče a zahrádky.',
      },
      {
        heading: 'Léto (červen–srpen)',
        body: 'V létě slunce zapadá na severozápadě. Mosty ve večerním světle uvidíte od Hanavského pavilonu. V srpnu ověřte festivalové uzavírky.',
      },
      {
        heading: 'Podzim (září–říjen)',
        body: 'Večery se rychle zkracují. Před návštěvou muzea ověřte západ slunce a nechte si čas na sestup za světla.',
      },
      {
        heading: 'Zima (listopad–únor)',
        body: 'Nejprázdnější terasa v Praze a v jasných dnech nejlepší světlo, výměnou za chladný vítr na hřebeni, časné západy a většinou zavřená zařízení. Park je plně průchodný – cesty se udržují, i když nezpevněné boční cesty mohou být zledovatělé. Když zůstanete po setmění, vemte svítilnu.',
      },
      {
        heading: 'Rychlé srovnání',
        list: [
          'Nejčistší výhledy: jaro a podzim',
          'Nejdelší večery: červen a červenec',
          'Nejmíň lidí: zimní všední rána',
          'Nejvíce otevřených zařízení: květen až září',
          'Slunce v záběru: ověřte směr pro konkrétní den a vyhlídku.',
        ],
      },
    ],
    faq: [
      {
        question: 'Jaký měsíc je na Letnu nejlepší?',
        answer: 'Na procházku za mírnějšího počasí zkuste květen nebo září. Pro dlouhé večery zvolte červen a ověřte západ slunce.',
      },
      {
        question: 'Vyplatí se Letná v zimě?',
        answer: 'Ano, kvůli prázdným terasám a čistému světlu. Zařízení jsou většinou zavřená a tma přichází brzy, takže naplánujte denní návštěvu.',
      },
      {
        question: 'Kdy je pivní zahrada na Letné otevřená?',
        answer: 'Provoz venkovního výčepu ověřte u Letenského zámečku pro konkrétní den. Zahrádka a restaurace mohou mít odlišnou otevírací dobu.',
      },
      {
        question: 'Uvidím na podzim západ přímo za Hradem?',
        answer: 'Záleží na datu a místě. Ověřte si směr západu.',
      },
      {
        question: 'Kudy po dešti?',
        answer: 'Zkuste střední asfaltové cesty a pozor na kluzkou dlažbu u muzeí.',
      },
      {
        question: 'Jak plánovat procházku při srpnových akcích?',
        answer: 'Před cestou k pavilonu ověřte festivalové vstupy a výluky tramvají.',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček – zahrádky', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Čas a směr západu slunce v Praze', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  'prague-parks-comparison': {
    h1: 'Letná, Stromovka nebo Petřín? Jak vybrat pražský park',
    metaTitle: 'Letná vs Stromovka vs Petřín: Pražské Parky ve Srovnání',
    metaDescription: 'Porovnejte tři centrální pražské parky – Letnu, Stromovku a Petřín – podle dopravy, stoupání, výhledů, davů a vhodnosti pro rodiny a fotografy.',
    intro: 'Praha má tři centrální zeleně, na které se návštěvníci neustále ptají, a nejsou zaměnitelné. Letná je hřeben s panoramatem, Stromovka je údolní park na procházky, Petřín je kopec s věží. Tady je, čím se liší na osách, které návštěvu opravdu rozhodují.',
    sections: [
      {
        heading: 'Vedle sebe',
        list: [
          'Letná: výhledy nad Vltavou zdarma a rovný vstup od Korunovační',
          'Stromovka – rovný údolní park; dlouhé stínové procházky, planetárium, bez panoramatu',
          'Petřín – zalesněný kopec s věží a lanovkou; skutečný výstup, placená věž, zahrady',
        ],
      },
      {
        heading: 'Doprava a stoupání',
        body: 'Pro mírný začátek na Letné zvolte Korunovační. Od Letenského náměstí cesta u muzeí stoupá. Stromovka nabízí delší cesty v údolí, Petřín leží ve svahu.',
      },
      {
        heading: 'Výhledy',
        body: 'Letná dává z bezplatné veřejné terasy klasické široké panorama mostů a Starého Města. Petřín dává vyšší, lesnatější výhled plus placenou plošinu věže. Stromovka dává stromy a řeku, ne panorama.',
      },
      {
        heading: 'Volba podle návštěvníka',
        list: [
          'První návštěvníci, kteří chtějí výhled z pohlednic: Letná',
          'S kočárkem: střední cesty od Korunovační nebo údolní cesty ve Stromovce',
          'Fotografové v zlaté hodině: Letná',
          'Dlouhá klidná procházka: Stromovka',
          'Zahrady, věž a skutečný výstup: Petřín',
        ],
      },
    ],
    faq: [
      {
        question: 'Je Letná lepší než Petřín?',
        answer: 'Na klasické bezplatné panorama ano – letenská terasa dává širší výhled na město bez vstupenky a bez fronty. Petřín nabízí vyšší výhled, zahrady a věž, pokud chcete placený výšlap.',
      },
      {
        question: 'Je na procházku lepší Letná nebo Stromovka?',
        answer: 'Stromovka na dlouhou stínovou procházku; Letná na kratší chůzi s panoramatem na konci.',
      },
      {
        question: 'Který pražský park je nejlepší při západu slunce?',
        answer: 'Letná – je jednou z mála centrálních vyhlídek, která zůstává otevřená i po setmění, a je zdarma.',
      },
      {
        question: 'Kde začít na Letné s kočárkem?',
        answer: 'Zvolte rovný vstup od Korunovační za ministerstvem.',
      },
      {
        question: 'Ze kterého parku uvidím řadu mostů?',
        answer: 'Z Letné od Hanavského pavilonu.',
      },
      {
        question: 'Který park spojit pěšky s Hradem?',
        answer: 'Ze západní Letné přejděte lávku do Chotkových sadů a ověřte vstupy na hrad.',
      },
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    sources: [
      { label: 'Prague City Tourism – Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },

  'where-to-stay': {
    h1: 'Kde bydlet u Letné: srovnání oblastí',
    metaTitle: 'Kde Bydlet u Letné: Nejlepší Oblasti',
    metaDescription: 'Ve které oblasti bydlet u Letenských sad: Letná a Holešovice, Malá Strana, Staré Město a koridor metra A – s reálnými kompromisy vzdálenosti, kopců a hluku.',
    intro: 'Tenhle průvodce nedoporučuje jednotlivé hotely – jsme nezávislé místo a nemůžeme ověřovat aktuální provozovatele. Místo toho tu jsou čtyři oblasti, které pro návštěvu zaměřenou na Letnou fungují, s kompromisy, na kterých opravdu záleží.',
    sections: [
      {
        heading: 'Letná a Holešovice (Praha 7)',
        body: 'Obytná čtvrť pár minut od parku, s kavárnami a tramvají na Letenském náměstí. Nejlepší volba, když je Letná hlavním důvodem vaší cesty: na západ slunce se můžete vyjít a zase sejít. Kompromis je, že zbytek centra je 20–30 minut chůze nebo krátká jízda tramvají.',
        list: [
          'Chůze do parku: 5–15 minut',
          'Pro rovný vstup hledejte Korunovační.',
          'Nejvhodnější pro: opakované návštěvy, fotografy, delší pobyty',
        ],
      },
      {
        heading: 'Malá Strana',
        body: 'Pod plošinou vedle hradního přístupu – tichá, atmosférická a blízko jak hradu, tak cesty nahoru na Letnu. Do parku to znamená 15–20 minut do kopce, což je poprvé romantické a pak už ne.',
      },
      {
        heading: 'Staré Město',
        body: 'Ze Starého Města jděte přes Čechův most, pokud vám nevadí schody. Jinak si vyhledejte tramvaj k hornímu vstupu.',
      },
      {
        heading: 'Podél koridoru metra A',
        body: 'Z ubytování u trasy A přestupte na Hradčanské na tramvaj směrem na Spartu. Pro rovný vstup zvolte Korunovační, k muzeím Letenské náměstí.',
      },
      {
        heading: 'Hluk a akční noci',
        body: 'Když v létě bydlíte na letenské straně a na Letenské pláni je koncert nebo festival, uslyšíte ho. Při rezervaci se zeptejte na termíny akcí, nebo si vyberte ubytování o pár ulic dál od plošiny.',
      },
    ],
    faq: [
      {
        question: 'Která oblast je nejlepší na bydlení u Letné?',
        answer: 'Letná a Holešovice (Praha 7), když je středem zájmu Letná; Staré Město nebo Malá Strana, když chcete centrální pamětihodnosti na dosah.',
      },
      {
        question: 'Je lepší bydlet na Letné nebo ve Starém Městě?',
        answer: 'Letná je tišší a blíž k parku; Staré Město má všechny hlavní pamětihodnosti v docházkové vzdálenosti. Vyberte podle toho, zda je vaše cesta o parku nebo o centru.',
      },
      {
        question: 'Je ubytování u Letné hlučné?',
        answer: 'Bývá, když na Letenské pláni jsou koncerty nebo festivaly, většinou v létě. Při rezervaci si ověřte termíny akcí.',
      },
      {
        question: 'Jakou zastávku ověřit pro ranní focení?',
        answer: 'Pro snímek mostů vyhledejte Chotkovy sady a vstup z Badeniho.',
      },
      {
        question: 'Kudy s kufrem bez schodů od řeky?',
        answer: 'Hledejte ubytování nahoře u Korunovační a ověřte vstup do budovy.',
      },
      {
        question: 'Co ověřit před rezervací u stadionu?',
        answer: 'Ověřte termíny akcí, večerní tramvaje a orientaci pokoje.',
      },
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    sources: [
      { label: 'Prague City Tourism – trasa parkem', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'prosinec 2026',
  },
};
