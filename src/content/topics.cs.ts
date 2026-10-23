import type { TopicContentMap } from './topics-types';

// České tematické průvodce. Fakta stejná jako v angličtině: Prague City Tourism
// (prague.eu), NTM, NZM, Letenský zámeček a Letní Letná.
export const topicsCs: TopicContentMap = {
  viewpoints: {
    h1: 'Vyhlídky v Letenských sadech: čtyři místa, kde stát',
    metaTitle: 'Vyhlídky v Letenských sadech: 4 místa a co vidíte',
    metaDescription: 'Porovnejte čtyři vyhlídky v Letenských sadech – terasu pivního zámečku, plošinu Metronomu, terasu Hanavského pavilonu a okraj Letenské pláně – s tím, co odkud vidíte.',
    intro: 'Letná je hřeben, ne jedna terasa, a panorama se s posunem podstatně mění. Čtyři místa dávají výrazně odlišné fotky i jiné davy lidí. Všechna jsou venku, zdarma a vzájemně dostupná do čtvrt hodiny pěšky.\n\nPořadí níž vede od klidného východního konce Letenských sad k Metronomu na jihozápadním rohu – je to obráceně proti obvyklé procházce za sluncem, a to schválně: nejrušnější zeď je hned za sebou.',
    sections: [
      {
        heading: '1. Terasa pivního zámečku (u Letenského zámečku)',
        body: 'Velká pivní zahrada obepíná novorenesanční Letenský zámeček (Letenské sady 341) na východním konci parku. Jeho terasa stojí trochu za okrajem útesu, takže se díváte přes Vltavu na skupinu mostů Starého Města s Petřínem za nimi. Z tramvajové zastávky Letenské náměstí je to asi pět minut po rovině.',
        list: [
          'Vhodné na: sezená panorama, skupiny, večerní drink',
          'Návštěvnost: vysoká v teplé víkendové odpoledne',
          'Povrch: mozaiková dlažba, asfalt a zhutněná drť',
        ],
      },
      {
        heading: '2. Terasa Hanavského pavilonu',
        body: 'Litinový pavilon z roku 1891 stojí na skalním výběžku v jihozápadním rohu parku. Malá terasa před ním je podle Prague City Tourism jednou z nejkrásnějších vyhlídek z letenské strany – s výhledem na Staré Město a část Malé Strany. Stromy rámy snímku, takže je to nejlepší ze čtyř míst pro komprimované teleobjektivy. Z Metronomu k ní vede dlážděná cesta se zhruba dvojnásobným stoupáním než přístup od muzea; od muzejské strany je to asi stometrová chodník se 6% stoupáním.',
        list: [
          'Vhodné na: rámovaný, komprimovaný pohled na Staré Město',
          'Návštěvnost: nízká – většina návštěvníků zastaví u zdi',
          'Pozor: k pavilonu samému vedou schody',
        ],
      },
      {
        heading: '3. Plošina Metronomu',
        body: 'Metronom stojí na podstavci zbořeného Stalinova pomníku na západním konci hřebene. Rozhled se vine na jihozápad podél zatáčky řeky, se siluetou Pražského hradu na druhém břehu. K plošině vedou ze všech stran schody nebo velmi strmé rampy, takže je to jediná vyhlídka, která je pro kočárek opravdu obtížná. V modré hodině je kyvné rameno nasvícené, což do dlouhé expozice přidává pohyb.',
        list: [
          'Vhodné na: širokou zatáčku řeky, siluetu hradu, modrou hodinu',
          'Návštěvnost: střední, plus skateboardisté dole',
          'Pozor: ze všech stran schody nebo strmé rampy',
        ],
      },
      {
        heading: '4. Okraj Letenské pláně',
        body: 'Rovná otevřená plocha Letenské pláně se rozkládá západně od vlastního parku. Její jižní okraj dává nejširší a nejprázdnější obzor na plošině, přes střechu stadionu směrem k hradnímu komplexu. V koncertní či tržní den výhled sice zůstává, ale chůze ne – počítejte s davy a výlukami.',
        list: [
          'Vhodné na: prázdné kompozice horizontu, západ s prostorem',
          'Návštěvnost: nízká ve všední večer, při akcích velmi vysoká',
          'Chůze: asi deset minut nahoru od metra Hradčanská',
        ],
      },
      {
        heading: 'Jak si vybrat',
        body: 'Klasický rámeček z pohlednic je zeď u pivního zámečku – tam jděte první. Prostor a nebe hledejte západně na Letenské pláni. Pro klid pokračujte na terasu pavilonu. Při západu slunce rozhoduje roční období: na jaře a na podzim slunce zapadá směrem k Pražskému hradu a funguje celý hřeben, v vrcholu léta zapadá za vámi na severozápad, takže místo slunce foťte rozsvícené město.',
      },
    ],
    faq: [
      {
        question: 'Která vyhlídka v Letenských sadech je nejlepší?',
        answer: 'Dlažbená terasa nad opěrnou zdí u pivního zámečku dává klasické panorama mostů. Terasa Hanavského pavilonu je tišší a orámovaná stromy, okraj Letenské pláně má nejširší otevřený obzor.',
      },
      {
        question: 'Vidíte z Letenských sad Pražský hrad?',
        answer: 'Ano. Silueta hradu sedí na jižním okraji výhledu, nejlépe viditelná z plošiny Metronomu a z okraje Letenské pláně, ne z hlavní zdi.',
      },
      {
        question: 'Jsou vyhlídky zdarma?',
        answer: 'Všechny čtyři jsou venku, zdarma a dostupné v kteroukoli hodinu. Platíte jen v pivní zahradě či kiosku, když si něco objednáte.',
      },
      {
        question: 'Jak dlouho trvá přechod mezi vyhlídkami?',
        answer: 'Asi patnáct minut od konce ke konci: pět minut od Letenského náměstí k pivnímu zámečku, deset minut západně k Metronomu a pár minut dál na terasu pavilonu.',
      },
    ],
    related: ['sunset', 'photography', 'at-night', 'hanavsky-pavilion', 'beer-garden', 'letenska-plan'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers (trasa a vyhlídky)', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Google Maps – Letná Park', url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA' },
    ],
    checked: 'říjen 2026',
  },

  sunset: {
    h1: 'Západ slunce v Letenských sadech: kdy přijít a kde stát',
    metaTitle: 'Západ slunce na Letné: Místa, Období a Časy',
    metaDescription: 'Kdy a kde sledovat západ slunce na Letné: jak se slunce pohybuje v průběhu roku, kterou terasu zvolit, co s sebou a jak se po setmění vrátit.',
    intro: 'Letná je jednou z mála bezplatných vyhlídek v centru Prahy, která zůstává použitelná i po setmění – proto je výchozím místem města pro západ slunce. Háček je v tom, že výhled směřuje na jihovýchod, takže sluno samo je před vámi jen část roku.\n\nVšechno níže je o tom, jak ke správné části hřebene vybrat roční období.',
    sections: [
      {
        heading: 'Kam slunce zapadá',
        body: 'Na jaře a na podzim zapadá zhruba na jihozápad, blízko siluety Pražského hradu, takže máte slunce padající za hrad a město před vámi zlátnoucí. Ve vrcholu léta zapadá na severozápad – za vyhlídku – takže v rámečku není žádné slunce, ale město svítí mnohem déle a terasa vydrží teplá do večera. V zimě zapadá brzy a jižně a terasa se po jeho zániku rychně prázdní.',
        list: [
          'Jaro/podzim: slunce zapadá k hradu – celkově nejlepší',
          'Léto: slunce za vámi; přijďte na dlouhé světlo a pozdní světla města',
          'Zima: časný západ, vítr na hřebeni, velmi málo lidí',
        ],
      },
      {
        heading: 'Kdy přijít',
        body: 'Zeď u pivního zámečku se za jasných víkendů plní zhruba 30–45 minut před západem. Chcete-li prostor, přijďte hodinu předem, nebo zvolte západní okraj Letenské pláně, kde je obzor dost dlouhý na to, aby i pozdní příchozí našli místo. V zimě přijďte dřív, než se vám zdá: světlo na mostech zmizí do dvaceti minut po dotyku slunce s horizontem.',
      },
      {
        heading: 'Kde stát podle ročního období',
        list: [
          'Jaro a podzim: hlavní zeď nebo terasa pavilonu – slunce i město',
          'Léto: okraj Letenské pláně, po západu směrem ke světlům města',
          'Podzimní modré tóny: plošina Metronomu pro nejranější barvy na hradní straně',
          'Zamračení: přeskočte zeď a jděte přímo na světla mostů',
        ],
      },
      {
        heading: 'Návrat po setmění',
        body: 'Parkové cesty jsou otevřené celou noc, ale osvětlení alejí je spíše střední než silné. Vraťte se po hlavní promenádě k Letenskému náměstí, ne po bočních cestách, a v zimě si vemte svítilnu. Tramvaje z Letenského náměstí jezdí i v noci – před odjezdem si ověřte časy v plánovači PID, zvlášť o víkendech.',
      },
    ],
    faq: [
      {
        question: 'V kolik hodin je na Letné západ slunce?',
        answer: 'V Praze se posouvá zhruba o čtyři hodiny za rok, od kolem 16:20 na konci prosince do kolem 20:20 na konci června. Zjistěte čas pro své datum a přijďte o 45–60 minut dřív.',
      },
      {
        question: 'Dá se v létě na Letné sledovat západ slunce?',
        answer: 'Ano, ale v létě slunce zapadá za vyhlídku. Přijďte spíše na dlouhé večerní světlo a rozsvícené město než na slunce samotné.',
      },
      {
        question: 'Je Letná v noci bezpečná?',
        answer: 'Hlavní promenáda a terasa se po setmění používají a běžně jsou v pořádku. Držte se osvětlených cest, vyhněte se nezpevněným zkratkám a na zdi dávejte běžný pozor na telefony a foťáky.',
      },
      {
        question: 'Potřebuji na západ slunce na Letné vstupenku?',
        answer: 'Ne. Park, cesty i všechny vyhlídky jsou zdarma v kteroukoli hodinu.',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here'],
    checked: 'říjen 2026',
  },

  map: {
    h1: 'Mapa Letenských sad: vstupy, pamětihodnosti a schody',
    metaTitle: 'Mapa Letných: Vstupy, Pamětihodnosti, Schody a WC',
    metaDescription: 'Mapa Letenských sad slovně: vstupy z Letenského náměstí, z Hradčanské a z Chotkových sadů, kde co leží, které přístupy mají schody a kde jsou toalety.',
    intro: 'Letná je dost malá na to, abyste ji obsáhli pěšky, ale rozdíl mezi deseti minutami po rovině a pocením je jen ve volbě vstupu. Tahle stránka popisuje plošinu slovy, abyste mohli plánovat před příjezdem; pro živou navigaci použijte vloženou mapu Google.',
    sections: [
      {
        heading: 'Tři vstupy, na kterých záleží',
        list: [
          'Letenské náměstí (tramvaje 1, 8, 12, 25, 26) – rovina, k terase bez schodů, nejlepší příchod s kočárkem či invalidním vozíkem',
          'Hradčanská (metro A) – asi deset minut do kopce parkem; výhodné, když už jste na lince A',
          'Chotkovy sady (tramvaje 2, 12, 18, 20, 97) – severní okraj Letenské pláně, nejblíž festivalovému areálu a straně Kramářovy vily',
        ],
      },
      {
        heading: 'Co je kde',
        body: 'Letenské sady – terasovitý park, kterým většina návštěvníků myslí „Letný park“ – se vine zhruba od východu k západu podél útesu. Na východním konci stojí Letenský zámeček s pivní zahradou a hřištěm. Hanavský pavilon stojí na skalním výběžku v jihozápadním rohu parku a Metronom na starém podstavci Stalinova pomníku o pár minut západněji. Letenská pláň, velká rovná plocha, leží na západě a severozápadě.',
        list: [
          'Východ: Letenský zámeček, pivní zahrada, hřiště, Letenské náměstí',
          'Střed: promenády, trávníky, hlavní vyhlídková zeď',
          'Jihozápad: terasa Hanavského pavilonu, pak Metronom',
          'Západ/severozápad: Letenská pláň, skate areál, festivalové území',
          'Jih od parku: Národní technické muzeum a Národní zemědělské muzeum na Kostelní ulici',
        ],
      },
      {
        heading: 'Schody a stoupání',
        body: 'Na oficiální bezbariérové trase záleží jen na dvou stoupáních: zhruba dvacetimetrovém, šestiprocentním stoupání z Kostelní ulice (oproti Národnímu technickému muzeu) do Letenských sad, a na cestě pod Metronom, kde nahoru vedou ze všech stran schody nebo velmi strmá rampa. K pavilonu samému vedou schody, dlouhá chodníková cesta od muzejské strany stoupá asi o šest procent.',
      },
      {
        heading: 'Toalety a voda',
        body: 'Veřejná toaleta v občerstvení Na Baště, poblíž bašty sv. Tomáše, je částečně bezbariérová. S zařízeními jinde na plošině nepočítejte – jsou sezónní a omezená – a v létě si vemte vodu, protože na pítka se spolehnout nedá.',
      },
    ],
    faq: [
      {
        question: 'Kde je nejlepší vstup do Letenských sad?',
        answer: 'Letenské náměstí. Tramvaje 1, 8, 12, 25 a 26 tam zastavují a k vyhlídkové terase je to čtyři minuty po rovině.',
      },
      {
        question: 'Která stanice metra je nejblíž Letné?',
        answer: 'Hradčanská na lince A, asi deset minut do kopce. Malostranská na téže trase funguje, pokud chcete kratší, ale strmější výstup.',
      },
      {
        question: 'Jsou Letenské sady bezbariérové?',
        answer: 'Z Letenského náměstí je cesta na terasu bez schodů a téměř rovná. Plošina Metronomu a pavilon samotný zahrnují schody nebo strmé rampy.',
      },
    ],
    related: ['getting-here', 'accessibility', 'parking', 'walking-route', 'facilities'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
  },

  'getting-here': {
    h1: 'Jak se dostat do Letenských sad: tramvaj, metro, bus, kolo nebo pěšky',
    metaTitle: 'Jak se dostat na Letnou: Tramvaj, Metro a Pěšky',
    metaDescription: 'Všechny praktické cesty na Letnou v Praze 7: tramvaje na Letenské náměstí, metro A na Hradčanskou, autobusy, kolo a spojení z letiště či nádraží.',
    intro: 'Nejužitečnější fakt o cestě na Letnou je jednoduchý: přijďte tramvají na Letenské náměstí a vyhnete se všem kopcům na plošině. Všechno ostatní – metro, bus, kolo, chůze – je kompromis mezi přestupy a stoupáním.',
    sections: [
      {
        heading: 'Tramvají (doporučeno)',
        body: 'Tramvaje 1, 8, 12, 25 a 26 zastavují na Letenském náměstí, na východním okraji parku. Ze zastávky je to asi čtyři minuty po rovině na vyhlídkovou terasu. Jízdenku kupte a ozevěte před nástupem – jízda bez platné jízdenky se přitahuje pokutou.',
      },
      {
        heading: 'Metrem',
        body: 'Linka A na Hradčanskou je standardní metro přístup: asi deset minut do kopce Letenskými sady na vyhlídku. Malostranská na téže lince je blíž řece, ale znamená kratší a strmější výstup. Ani od jedné stanice nevede přímá cesta bez schodů.',
      },
      {
        heading: 'Autobusem a na kole',
        body: 'Autobus 131 na Spartu obsluhuje stranu stadionu z Holešovic. Cyklistika funguje skvěle podél řeky a sdílená kola jsou běžná, ale výstup od břehu nahoru na Letnou je místy prudký – v nejhorších stoupáních kolo pojďte.',
      },
      {
        heading: 'Pěšky',
        body: 'Ze Starého Města počítejte s 20–30 minutami přes řeku a nahoru. Z Malé Strany je to 15–20minutový výstup. Z nádraží Holešovice jděte západně podél nábřeží a nahoru muzejní čtvrtí po Kostelní ulici – asi dvacetimetrové stoupání o šest procent, pak rovina.',
      },
      {
        heading: 'Naplánujte si cestu v reálném čase',
        body: 'Praha má přes PID oficiální plánovač jízd a přehled provozních změn. Ověřte ho v den cestování: trasy a zastávky kolem Letné se občas mění kvůli opravám a akcím a pětiminutová kontrola ušetří špatný obrat na Hradčanské.',
      },
    ],
    faq: [
      {
        question: 'Které tramvaje jezdí na Letnou?',
        answer: 'Tramvaje 1, 8, 12, 25 a 26 zastavují na Letenském náměstí, což je nejrovnější přístup k parku.',
      },
      {
        question: 'Dostanu se na Letnou přímo metrem?',
        answer: 'Žádná stanice metra nestojí v parku. Jeďte linkou A na Hradčanskou nebo Malostranskou a jděte nahoru, nebo raději tramvají na Letenské náměstí.',
      },
      {
        question: 'Potřebuji na Letnou jízdenku?',
        answer: 'Park je zdarma, ale tramvaje, metro a autobusy vyžadují oprávněnou jízdenku. Kupte ji před nástupem.',
      },
    ],
    related: ['from-old-town', 'from-prague-airport', 'from-main-station', 'lesser-town-walk', 'parking', 'map'],
    sources: [
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Prague City Tourism – Letná', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  parking: {
    h1: 'Parkování u Letné: zóny, parkoviště a park-and-ride',
    metaTitle: 'Parkování u Letné: Zóny, Parkoviště a P+R',
    metaDescription: 'Kde parkovat u Letenských sad v Praze: rezidentské modré zóny, placená parkoviště, která se plní první, park-and-ride, výluky při akcích a jak oficiálně zkontrolovat ceny.',
    intro: 'Parkování je nejčastější praktická otázka u Letné a upřímná odpověď je krátká: na parkování v ulicích se nespoléhejte. Většina ulic na Letné a v Holešovicích je rezidentská modrá zóna s vymáháním ve všední dny a návštěvnických míst je málo.\n\nTuhle stránku použijte k volbě strategie před jízdou, ne k hledání místa na místě.',
    sections: [
      {
        heading: 'Parkování v ulici: co zóny znamenají',
        body: 'Modré zóny (modré zóny) na Letně a v Holešovicích jsou primárně pro rezidenty a vymáhají se ve všední dny. Návštěvníci mohou používat vyznačená místa s platným parkovacím kotoučem nebo platbou, ale kapacita je malá a místa mizí brzy. Sazby, časové limity a hranice zón nastavuje město a v průběhu roku se mění – vždy čtěte tabule na místě, ne žádný průvodce, včetně tohoto.',
      },
      {
        heading: 'Placená parkoviště',
        list: [
          'Placená parkoviště u stadionu a Letenského náměstí jsou nejbližší volbou, ale v slunečné víkendy se plní rychle',
          'V koncertní, ligový či festivalový den jsou plná dávno před začátkem akce',
          'V největší akční dny počítejte s tím, že v docházkové vzdálenosti nejsou žádná místa',
        ],
      },
      {
        heading: 'Park-and-ride: obvykle rychlejší celkově',
        body: 'Nechte auto na P+R Nádraží Veleslavín nebo P+R Nádraží Holešovice a dokončete cestu metrem linky A nebo tramvají. Obě místa jsou určená k celodennímu parkování a napojují se přímo na linky, které obsluhují Letnou. Pro většinu návštěvníků je to nejméně stresující varianta, zvlášť s batohem nebo dětmi.',
      },
      {
        heading: 'Jak oficiálně zkontrolovat sazby',
        body: 'Praha zveřejňuje mapu parkovacích zón a aktuální sazby přes městský dopravní orgán; tabule v ulici mají vždy poslední slovo. Zkontrolujte obojí před odjezdem a pokud si nejste jistí, zvolte P+R – pokuta v modré zóně stojí mnohem víc než den park-and-ride.',
      },
      {
        heading: 'Akční dny',
        body: 'Velké akce na Letenské pláni přinášejí dočasné výluky a řízení provozu kolem plošiny. V tyto dny pokládejte parkování v okolí za nepoužitelné, použijte P+R a počítejte s plnými tramvemi oběma směry.',
        },
      ],
    faq: [
      {
        question: 'Je u Letné nějaké bezplatné parkování?',
        answer: 'Ne spolehlivě. Většina okolních ulic je rezidentská modrá zóna vymáhaná ve všední dny a málo bezplatných míst se plní brzy. Praktickou odpovědí je obvykle P+R.',
      },
      {
        question: 'Kolik parkování u Letné stojí?',
        answer: 'Sazby placených parkovišť a návštěvnických míst nastavuje město a v roce se mění několikrát. Aktuální cenu zjistěte v oficiálních informacích o parkování v Praze nebo na tabuli na místě.',
      },
      {
        question: 'Kde je nejlepší P+R na Letnou?',
        answer: 'P+R Nádraží Veleslavín nebo P+R Nádraží Holešovice. Obě napojují na metro linky A nebo tramvaje, které dojedou na Letenské náměstí a Hradčanskou.',
      },
      {
        question: 'Můžu na koncert na Letnu zaparkovat?',
        answer: 'Počítejte s tím, že ne. Akční dny přinášejí výluky kolem Letenské pláně a nejbližší parkoviště jsou plná hodiny předem.',
      },
    ],
    related: ['getting-here', 'map', 'events', 'letenska-plan', 'accessibility'],
    sources: [
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Google Maps – Letná Park', url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA' },
    ],
    checked: 'říjen 2026',
  },

  'letenska-plan': {
    h1: 'Letenská pláň: k čemu plochá plocha vedle Letenských sad slouží',
    metaTitle: 'Letenská pláň Vysvětlena: Rozdíl od Letenských sad',
    metaDescription: 'Co je Letenská pláň a čím se liší od Letenských sad: rovná otevřená plocha pro sport, trhy a open-air koncerty a jak jsou obě oblasti spojené pěšky.',
    intro: 'Když hledáte „letenská pláň“, najdete stejný kopec jako u Letenských sad – ale ne stejné místo. Letenské sady jsou terasovitý park podél útesu; Letenská pláň je velká rovná otevřená plocha bezprostředně západně od něj.\n\nVětšina návštěvníků prožívá obojí jako jeden souvislý areál Letná, a přesně proto se jména pletou.',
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
          'Sportovní plochy a skate areál pod Metronomem',
          'Každodenní využití: venčení psů, draci, běh, neoficiální fotbal',
        ],
      },
      {
        heading: 'Jak jsou obě propojeny',
        body: 'Od vyhlídkové zdi jděte západně po levé promenádě a pláň se vám otevře po pravé straně. Terén je rovný, povrch asfalt nebo tráva, takže přechod je snadný oběma směry. Nejbližší zastávka k severnímu okraji pláně je Chotkovy sady (tramvaje 2, 12, 18, 20, 97); metro Hradčanská je z festivalového areálu asi dvanáct minut chůze.',
      },
      {
        heading: 'Co čekat v akční den',
        body: 'Části pláně se uzavřou, tramvaje jedou plné a hluk se nese celým kopcem. Pokud jste přišli pro klidnou vyhlídku, před cestou si ověřte situaci s akcemi – park samotný obvykle zůstane otevřený, atmosfééra ale ne.',
      },
    ],
    faq: [
      {
        question: 'Je Letenská pláň stejná jako Letný park?',
        answer: 'Ne. Letenská pláň je rovná otevřená plocha západně od Letenských sad. Leží vedle sebe na stejném kopci a obvykle se navštěvují společně, ale jsou to oddělené oblasti s různým využitím.',
      },
      {
        question: 'Proč je Letenská pláň známá?',
        answer: 'Je to hlavní pražské místo pro venkovní akce – open-air koncerty, festivaly a trhy – a hostila Stalinův pomník, než byl na podstavci instalován Metronom.',
      },
      {
        question: 'Kde přesně je Letenská pláň?',
        answer: 'Bezprostředně západně od Letenských sad, na letenské plošině v Praze 7, mezi parkem a strahovskou stranou kopce.',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná – praktické informace (areál a zastávky)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'říjen 2026',
  },

  'beer-garden': {
    h1: 'Pivní zahrada na Letné: terasa s pražskou panoramou',
    metaTitle: 'Pivní Zahrada na Letné: Terasa, Sezóna a Co Čekat',
    metaDescription: 'Co čekat v pivní zahradě na Letné: kde leží, výhled, sezónní otevírání, objednávka u pultu a poctivé alternativy, když je zavřená nebo plná.',
    intro: 'Pivní zahrada na Letné je důvod, proč sem mnozí přicházejí večer: velká venkovní terasa kolem Letenského zámečku na východním konci Letenských sad, sdílející stejné jihovýchodové panorama jako vyhlídková zeď.',
    sections: [
      {
        heading: 'Kde je a co dostanete',
        body: 'Zahrada obepíná novorenesanční Letenský zámeček (Letenské sady 341), v jehož přízemí je i restaurace. Sezení je na lavicích pod stromy; výhled vede přes Vltavu na mosty Starého Města. Vstupné se neplatí – u pultu zaplatíte jen to, co si objednáte.',
        list: [
          'Asi pět minut po rovině od Letenského náměstí',
          'Přízemí zámečku je částečně bezbariérové; vyšší patra jen schody',
          'Vedle terasy je dětské hřiště',
        ],
      },
      {
        heading: 'Otevírací doba a sezóna',
        body: 'Provoz je sezónní a závisí na počasí – hrubě od jara do začátku podzimu, v zimě zkráceno nebo zavřeno. Přesné časy určuje provozovatel a v sezóně se mění, takže jakýkoli zveřejněný seznam považujte za orientační a ověřte si ho na místě u provozovatele nebo podle tabulí.',
      },
      {
        heading: 'Praktické tipy',
        list: [
          'Místa s nejlepším výhledem se v teplé víkendy berou první – přijďte před západem',
          'Karta i hotovost jsou obvyklé, ale u kiosků mějte s sebou hotovost',
          'V rušných večerech se stoly sdílejí; je to pivní zahrada, ne restaurace',
          'Odpad odevzdejte do popelnic – trávníky jsou obývákem okolí',
        ],
      },
      {
        heading: 'Alternativy v okolí',
        body: 'Když je zahrada zavřená nebo plná, občerstvení Na Baště poblíž bašty sv. Tomáše má dál v parku venkovní terasu a kiosky podél promenády pokryjí kávu a svačinu. Vyhlídková zeď je pro každého, kdo si chce jen usednout na trávu s vlastním pitím.',
      },
    ],
    faq: [
      {
        question: 'Kde je pivní zahrada na Letné?',
        answer: 'Kolem Letenského zámečku (Letenské sady 341) na východním konci Letenských sad, asi pět minut od zastávky Letenské náměstí.',
      },
      {
        question: 'Je pivní zahrada na Letné v zimě otevřená?',
        answer: 'Obvykle ne, nebo s velmi omezenou dobou. Terasa je sezónní; v chladných měsících se před cestou obraťte na provozovatele.',
      },
      {
        question: 'Stojí vstup do pivní zahrady na Letné něco?',
        answer: 'Ne. Vstup je zdarma a platíte jen za to, co si u pultu objednáte.',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities'],
    sources: [
      { label: 'Letenský zámeček – stránky provozovatele', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  metronome: {
    h1: 'Pražský Metronom na Letné: historie a současnost',
    metaTitle: 'Metronom v Praze (Letná): Historie, Rozměry a Návštěva',
    metaDescription: 'Metronom v Letenských sadech: kinetická plastika z roku 1991 na podstavci Stalinova pomníku, její rozměry, skate areál pod ní a jak se na plošinu dostat.',
    intro: 'Metronom je největší stavbou, jaká kdy na letenském hřebeni stála – a postavil se, aby nahradil ještě větší. Stojí na betonovém podstavci Stalinova pomníka zbořeného v roce 1962 a dnes je to jedna z nejznámějších bezplatných vyhlídek i skate spotů Prahy.',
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
          'Nahoru vedou ze všech stran schody nebo velmi strmé rampy – plošina není bezbariérová',
          'Prostor pod ní je fungující skate spot, takže počítejte s deskami, koly a diváky',
          'Výhled vede na jihozápad podél zatáčky řeky k siluetě Pražského hradu',
          'Nejlepší světlo je v modré hodině, kdy je kyvné rameno nasvícené',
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
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism – Letná', url: 'https://prague.eu/en' },
    ],
    checked: 'říjen 2026',
  },

  'hanavsky-pavilion': {
    h1: 'Hanavský pavilon: litinový vyhled na Letné',
    metaTitle: 'Hanavský Pavilon (Letná): Historie, Terasa a Přístup',
    metaDescription: 'Hanavský pavilon v Letenských sadech: litinová výstavní hala z roku 1891, terasa před ní, jak strmé jsou přístupy a jaké očekávat přístupnosti.',
    intro: 'Hanavský pavilon je jedinou významnější historickou stavbou uvnitř Letenských sad – litinová a betonová výstavní hala z roku 1891, stojící na skalním výběžku v jihozápadním rohu parku, s malou terasou, kterou Prague City Tourism řadí k nejkrásnějším výhledům z letenské strany.',
    sections: [
      {
        heading: 'Stavba',
        body: 'Pavilon vznikal jako výstavní a propagační pavilon Železárny Komárov pro Zemskou jubilejní výstavu 1891. Historicky to byla první pražská stavba z litiny a betonu a její zdobné neobarokní tvary jsou u průmyslového produktu záměrně exotické. Stojí na skalním výběžku na Letenské pláni, trochu stranou od hlavní promenády.',
      },
      {
        heading: 'Terasa',
        body: 'Malá terasa před pavilonem hledí na Staré Město a část Malé Strany. Stromy ji rámují z obou stran, což z ní dělá nejlepší místo na plošině pro komprimované teleobjektivové snímky města – a jedno z nejtišších, protože většina návštěvníků zastaví u hlavní zdi.',
      },
      {
        heading: 'Přístup a stoupání',
        list: [
          'Od Metronomu: dlážděná cesta se zhruba dvojnásobným stoupáním než od muzejského přístupu',
          'Od muzejní strany: asi stometrová dlážděná chodník stoupající zhruba o šest procent',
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
        answer: 'Dlouhá chodníková cesta od muzejní strany stoupá asi o šest procent a je dlážděná, ale k pavilonu samému vedou schody. Přístup od Metronomu je zhruba dvakrát strmější.',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism – Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: 'říjen 2026',
  },

  'walking-route': {
    h1: 'Pěší trasa po Letné: jeden okruh, 3 km, 60–90 minut',
    metaTitle: 'Pěší Trasa po Letné: 3 km Okruh s Vzdálenostmi',
    metaDescription: 'Kompletní pěší trasa po Letenských sadech: start na Letenském náměstí, vyhlídková zeď, Metronom, Hanavský pavilon a pivní zahrada, se vzdálenostmi, stoupáním a zkrácenou variantou.',
    intro: 'Toto je okruh, který funguje pro skoro všechny: přijďte tramvají, přejděte park na vyhlídku, projděte hřeben ke Metronomu, vraťte se kolem pavilonu a zakončete v pivní zahradě. Je to zhruba tři kilometry po parkových cestách a 60–90 minut chůze.\n\nTrasa je převážně rovná. Jediné opravdové stoupání přichází, když začnete u metra Hradčanská místo tramvaje.',
    sections: [
      {
        heading: 'Trasa krok za krokem',
        list: [
          'Start: tramvajová zastávka Letenské náměstí – vstup hlavní alejí (0 min)',
          'Přechod Letenskými sady na vyhlídkovou terasu nad opěrnou zdí (5 min, rovina)',
          'Po hřebeni západně a dolů k plošině Metronomu (10 min)',
          'Návrat spodní cestou kolem Hanavského pavilonu a jeho terasy (5 min)',
          'Zastávka na terase pivní zahrady kolem Letenského zámečku (10 min)',
          'Přechod na Letenskou pláň kvůli širokému otevřenému obzoru (5 min)',
          'Poslední půlhodinu před západem zpátky na vyhlídkové zdi',
          'Cíl: sestoupení do Malé Strany nebo zpátky k tramvaji',
        ],
      },
      {
        heading: 'Vzdálenosti, čas a náročnost',
        body: 'Asi tři kilometry parkových cest, téměř vše zpevněné, s kumulativním stoupáním do padesáti metrů, když přijedete tramvají. Když se nezastavujete, dejte 60 minut, s drinkem 90 a se čekáním na západ slunce klidně celý večer. Hřeben je exponovaný a větrný – i v létě si vemte vrstvu oblečení.',
      },
      {
        heading: 'Zkrácené varianty',
        list: [
          '30 minut: tramvají na Letenské náměstí, rovnou na vyhlídkovou zeď a zpět',
          '60 minut: výše uvedený okruh bez prodloužení na Letenskou pláň',
          'Půl dne: přidejte Národní technické muzeum na Kostelní ulici a kolotoč',
        ],
      },
      {
        heading: 'Povrchy a počasí',
        body: 'Hlavní promenády jsou z asfaltu nebo mozaikové dlažby; některé boční cesty jsou nezpevněné a po dešti zablácené. Celá trasa se dá používat i v zimě, ale exponované úseky jsou chladné a světla ubývá brzy – naplánujte odchod z hřebene před soumrakem.',
      },
    ],
    faq: [
      {
        question: 'Jak dlouhá je pěší trasa po Letné?',
        answer: 'Asi tři kilometry po parkových cestách, včetně zastávek 60–90 minut.',
      },
      {
        question: 'Je chůze po Letné náročná?',
        answer: 'Ne. Pokud přijedete tramvají na Letenské náměstí, je okruh převážně rovný a zpevněný. Jen plošina Metronomu a pavilon zahrnují schody nebo strmé rampy.',
      },
      {
        question: 'Dá se Letná projet s kočárkem?',
        answer: 'Ano, po hlavní promenádě z Letenského náměstí. Plošina Metronomu a některé boční cesty jsou nevhodné – vraťte se spodní trasou.',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka'],
    checked: 'říjen 2026',
  },

  'from-old-town': {
    h1: 'Ze Starého Města do Letenských sad pěšky',
    metaTitle: 'Staré Město na Letnou: Pěší Trasa a Doprava',
    metaDescription: 'Jak se dostat z pražského Starého Města na Letnou: pěší trasa přes řeku a nahoru, jak dlouho trvá a rychlejší alternativy tramvají a metrem.',
    intro: 'Letná leží na levém břehu severně od Starého Města, takže cesta tam znamená přechod Vltavy a výstup asi čtyřiceti metrů. Pěšky je to opravdu příjemných 20–30 minut s výhledem na řeku po celé cestě – a jediný přístup, který ukáže, proč park je právě tam.',
    sections: [
      {
        heading: 'Pěší trasa',
        body: 'Vydejte se ze Starého Města k řece a přejděte po jednom z centrálních mostů – Karlův most je jasná volba, pokud už jste poblíž. Na druhém břehu pokračujte Malou Stranou směrem k hradní straně a pak stoupejte severovýchodně nahoru na plošinu. Poslední výstup ulicemi pod Letnou je spíš setrvačný než strmý a vyjdete u pivní zahrady na východním konci parku.',
        list: [
          'Vzdálenost: zhruba 2,5 km',
          'Čas: 20–30 minut běžným tempem, se zastávkami víc',
          'Výstup: asi 40 m od hladiny na terasu',
          'Povrch: městské ulice a schody – pohodlná obuv, ne podpatky',
        ],
      },
      {
        heading: 'Dopravní alternativy',
        body: 'Pokud nechcete chodit, jeďte metrem linky A ze Staroměstské nebo Můstku na Hradčanskou či Malostranskou a pojďte nahoru, nebo tramvají na Letenské náměstí. Aktuální trasu si v den cesty ověřte v plánovači PID – zastávky ve Starém Městě se kvůli opravám často mění.',
      },
      {
        heading: 'Načasování chůze',
        body: 'Nejlepší verzí této chůze je pozdní odpoledne: přejděte most, dokud je ještě dobré světlo, vystoupejte ve stínu ulic a na terasu přijďte na poslední hodinu před západem. V zimě vyjděte dřív – světlo zmizí, ještě když stoupáte.',
      },
      {
        heading: 'Spojení s hradem',
        body: 'Chůze Malou Stranou vás přivede na hradní stranu kopce, takže se do stejného odpoledne snadno přidají Pražský hrad nebo hradní zahrady. Pokud chcete pokračovat pěšky tímto směrem, podívejte se na samostatný průvodce spojením Letna–hrad.',
      },
    ],
    faq: [
      {
        question: 'Jak daleko je ze Starého Města na Letnou?',
        answer: 'Asi 2,5 kilometru – 20–30 minut chůze přes řeku a nahoru na plošinu.',
      },
      {
        question: 'Jaká je nejrychlejší cesta ze Starého Města na Letnou?',
        answer: 'Metro linky A ze Staroměstské nebo Můstku na Hradčanskou a pak deset minut nahoru; nebo tramvají na Letenské náměstí.',
      },
      {
        question: 'Dá se z Karlova mostu dojít na Letnou?',
        answer: 'Ano. Přejděte Karlův most, pokračujte Malou Stranou a stoupejte severovýchodně na plošinu – dejte tomu asi 30 minut.',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Prague City Tourism – Karlův most', url: 'https://prague.eu/cs/objekt/mista/93/karluv-most' },
    ],
    checked: 'říjen 2026',
  },

  accessibility: {
    h1: 'Letná bez bariér: průvodce bez schodů',
    metaTitle: 'Bezbariérová Letná: Trasa, Stoupání a WC',
    metaDescription: 'Praktický bezbariérový průvodce Letenskými sady na základě trasy Prague City Tourism: povrchy, dvě stoupání, zastávky, toalety a co bez schodů není.',
    intro: 'Letná je kopec nad Vltavou, ale oficiální bezbariérová trasa Prague City Tourism ukazuje, že plošina samotná je prakticky rovná. Určená trasa měří 2,9 km, je hodnocená jako lehká až střední a záleží jen na dvou stoupáních.\n\nTahle stránka tuto trasu shrnuje a doplňuje praktické detaily, na kterých záleží pro invalidní vozíky, kočárky a kohokoli, kdo se vyhýbá schodům.',
    sections: [
      {
        heading: 'Bezbariérová trasa',
        body: 'Trasa vede z Letenského náměstí ulicí Ovencká ke dvěma muzeům, nahoru do Letenských sad, po promenádě kolem Letenského zámečku a pivní zahrady, pod Metronom, k prostoru Hanavského pavilonu a pak zpátky podél mariánských opevnění na Letenské náměstí. Celkem 2,9 km, lehká až střední.',
        list: [
          'Povrchy širokých chodníků: asfalt nebo mozaiková dlažba',
          'Jen dvě stoupání: zhruba 20 metrů, 6% z Kostelní ulice do parku, a cesta pod Metronomem',
          'Tramvajová zastávka Letenské náměstí je v obou směrech částečně bezbariérová',
        ],
      },
      {
        heading: 'Dvě stoupání podrobněji',
        body: 'Výstup z Kostelní ulice (oproti Národnímu technickému muzeu) stoupá do parku na zhruba dvaceti metrech asi o šest procent – některé vozíky mohou potřebovat asistování. Cesta pod Metronomem je těžší: nahoru na plošinu vedou ze všech stran schody nebo velmi strmá rampa, takže Metronom plánujte sledovat zespoda, ne výstupem.',
      },
      {
        heading: 'Doprava a příchod',
        body: 'Přijeďte tramvají na Letenské náměstí: odtud je cesta na vyhlídkovou terasu bez schodů a téměř rovná. Metro přístupy na Hradčanské a Malostranské oba zahrnují výstup, který na přímé cestě bezbariérový není. V tramvaji je historický vídeňský přístřešek na Letenském náměstí v obou směrech částečně bezbariérový.',
      },
      {
        heading: 'Toalety a zázemí',
        body: 'Veřejná toaleta v Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová: kamenná chodníková plocha se značnými spárami, kabina široká 157 cm, skládací a pevná madla. Restaurace v Letenském zámečku má částečně bezbariérové přízemí a přístupnou zahradu, vyšší patra jen po schodech.',
      },
      {
        heading: 'Co bezbariérové není',
        list: [
          'Plošina Metronomu – ze všech stran schody nebo velmi strmé rampy',
          'Hanavský pavilon samotný – k budově vede systém schodů',
          'Některé nezpevněné boční cesty, po dešti navíc zablácené',
          'Horní patra Letenského zámečku – jen schodiště',
        ],
      },
    ],
    faq: [
      {
        question: 'Jsou Letenské sady bezbariérové?',
        answer: 'Do velké míry ano, pokud přijedete tramvají na Letenské náměstí. Oficiální bezbariérová trasa měří 2,9 km, je převážně rovná a se dvěma stoupáními: u muzeí a pod Metronomem.',
      },
      {
        question: 'Která část Letny není bez schodů?',
        answer: 'Plošina Metronomu (ze všech stran schody nebo velmi strmé rampy), budova Hanavského pavilonu a horní patra Letenského zámečku.',
      },
      {
        question: 'Je na Letně bezbariérová toaleta?',
        answer: 'Veřejná toaleta v Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová, s kabinou širokou 157 cm a madly.',
      },
    ],
    related: ['map', 'getting-here', 'with-kids', 'facilities', 'walking-route'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
  },

  'opening-hours-fees': {
    h1: 'Otevírací doba a vstupné na Letně, rozdělené podle zařízení',
    metaTitle: 'Otevírací Doba a Vstupné na Letně (2026)',
    metaDescription: 'Co je na Letně zdarma a co ne: park a vyhlídky jsou otevřené 24 hodin zdarma, pivní zahrada, kolotoč a muzea mají vlastní časy a jízdné.',
    intro: 'Letná není jedno místo s jednou otevírací dobou a pochopit to před návštěvou je nejužitečnější. Park se nikdy nezavírá a nikdy nic nestojí; věci na něm a kolem něj mají každý svého provozovatele, časy a ceny.',
    sections: [
      {
        heading: 'Park a vyhlídky',
        body: 'Letenské sady a Letenská pláň jsou veřejná městská zeleň: otevřeno 24 hodin denně, každý den, celoročně, zdarma. Terasa, promenády ani otevřená pláň nemají bránu, zavírací dobu ani vstupné.',
      },
      {
        heading: 'Věci, které časy a ceny mají',
        list: [
          'Pivní zahrada na Letné – sezónní terasa, bez vstupného, platíte za objednávku',
          'Letenský kolotoč – provoz v sezóně (2026: 1. 5. až 28. 9.) v pátek, sobotu, neděli a svátky; jedna jízda 120 Kč, lístky jen na místě',
          'Národní technické muzeum – za vstupné, obvykle zavřeno v pondělí; aktuální časy na ntm.cz',
          'Národní zemědělské muzeum – za vstupné, viz nzm.cz',
          'Restaurace Praha (pavilon Expo 58) – restaurace a galerie s vlastními časy',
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
        answer: 'Vstup do parku ano. Platíte jen za to, co spotřebujete – pivní zahrada, kolotoč, muzea a akce jsou samostatné placená zařízení.',
      },
      {
        question: 'Kdy je Letenský kolotoč v provozu?',
        answer: 'V sezóně 2026 od 1. 5. do 28. 9., v pátek, sobotu, neděli a svátky. Jedna jízda stojí 120 Kč a koupí se jen na místě.',
      },
      {
        question: 'Je na Letně v noci něco otevřeno?',
        answer: 'Park ano a terasa je oblíbené noční místo. Pivní zahrada, kolotoč a muzea jsou denní zařízení.',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events'],
    sources: [
      { label: 'NTM – Letenský kolotoč (časy a jízdné)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM – otevírací doba', url: 'https://www.ntm.cz/' },
    ],
    checked: 'říjen 2026',
  },

  facilities: {
    h1: 'Zařízení na Letné: toalety, voda, hřiště a popelnice',
    metaTitle: 'Zařízení na Letné: Toalety, Voda, Hřiště a Popelnice',
    metaDescription: 'Kde jsou u Letenských sad toalety, hřiště, občerstvení a popelnice, co je sezónní a co si s sebou vzít.',
    intro: 'Letná je městský park, ne řízená atrakce, takže zařízení jsou omezená a zčásti sezónní. Poctivé shrnutí: toalety a občerstvení jsou na dvou místech, hřiště je výborné a jinak moc nic – vodu si vezměte a odpad si odneste.',
    sections: [
      {
        heading: 'Toalety',
        body: 'Veřejná toaleta v občerstvení Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová (kabina asi 157 cm široká, skládací a pevná madla). Pivní zahrada a restaurace v zámečku mají vlastní zákaznické zázemí. S toaletami jinde na plošině nepočítejte, zvlášť v zimě.',
      },
      {
        heading: 'Pitná voda',
        body: 'V parku není spolehlivá síť pítek. V létě si vezměte vodu, zvlášště když půjde celý okruh nebo s dětmi, a doplňte ji v muzejní kavárně nebo zpátky ve městě.',
      },
      {
        heading: 'Hřiště',
        body: 'U křižovatky u bašty sv. Tomáše, podél rovné asfaltové silnice, je velké nápadité hřiště – vítaná zastávka pro rodiny na bezbariérové trase. Menší hřiště stojí vedle pivní zahrady kolem Letenského zámečku.',
      },
      {
        heading: 'Občerstvení a popelnice',
        list: [
          'Na Baště – občerstvení s venkovní terasou poblíž bašty sv. Tomáše',
          'Pivní zahrada a restaurace zámečku na východním konci parku',
          'Kiosky podél hlavní promenády, většinou sezónní',
          'Popelnice jsou v rušných bodech; v klidných časech si odpad vyneste',
        ],
      },
      {
        heading: 'Co si vzít',
        body: 'Vodu, vrstvu na vítr na hřebeni a malé sáček na odpad. V zimě svítilnu – osvětlení alejí je spíše střední a na bočních cestách je park opravdu tmavý.',
      },
    ],
    faq: [
      {
        question: 'Jsou na Letně toalety?',
        answer: 'Ano – veřejná toaleta v Na Baště poblíž bašty sv. Tomáše je částečně bezbariérová a pivní zahrada a restaurace zámečku mají zákaznické zázemí.',
      },
      {
        question: 'Je na Letně pitná voda?',
        answer: 'Ne spolehlivě. Vezměte si vodu, zvlášť v létě, a doplňte ji v muzejní oblasti nebo zpátky ve městě.',
      },
      {
        question: 'Je na Letně hřiště?',
        answer: 'Ano. Velké hřiště je u bašty sv. Tomáše a menší vedle pivní zahrady kolem Letenského zámečku.',
      },
    ],
    related: ['accessibility', 'with-kids', 'picnic', 'map', 'opening-hours-fees'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  'with-kids': {
    h1: 'Letná s dětmi: hřiště, kočárky a tempo',
    metaTitle: 'Letná s Dětmi: Hřiště, Kočárky a Tipy',
    metaDescription: 'Návštěva Letenských sad s dětmi: dvě hřiště, trasa vhodná pro kočárek, kolotoč, toalety a jak rozvrhnout rodinné odpoledne.',
    intro: 'Letná s dětmi funguje, protože je otevřená, na správných místech rovná a zdarma. Klíč je použít východní konec parku – hřiště, terasu pivní zahrady a kolotoč – a s kočárkem přeskočit plošinu Metronomu.',
    sections: [
      {
        heading: 'Rodinný okruh',
        body: 'Přijeďte tramvají na Letenské náměstí, jděte na hřiště u bašty sv. Tomáše na první vypumpování energie, pokračujte k pivní zahradě kolem Letenského zámečku na drink a druhé hřiště a pak vyjděte na otevřenou trávu Letenské pláně pro běhání. Celý tento okruh je rovný a zpevněný.',
        list: [
          'Vzdálenost: asi 2 km při celém okruhu',
          'Povrch: asfalt a mozaiková dlažba, na této trase žádné schody',
          'Toalety: v Na Baště (částečně bezbariérové) a v restauraci zámečku',
        ],
      },
      {
        heading: 'S kočárkem ano i ne',
        body: 'Promenáda z Letenského náměstí na vyhlídkovou zeď je bez schodů a rovná, takže pro kočárky i invalidní vozíky je v pořádku. Plošina Metronomu zahrnuje ze všech stran schody nebo velmi strmé rampy a některé boční cesty jsou nezpevněné a po dešti zablácené. Když tlačíte, vraťte se spodní trasou.',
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
        answer: 'Ano. Dvě hřiště, otevřená tráva pro běhání, sezónní kolotoč a rovná zpevněná trasa od zastávky Letenské náměstí.',
      },
      {
        question: 'Můžu s kočárkem na letenskou vyhlídku?',
        answer: 'Ano, z Letenského náměstí je trasa bez schodů. Vyhněte se plošině Metronomu, kam vedou ze všech stran schody nebo strmé rampy.',
      },
      {
        question: 'Kdy je Letenský kolotoč v provozu?',
        answer: 'V sezóně 2026 od 1. 5. do 28. 9., v pátek, sobotu, neděli a svátky; 120 Kč za jízdu, zaplacení na místě.',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'NTM – Letenský kolotoč', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  picnic: {
    h1: 'Piknik na Letně: kde se rozložit a co vědět',
    metaTitle: 'Piknik na Letně: Nejlepší Trávníky, Pravidla a Zásoby',
    metaDescription: 'Jak piknikovat v Letenských sadech: nejlepší trávníky, místní pravidla pro grilování a alkohol, odpad a kde koupit zásoby.',
    intro: 'Piknik na trávě je to, k čemu Letná je – přinejmenším pro Pražany. V teplý večer se trávníky plní dekami a nikomu to nevadí, dokud dodržíte základní pravidla.\n\nTahle stránka řeší, kde se posadit, co je vlastně dovolené a jak to udělat, aniž byste se stali tím, na koho si každy stěžuje.',
    sections: [
      {
        heading: 'Kde se rozložit',
        list: [
          'Trávníky kolem promenády ve středu parku – nejblíž vyhlídkové zdi',
          'Otevřená tráva Letenské pláně – víc prostoru, víc větru, ve všední dny míň lidí',
          'Terasovitá oblast kolem Letenského zámečku – blízko hřiště a pivní zahrady',
          'Vyhněte se sportovním plochám a skate areálu pod Metronomem',
        ],
      },
      {
        heading: 'Pravidla a etiketa',
        body: 'Letenské sady jsou městská zeleň, takže platí běžná pravidla parku: žádné grilování ani otevřený oheň, žádné sklo na trávnících, kde to tabule zakazují, psi na vodítku tam, kde se to vyžaduje, a žádné poškozování stromů a trávníků. Hudbu si držte u sebe – celý kopec vás slyší. Místní zvyk je odnést každý kus odpadu nebo ho dát do nejbližší popelnice.',
      },
      {
        heading: 'Zásoby',
        body: 'Na plošině není žádný supermarket. Jídlo a pití si kupte před výstupem – obchody kolem Letenského náměstí a v Holešovicích jsou praktickou volbou – a vodu si vezměte, protože pítka v parku nejsou spolehlivá. Kiosky a pivní zahrada pokryjí základ, když na něco zapomenete.',
      },
      {
        heading: 'Načasování',
        body: 'Pozdní odpoledne je sladký bod: jednodenní návštěvníci jsou pryč, světlo je dobré a můžete zůstat na západ slunce. V teplé víkendy se nejlepší místa u zdi berou brzy, takže přijďte před 17:00 nebo vyrazte na Letenskou pláň kvůli prostoru.',
      },
    ],
    faq: [
      {
        question: 'Dá se na Letně piknikovat?',
        answer: 'Ano – piknik na trávnících je jedním z hlavních využití parku. Jen žádné grilování ani otevřený oheň a odpad si odneste.',
      },
      {
        question: 'Kde je nejlepší místo na piknik na Letné?',
        answer: 'Trávníky podél střední promenády kvůli výhledu, nebo otevřená tráva Letenské pláně, když chcete víc prostoru a míň lidí.',
      },
      {
        question: 'Jsou u Letny obchody na piknikové zásoby?',
        answer: 'Na plošině ne. Nakupujte kolem Letenského náměstí nebo v Holešovicích před výstupem a vezměte si vodu.',
      },
    ],
    related: ['facilities', 'with-kids', 'viewpoints', 'seasons', 'letenska-plan'],
    checked: 'říjen 2026',
  },

  running: {
    h1: 'Běh na Letně: trasy, povrchy a stoupání',
    metaTitle: 'Běh na Letně: Okruhy, Vzdálenosti a Povrchy',
    metaDescription: 'Kde běhat kolem Letenských sad: rovný okruh po hřebeni, vzdálenosti a povrchy, výstup z Hradčanské a jak sdílet cesty s chodci a skejťáky.',
    intro: 'Letná je spíš funkční běžecké místo pro Pražany než vyhrazený běžecký park: rovné cesty podél hřebene, promenády a otevřená pláň dávají kompaktní okruh s výhledem a když přijedete tramvají, stoupání jsou mírná.',
    sections: [
      {
        heading: 'Standardní okruh',
        body: 'Z Letenského náměstí přejděte park na vyhlídkovou zeď, běžte západně po hřebeni ke Metronomu a vraťte se spodní cestou. To je zhruba 3 km, převážně zpevněné, s kumulovaným stoupáním do 50 m. Prodloužení na Letenskou pláň přidává delší a prázdnější kolo.',
        list: [
          'Krátká verze: 2 km – vyhlídková zeď tam a zpět',
          'Standardní okruh: 3 km – hřeben, Metronom, pavilon, návrat',
          'Dlouhá verze: 5 km+ – přidejte Letenskou pláň a ulice muzejní čtvrti',
        ],
      },
      {
        heading: 'Povrchy a stoupání',
        body: 'Hlavní promenády jsou z asfaltu nebo mozaikové dlažby a sedí do nich běžecké boty. Boční cesty jsou místy nezpevněné a po dešti zablácené. Jediné strmé úseky jsou výstup od metra Hradčanská, použijete-li ho jako start, a rampy pod Metronomem.',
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
        answer: 'Ano. Cesty po hřebeni a promenády jsou veřejné a otevřené 24 hodin; standardní okruh měří asi 3 km a je převážně zpevněný.',
      },
      {
        question: 'Je Letná dobrá na běh?',
        answer: 'Na lehký, zajímavý běh ano – rovné cesty, zpevněný povrch a výhled – ne na strukturované tratě.',
      },
      {
        question: 'Kam si dám vodu nebo batoh při běhu na Letné?',
        answer: 'Není tu žádný úschovna. Jeďte na lehko, nebo využijte obchody a kavárny kolem Letenského náměstí před a po.',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here'],
    checked: 'říjen 2026',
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
        body: 'Výstup od řeky na terasu je místy prudký a dlážděná chodnice z Kostelní ulice (oproti Národnímu technickému muzeu) stoupá asi o šest procent na zhruba dvaceti metrech. Většina lidí kolo v nejhorších stoupáních vede, zvlášť když je kolem provoz.',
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
        answer: 'Od řeky asi čtyřicet metrů, místy prudké; dlážděná chodnice z Kostelní ulice stoupá asi o šest procent na dvaceti metrech.',
      },
      {
        question: 'Jsou u Letny sdílená kola?',
        answer: 'Ano, sdílená kola fungují po celé centrální Praze a po nábřežních trasách. Případné parkovací zóny u Letenského náměstí si před dokončením jízdy ověřte v mapě provozovatele.',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka'],
    checked: 'říjen 2026',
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
        body: 'Jděte po hřebeni západně od vyhlídkové zdi, nebo přístup od Letenské pláně. Nahoru na plošinu Metronomu vedou ze všech stran schody nebo velmi strmá rampa, ale skate areál samotný je v úrovni terénu a dosažitelný po ploché cestě pod ním.',
      },
      {
        heading: 'Etiketa sledování',
        body: 'Držte se okrajů prostoru a mimo linky, kterými jezdci projíždějí. Nestůjte pod rampami a nesedejte na překážky. Fotit je v pořádku z perimetru, ale když se blíží jízda, ustupte. Spot je sdílený veřejný prostor a funguje proto, že návštěvníci nestojí v cestě.',
      },
    ],
    faq: [
      {
        question: 'Kde je letenský skate spot?',
        answer: 'Přímo pod Metronomem, na přístupu k podstavci bývalého Stalinova pomníku na západním konci Letenských sad.',
      },
      {
        question: 'Můžou na Letně skejťat i začátečníci?',
        answer: 'Spot používají začátečníci i profesionálé, ale je rušný – pokud se učíte, přijďte na pracovní den brzy.',
      },
      {
        question: 'Můžou návštěvníci skejťáky sledovat?',
        answer: 'Ano, z perimetru. Držte se mimo rampy a jízdní linky, zvlášť když právě někdo jede.',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  photography: {
    h1: 'Fotografování na Letné: pozice, objektivy a světlo',
    metaTitle: 'Fotografie na Letné: Místa, Objektivy a Nejlepší Světlo',
    metaDescription: 'Kde fotit v Letenských sadech: zeď, terasa pavilonu, Metronom a pláň, s volbou objektivu, směrem světla a poctivými poznámkami o dronech a davech.',
    intro: 'Letná je spíš široké panorama než vertikála: fotíte napříč řekou do města. To znamená, že užitečné vybavení je standardní zoom a krátký teleobjektiv a užitečná dovednost je vybrat pro dané světlo správnou část hřebene.',
    sections: [
      {
        heading: 'Pozice',
        list: [
          'Hlavní vyhlídková zeď – klasický rámeček: mosty přes Vltavu a věže Starého Města, hrad dál na jihu',
          'Terasa Hanavského pavilonu – stromy snímek rámují; nejlepší pro komprimované teleobjektivy',
          'Plošina Metronomu – kinetická plastika proti obzoru; po setmění rozostřené rameno',
          'Terasa pivní zahrady – stoly v popředí, užitečné, když je hlavní zeď plná',
          'Okraj Letenské pláně – široký prázdný obzor nad střechou stadionu',
        ],
      },
      {
        heading: 'Objektivy a nastavení',
        body: '24–70 mm pokryje skupinu mostů; krátký teleobjektiv (70–135 mm) izoluje hrad a komprimuje zatáčku řeky. Pro Metronom po setmění stačí závěrka kolem sekundy nebo déle, aby se rameno změnilo v oblouk – použijte stativ nebo se opřete o zábradlí. Ráno dává nejčistší vzduch a nejmíň lidí.',
      },
      {
        heading: 'Směr světla',
        body: 'Terasy směřují na jihovýchod, takže město se rozsvítí ráno a mosty jsou při západu protislunečně. Na jaře a na podzim slunce zapadá směrem k hradu, ve vrcholu léta zapadá za vámi. V horkých odpoledních hodinách se hromadí mlha, která zjemňuje vzdálený hrad – nejsoustředěnější je čas brzy ráno.',
      },
      {
        heading: 'Drony a etiketa',
        body: 'Park leží v řízeném vzdušném prostoru centra města, takže tu drony nelétají. Při focení lidí dodržujte odstup – trávníky jsou místo, kde místní tráví večery, ne filmové platoviště.',
      },
    ],
    faq: [
      {
        question: 'Kde se na Letné nejlépe fotí?',
        answer: 'Na hlavní vyhlídkové zdi je klasické panorama a na terase Hanavského pavilonu najdete tišší, stromovou verzi téhož výhledu.',
      },
      {
        question: 'Dá se na Letné létat s dronem?',
        answer: 'Ne. Park leží v řízeném vzdušném prostoru centra Prahy a létání dronů není povoleno.',
      },
      {
        question: 'Jaký objektiv je na Letnou nejlepší?',
        answer: 'Standardní zoom (24–70 mm) na panorama a krátký teleobjektiv (70–135 mm) na izolaci hradu a kompresi zatáčky řeky.',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion'],
    checked: 'říjen 2026',
  },

  'at-night': {
    h1: 'Letná v noci: osvětlené cesty, východy a cesta domů',
    metaTitle: 'Letná v Noci: Osvětlené Trasy, Bezpečnost a Doprava',
    metaDescription: 'Návštěva Letenských sad po setmění: které cesty jsou osvětlené, jak vypadají Metronom a panorama v noci, jak se dostat zpět k tramvaji a rozumné opatření.',
    intro: 'Letná je jednou z mála pražských vyhlídek, které se dají po setmění vážně použít – zdarma, otevřené a plné místních. Protihodnotou je, že osvětlení alejí je spíš střední než silné a park se po opuštění hlavní promenády rychle zatmívá.',
    sections: [
      {
        heading: 'Jak to vypadá',
        body: 'Po soumraku se na druhém břehu rozsvítí město a mosty se stanou předmětem, ne rámem. V modré hodině je Metronom nasvícený a v dlouhé expozici se kyvné rameno čte jako pruh. Později je z levé promenády vidět horizont s komplexem Pankrác.',
      },
      {
        heading: 'Které cesty jsou osvětlené',
        list: [
          'Hlavní promenáda z Letenského náměstí na vyhlídkovou zeď – osvětlená, rušná, ta pravá',
          'Cesta po hřebeni ke Metronomu – střední osvětlení, míň lidí',
          'Boční cesty a nezpevněné zkratky – temné; v noci se jim vyhněte',
          'Letenská pláň – otevřená a exponovaná, téměř bez osvětlení',
        ],
      },
      {
        heading: 'Cesta domů',
        body: 'Vraťte se po hlavní promenádě na Letenské náměstí a jeďte tramvají. Noční spoje jezdí, ale frekvence klesá – než se na ně spolehnete, ověřte si je v plánovači PID a mějte jako zálohu pěší cestu do centra (20–30 minut).',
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
        answer: 'Pěšky na Letenské náměstí a tramvají (linky 1, 8, 12, 25, 26). Noční frekvence klesá, poslední spojení si ověřte v PID.',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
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
          'Velká pivní zahrada – sezónní, bez vstupného, platíte za objednávku',
          'Dětské hřiště vedle terasy',
          'Budova je také oblíbeným místem pro svatby a soukromé akce',
        ],
      },
      {
        heading: 'Návštěva',
        body: 'Zámeček stojí na adrese Letenské sady 341, asi pět minut po rovině od zastávky Letenské náměstí. Areál je veřejný a zdarma; jen vstup do restaurace nebo účast na akci znamená provozovatele. Aktuální otevírací dobu, která se mění se sezónou i soukromými rezervacemi, si ověřte na stránkách provozovatele.',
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
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček – stránky provozovatele', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism – Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: 'říjen 2026',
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
        body: 'Stojí v Letenských sadech na levé straně dlážděné chodníku, který stoupá z Kostelní ulice naproti muzeu – zhruba dvacetimetrové stoupání asi o šest procent. Když přijedete tramvají na Letenské náměstí, jděte na jih přes vyhlídku a pak kolem parku.',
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
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'NTM – Letenský kolotoč (sezóna, dny, cena)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism – The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: 'říjen 2026',
  },

  'expo-58': {
    h1: 'Expo 58 na Letné: pavilon, který tu zůstal',
    metaTitle: 'Pavilon Expo 58 (Letná): Bruselská Stavba ze Skla a Oceli',
    metaDescription: 'Pavilon Expo 58 na Letně: bruselská oceněná skleněně-ocelová stavba z roku 1958, rozebraná a v Praze znovu postavená v roce 1959, dnes restaurace a galerie.',
    intro: 'Na letenské straně řeky stojí jeden z nejvýznamnějších kousků české architektury 50. let: československý pavilon ze Světové výstavy Expo 58 v Bruselu, vítěz hlaví ceny veletrhu, po výstavě rozebraný a přestavěný právě tady.',
    sections: [
      {
        heading: 'Co v Bruselu vyhrálo',
        body: 'Na Expo 58 v Bruselu – prvním Světovém veletrhu po druhé světové válce – byl československý pavilon tím, na co se všichni dívali. Návrh Františka Cubra, Josefa Hrubého a Zdeňka Pokorného, jeho skleněně-ocelová restaurace získala grand prix (Zlatou hvězdu) a dalších víc než tucet ocenění a se zhruba šesti miliony návštěvníků patřila k nejnavštěvovanějším pavilonům veletrhu. Stala se symbolem návratu československé architektury do mezinárodní modernity.',
      },
      {
        heading: 'Z Bruselu na Letnou',
        body: 'Pavilon byl navržen tak, aby se dal rozebrat. Po veletrhu byl převezen do Prahy a znovu postaven na Letné, kde stojí dodnes – neofunkcionalistická konstrukce ze skla a oceli ve dvou úrovních, s průhlednými stěnami otevírajícími výhledy k řece a městu. Pod ním se při rekonstrukci objevil renesanční sklep ze šestnáctého století, který je dnes částečně přístupný.',
      },
      {
        heading: 'K čemu dnes slouží',
        body: 'Budova a okolí dnes hostí restauraci a galerii – Restaurace Praha Expo 58 – s rotujícími výstavami českých i mezinárodních umělců, spolu s dalším využitím v komplexu pavilonu. Přístup do interiéru se mění podle programu restaurace a výstav, takže pokud jedete konkrétně kvůli galerii, ověřte si ji před cestou.',
      },
      {
        heading: 'Návštěva',
        body: 'Pavilon stojí na adrese Letenské sady 80, na letenské straně pod vlastním parkem – snadná chůze z vyhlídky, pokud už jste na plošině, nebo od holešovického nábřeží. Přirozeně se kombinuje s Národním technickým muzeem a muzejní čtvrtí na Kostelní ulici.',
      },
    ],
    faq: [
      {
        question: 'Co je stavba Expo 58 v Praze?',
        answer: 'Československý pavilon ze Světové výstavy Expo 58 v Bruselu – skleněně-ocelová stavba, která na veletrhu získala hlaví cenu a po výstavě byla přestavěna na Letně.',
      },
      {
        question: 'Dá se pavilon Expo 58 navštívit?',
        answer: 'V budově je restaurace a galerie (Restaurace Praha Expo 58). Přístup do interiéru závisí na aktuálním programu restaurace a výstav – před cestou si ho ověřte.',
      },
      {
        question: 'Kde pavilon Expo 58 stojí?',
        answer: 'Na adrese Letenské sady 80, na letenské straně řeky, kousek od Letenských sad a muzejní čtvrti.',
      },
    ],
    related: ['history', 'national-technical-museum', 'letna-carousel', 'walking-route', 'getting-here'],
    sources: [
      { label: 'VisitCzechia – Expo 1958 Pavilion', url: 'https://www.visitczechia.com/en-us/things-to-do/places/landmarks/urban-architecture/c-prague-expo58-pavilion' },
      { label: 'Mapa památek – Pavilon Expo 58', url: 'https://mapamatky.cz/en/seznam-mapamatek/pavilon-expo-58-2/' },
    ],
    checked: 'říjen 2026',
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
        body: 'Z Kostelní ulice naproti muzeu stoupá dlážděná chodnice do Letenských sad na zhruba dvaceti metrech asi o šest procent – stejné stoupání jako na městské bezbariérové trase. Nahoře je to pár minut na vyhlídkovou zeď a asi deset až patnáct minut západně ke Metronomu.',
      },
      {
        heading: 'Reálný půl dne',
        list: [
          'Příjezd metrem A na Hradčanskou nebo tramvají na Letenské náměstí',
          'Nejprve muzeum, v brzkém odpoledni (dejte 2 hodiny)',
          'Výstup do Letenských sad a chůze po hřebeni ke Metronomu',
          'Pivní zahrada nebo piknik, dokud je dobré světlo',
          'Zůstaňte na západ slunce na vyhlídkové zdi',
        ],
      },
    ],
    faq: [
      {
        question: 'Je Národní technické muzeum blízko Letné?',
        answer: 'Ano – stojí přímo před parkem na Kostelní ulici a spojuje ho s ním dlážděná chodnice, která stoupá asi dvacet metrů do Letenských sad.',
      },
      {
        question: 'Je Národní technické muzeum v pondělí zavřené?',
        answer: 'Hlavní budova je v pondělí zavřená. Aktuální otevírací dobu a ceny vstupenek najdete na ntm.cz.',
      },
      {
        question: 'Dá se muzeum a Letná zažít za jeden den?',
        answer: 'Pohodlně. Dvě hodiny v muzeu plus chůze po hřebeni a západ slunce dávají přirozený půl dne.',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'NTM – oficiální stránky', url: 'https://www.ntm.cz/' },
      { label: 'Prague City Tourism – National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: 'říjen 2026',
  },

  'national-agricultural-museum': {
    h1: 'Národní zemědělské muzeum vedle Letné',
    metaTitle: 'Národní Zemědělské Muzeum (Letná): Průvodce',
    metaDescription: 'Národní zemědělské muzeum na Kostelní ulici, vedle Národního technického muzea a Letné: funkcionalistická budova, střešní terasa a jak navštívit.',
    intro: 'Národní zemědělské muzeum je tišší dvojče Národního technického muzea vedle: stejný funkcionalistický architekt ze 30. let, stejná letenská adresa, zlomek návštěvníků – a střešní terasa s jedním z nejlepších výhledů v čtvrti.',
    sections: [
      {
        heading: 'Budova a sbírka',
        body: 'Muzeum zaujímá funkcionalistickou budovu z druhé poloviny 30. let od architekta Milana Babušky – stejného jako jeho technické dvojče naproti. Expozice pokrývají zemědělství, lesnictví, potravinářství a venkovský život v českých zemích, se solidní sbírkou strojů a pro zájemce o venkov opravdu užitečnou sítí poboček.',
      },
      {
        heading: 'Střešní terasa',
        body: 'Na rozdíl od technického dvojčete nemá zemědělské muzeum pěknou kavárnu – má ale něco lepšího: prostornou, částečně travnatou střešní terasu s působivými výhledy na město, dosažitelnou výtahem. Je to jedna z nejméně navštěvovaných vyhlídek na celém letenském svahu a je bezbariérová.',
      },
      {
        heading: 'Přístup',
        body: 'K hlavnímu vchodu vede přístupové schodiště s čtyřdílnou rampou a ze zadní strany budovy je druhé upravené vstupové místo se svislou plošinou. Dva výtahy spojují sklep se střešní terasou a k dispozici jsou upravené toalety – jde o jednu z bezbariérovějších muzejních budův v Praze.',
      },
      {
        heading: 'Spojení s Letnou',
        body: 'Muzeum stojí na Kostelní ulici, pár kroků od Národního technického muzea a přímo pod dlážděnou chodnicí, která stoupá do Letenských sad. Hodina tady plus okruh po hřebenu dávají pohodlný, neuspěchaný půl dne.',
      },
    ],
    faq: [
      {
        question: 'Co je v Národním zemědělském muzeu?',
        answer: 'Expozice o zemědělství, lesnictví, potravinářství a venkovském životě v českých zemích, ve funkcionalistické budově Milana Babušky z 30. let na Kostelní ulici, vedle Národního technického muzea.',
      },
      {
        question: 'Má zemědělské muzeum vyhlídku?',
        answer: 'Ano – prostornou, částečně travnatou střešní terasu se širokými výhledy na město, dosažitelnou výtahem. Patří k nejméně navštěvovaným vyhlídkám na letenském svahu.',
      },
      {
        question: 'Je Národní zemědělské muzeum bezbariérové?',
        answer: 'Do velké míry ano: ramponatý přístup, druhé upravené vstupní místo s plošinou, výtahy na střešní terasu a upravené toalety.',
      },
    ],
    related: ['national-technical-museum', 'accessibility', 'half-day-itinerary', 'expo-58', 'map'],
    sources: [
      { label: 'Prague City Tourism – National Museum of Agriculture', url: 'https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/' },
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  'to-stromovka': {
    h1: 'Pěšky z Letny do Stromovky',
    metaTitle: 'Z Letny do Stromovky: Pěší Trasa a Co Zhlédnout',
    metaDescription: 'Jak dojít z Letenských sad do Stromovky (Královské obory): trasa přes Holešovice a výstaviště, vzdálenost, čas a čím se oba parky liší.',
    intro: 'Stromovka – Královská obora – je druhý velký centrální pražský park a je blíž k Letně, než si většina návštěvníků myslí. Chůze mezi nimi překonává holešovickou stranu kopce a vede kolem výstaviště a Průmyslového paláce.',
    sections: [
      {
        heading: 'Trasa',
        body: 'Z Letné se vydejte na sever a východ dolů do Holešovic, přejděte železniční a tramvajový koridor u výstaviště a pokračujte do Stromovky. Vzdálenost je zhruba 2 km a chůze trvá 20–25 minut lehkým tempem, převážně po rovině s krátkým sestupem z letenské plošiny.',
        list: [
          'Start: vyhlídková zeď nebo Letenské náměstí',
          'Kolem: výstaviště a Průmyslový palác',
          'Cíl: trávníky Stromovky a planetářní konec parku',
          'Čas: 20–25 minut; 2 km',
        ],
      },
      {
        heading: 'Čím se Stromovka liší',
        body: 'Stromovka je údolní park – rovný, lesnatý, ohraničený řekou a železnicí – zatímco Letná je hřeben s výhledem. Stromovka je lepší na dlouhou stínovou procházku, planetárium a akvárium; Letná na panorama a západ slunce. Jsou to doplňky, ne náhrady.',
      },
      {
        heading: 'Praktické poznámky',
        body: 'Koridor mezi parky překonávají rušné silnice a tramvajové koleje, takže použijte vyznačené přechody. Výstaviště je během veletrhů ohraničené, což tlačí pěší trasu kolem objektu. Když chcete jet aspoň z části tramvají, podívejte se do plánovače PID.',
      },
    ],
    faq: [
      {
        question: 'Jak daleko je Stromovka od Letny?',
        answer: 'Asi 2 kilometry – 20–25 minut chůze přes holešovickou stranu kopce.',
      },
      {
        question: 'Co je lepší, Letná nebo Stromovka?',
        answer: 'Letná na vyhlídku a západ slunce; Stromovka na dlouhou stínovou procházku, planetárium a lesní atmosféru. Dají se zažít za jeden den.',
      },
      {
        question: 'Dá se z Letny dojít do Stromovky s kočárkem?',
        answer: 'Po rovných úsecích většinou ano, ale koridor mezi parky zahrnuje rušné přechody a něktéré nezpevněné cesty – když chcete jednodušší variantu, jeďte tramvají.',
      },
    ],
    related: ['walking-route', 'cycling', 'running', 'prague-parks-comparison', 'map'],
    checked: 'říjen 2026',
  },

  'to-prague-castle': {
    h1: 'Pěšky z Letny na Pražský hrad',
    metaTitle: 'Z Letny na Pražský Hrad: Pěší Trasa a Čas',
    metaDescription: 'Jak dojít z Letenských sad na Pražský hrad: varianty trasy, vzdálenost a čas, dvě stoupání, místa k odpočinku a načasování návštěvy hradu.',
    intro: 'Letná i Pražský hrad leží na stejném břehu Vltavy, dělí je malostranský svah – takže chůze mezi nimi je jedna dlouhá otázka stoupání. Přímo pod Letnou nestojí žádný most a to ovlivňuje každou variantu trasy.\n\nPěšky je to zhruba 2,5–3 km a 40–55 minut, se dvěma stoupáními, na která je dobré plánovat.',
    sections: [
      {
        heading: 'Pěší trasa',
        body: 'Z vyhlídky jděte po hřebeni západně přes Letenské sady a Letenskou pláň, pak sestupte k řece na malostranské straně. Přejeďte Vltavu na jednom z centrálních mostů a vystupte Malou Stranou na hrad. Sestup z letenské plošiny je asi čtyřicet metrů; výstup od řeky Malou Stranou na hradní nádvoří je dalších zhruba sto metrů.',
        list: [
          'Vzdálenost: zhruba 2,5–3 km',
          'Čas: 40–55 minut chůze',
          'Sestup: asi 40 m z terasy k řece',
          'Výstup: zhruba 100 m Malou Stranou na hrad',
        ],
      },
      {
        heading: 'Varianty trasy',
        list: [
          'Přes Karlův most: klasická, nejrušnější verze – přejít a vystoupit Malou Stranou',
          'Přes západní mosty: tišší přechod, delší přístup k hradu',
          'Po hřebeni na západ: zůstaňte na letenské straně déle a sestupte směrem ke Strahovu',
        ],
      },
      {
        heading: 'Odpočívadla a tempo',
        body: 'Pivní zahrada a terasa jsou dobrou první zastávkou před odchodem z Letny; malostranské kavárny a hradní zahrady druhou. Projděte hřeben v pozdním odpoledni a příchod na hrad naplánujte na poslední vstupní hodinu – pak se u vás rozsvítí celé město.',
      },
      {
        heading: 'Dopravní alternativa',
        body: 'Když nechcete jít celou trasu pěšky, metro linky A z Hradčanské nebo Malostranské vás vysadí pod hradem a tramvaje z Letenského náměstí se na obě stanice napojují. Aktuální spoje a případné obchůzky kvůli opravám najdete v plánovači PID.',
      },
    ],
    faq: [
      {
        question: 'Jak daleko je z Letny na Pražský hrad?',
        answer: 'Pěšky zhruba 2,5–3 kilometru, včetně výstupu Malou Stranou 40–55 minut.',
      },
      {
        question: 'Dá se z Letny dojít na Pražský hrad?',
        answer: 'Ano – jsou na stejném břehu Vltavy. Jděte po hřebeni na západ, sestupte k řece, přejděte centrální most a vystupte Malou Stranou.',
      },
      {
        question: 'Je chůze z Letny na hrad náročná?',
        answer: 'Je to střední náročnost: 40 metrů sestupu z plošiny a zhruba 100 metrů výstupu na hrad, po městských ulicích a schodech, ne na horských cestách.',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here'],
    sources: [
      { label: 'Pražský hrad – oficiální stránky', url: 'https://www.hrad.cz/en' },
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
  },

  'from-prague-airport': {
    h1: 'Z letiště Praha do Letenských sad',
    metaTitle: 'Letiště Praha na Letnou: Dopravní Průvodce',
    metaDescription: 'Jak se dostat z Letiště Václava Havla Praha do Letenských sad: trolejbus a metro, doba přepravy, poznámky k batožině a poslední úsek pěšky.',
    intro: 'Letiště leží hodně na západ od centra, ale spojení na Letnou je jednoduché, protože obojí končí na lince A. Na cestu od dveří na terasu si dejte 45–60 minut podle provozu a podle toho, kolik výstupu chcete jít pěšky.',
    sections: [
      {
        heading: 'Městskou hromadnou dopravou',
        body: 'Z Letiště Václava Havla Praha jeďte trolejbusem 59 (nebo autobusem 119) na Nádraží Veleslavín, přestupte na metro linky A, jeďte na Hradčanskou a pak do kopce parkem – asi deset minut na vyhlídku. Případně jeďte o stanici dál na Malostranskou pro kratší, ale strmější výstup.',
        list: [
          'Doba přepravy: asi 45–55 minut',
          'Přestupy: jeden (bus na metro)',
          'Poslední chůze: deset minut do kopce z Hradčanské',
        ],
      },
      {
        heading: 'S batožinou',
        body: 'Výstup z Hradčanské je slabým místem, když máte zavazadla: je to asi deset minut do kopce po parkových cestách a některé boční cesty jsou nezpevněné. Když máte těžkou batožinu, jeďte z Nádraží Veleslavín raději tramvají na Letenské náměstí – ten přístup je rovný a asi čtyři minuty od terasy – nebo zavazadla nejdřív uložte.',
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
        answer: 'Trolejbus 59 nebo autobus 119 na Nádraží Veleslavín, pak metro linky A na Hradčanskou a deset minut do kopce parkem.',
      },
      {
        question: 'Jak dlouho trvá cesta z letiště na Letnou?',
        answer: 'MHD asi 45–55 minut, taxíkem podle provozu 30–45 minut.',
      },
      {
        question: 'Můžu na Letnou vzít batožinu z letiště?',
        answer: 'Můžete, ale výstup z Hradčanské vede do kopce. S těžkou batožinou jeďte tramvají na Letenské náměstí, které je rovný přístup, nebo batožinu nejdřív uložte.',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
  },

  'from-main-station': {
    h1: 'Z hlavního nádraží Praha na Letnou',
    metaTitle: 'Hlavní Nádraží Praha na Letnou: Dopravní Průvodce',
    metaDescription: 'Jak se dostat z Praha hlavní nádraží do Letenských sad: varianty metrem a tramvají, pěší trasa, časy přepravy a co dělat se sestupem na konci.',
    intro: 'Praha hlavní nádraží stojí na východní straně centra, takže cesta na Letnou je krátká jízda metrem plus rozhodnutí: jít od stanice nahoru, nebo jet tramvají, která vás vysadí u vchodu do parku.',
    sections: [
      {
        heading: 'Nejrychlejší varianta',
        body: 'Jeďte metrem linky C z Hlavního nádraží na Muzeum, přestupte na linku A a jeďte na Hradčanskou. Odtud je to asi deset minut do kopce Letenskými sady na vyhlídku. Celková doba přepravy: asi 25–30 minut.',
        list: [
          'Přestupy: jeden (linka C na linku A)',
          'Poslední chůze: deset minut do kopce',
          'Vhodné pro: příchod meziměstským vlakem s lehkým batůžkem',
        ],
      },
      {
        heading: 'Rovinná varianta',
        body: 'Když se chcete vyhnout výstupu, jeďte tramvají z zastávek na nábřeží poblíž nádraží směrem na Letenské náměstí, odkud je to asi čtyři minuty po rovině na terasu. Trasy a zastávky v této části centra se kvůli opravám mění, takže si v den cesty v plánovači PID ověřte aktuální linku a zastávku.',
      },
      {
        heading: 'Pěšky',
        body: 'Pěšky je to zhruba 3 km a 35–45 minut: na sever a západ přes centrum, přes řeku a pak nahoru. Je to příjemná trasa, když máte čas a žádnou batožinu, a vede kolem většiny centrálních pamětihodností.',
      },
      {
        heading: 'S batožinou',
        body: 'Hlavní nádraží má úschovnu zavazadel, pokud přijedete před ubytováním. Pro samotný přesun je rovinná tramvajová varianta na Letenské náměstí nejpřívětivější, metro plus výstup do kopce je proveditelné, ale únavné.',
      },
    ],
    faq: [
      {
        question: 'Jak se dostanu z Hlavního nádraží na Letnou?',
        answer: 'Metrem linky C na Muzeum, přestup na linku A na Hradčanskou a pak asi deset minut do kopce parkem – celkem 25–30 minut.',
      },
      {
        question: 'Je z hlavního nádraží přímá tramvaj na Letnou?',
        answer: 'Tramvaje z nábřežních zastávek se připojují směrem na Letenské náměstí, ale trasy se kvůli opravám mění – aktuální linku a zastávku si ověřte v PID.',
      },
      {
        question: 'Jak daleko je pěšky z hlavního nádraží na Letnou?',
        answer: 'Asi 3 kilometry, 35–45 minut, včetně výstupu na plošinu.',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map'],
    sources: [
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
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
        body: 'Metro linky A z Malostranské na Hradčanskou a deset minut chůze, nebo tramvají na Letenské náměstí, obojí vás zbaví stoupání úplně. Aktuální spoje najdete v plánovači PID.',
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
        answer: 'Ano: metrem linky A z Malostranské na Hradčanskou, nebo tramvají na Letenské náměstí.',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'PID – plánovač jízd', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
  },

  'half-day-itinerary': {
    h1: 'Letná za půl dne: reálný itinerář',
    metaTitle: 'Letná za Půl Dne: Muzeum, Hřeben a Západ Slunce',
    metaDescription: 'Půldenní itinerář pro Letenské sady: muzeum nebo kolotoč v odpoledni, chůze po hřebeni, pivní zahrada a západ slunce na vyhlídkové zdi, s časy.',
    intro: 'Letná se vyplácí spíš na půl dne než na hodinu: máte čas udělat jednu věc v interiéru, pořádně projít hřeben a zůstat na večerní světlo. Itinerář předpokládá, že přijedete v brzkém odpoledni a odcházíte po západu slunce.',
    sections: [
      {
        heading: 'Itinerář',
        list: [
          '14:00 – Příjezd tramvají na Letenské náměstí nebo metrem na Hradčanskou',
          '14:15 – Národní technické muzeum (asi 2 hodiny), s dětmi kolotoč a muzejní čtvrť',
          '16:30 – Výstup do Letenských sad a chůze po hřebeni ke Metronomu',
          '17:30 – Terasa Hanavského pavilonu a návrat spodní cestou',
          '18:00 – Pivní zahrada nebo piknik u Letenského zámečku',
          '19:00–20:00 – Západ slunce na vyhlídkové zdi',
          'Po něm – sestup do Malé Strany nebo zpátky k tramvaji',
        ],
      },
      {
heading: 'Varianty',
        body: 'Deštivý den: vyměňte hřeben za dvě muzea a pavilon Expo 58 a na terasu se jděte jen na chvíli mezi přeháňkami. S dětmi: začněte na hřišti u bašty sv. Tomáše, přidejte kolotoč (v sezóně) a zakončete na trávě. Pro fotografy: přijďte v 16:00 a hřeben projděte dvakrát – jednou na naplánování a jednou na světlo.',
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
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    checked: 'říjen 2026',
  },

  history: {
    h1: 'Historie Letny: z vinic na balkón města',
    metaTitle: 'Historie Letny: Vinice, Stalin a Metronom',
    metaDescription: 'Doložená časová osa Letenských sad: vinice mimo hradbami, výstava 1891, Stalinův pomník z roku 1955, jeho zboření v roce 1962, Metronom z roku 1991 a demonstrace 1989.',
    intro: 'Letná je vytvořená krajina s neobvykle hutnou historií: během sta let se plošina posunula z vinic a křoví mimo hradbami přes výstavní půdu a stanoviště stalinistického pomníku až k parku, který Pražané považují za svůj balkon.',
    sections: [
      {
        heading: 'Vinice a hradby',
        body: 'Než se z Letenského náspu stal park, byla to vinice a otevřená půda mimo hradbami. Cenou byla pozice – skalnatý okraj zhruba čtyřicet metrů nad Vltavou, s výhledem napříč na Staré Město – a právě ona nakonec přiměla město, aby ji zveřejnilo.',
      },
      {
        heading: 'Park 19. století a výstava 1891',
        body: 'Letná byla v 19. století vysázena jako veřejná zeleň a koncipována pro promenády: aleje podél hřebene, trávníky a dlažbená terasa následující opěrnou zeď nad řekou. Zemská jubilejní výstava 1891 přinesla litinový Hanavský pavilon, postavený Železárnou Komárov a historicky první pražskou stavbu z litiny a betonu. Dřevěný kolotoč, který v Letenských sadech jezdí dodnes, pochází ze stejné doby.',
      },
      {
        heading: 'Stalinův pomník a jeho zboření',
        body: 'Největší stavbou, jaká kdy na plošině stála, byl Stalinův pomník: patnáctiapůlmetrová žulová socha Otakara Švece, odhalená 1. května 1955 po více než pěti letech práce a tehdy největší ztvárnění Stalina na světě. Byla zbořena koncem roku 1962 a zůstal jen obrovský betonový podstavec.',
      },
      {
        heading: 'Metronom a moderní park',
        body: 'V roce 1991 byl na zachovalý podstavec instalován Metronom Vratislava Karla Nováka – pohyblivý a záměrně dočasný objekt. Od té doby plošina hostí největší open-air koncerty v Praze, skate kulturu pod Metronomem a každodenní parkový život pikniků, běhání a venčení psů, který ji dnes definuje.',
      },
      {
        heading: 'Zdroje a další čtení',
        body: 'Hlavními prvotními odkazy pro tuto časovou osu jsou stránky Prague City Tourism o jednotlivých pamětihodnostech, Národní technické muzeum (provozovatel kolotoče) a standardní reference o Stalinově pomníku. Tam, kde jsou data sporná – například přesné pořadí staveb výstavy 1891 – se tento průvodce drží vyprávění Prague City Tourism.',
      },
    ],
    faq: [
      {
        question: 'Kdy vznikly Letenské sady?',
        answer: 'Plošina byla vysázena jako veřejná zeleň v 19. století, na půdě, která byla dříve vinicí mimo hradbami.',
      },
      {
        question: 'Co stálo na místě Metronomu dřív?',
        answer: 'Stalinův pomník – patnáctiapůlmetrová žulová socha odhalená 1. května 1955 a zbořená koncem roku 1962. Z pomníku zůstal jen betonový podstavec.',
      },
      {
        question: 'Co se na Letně stalo v roce 1989?',
        answer: 'Plošina hostila velké demonstrace během protestů roku 1989, které vedly k Sametové revoluci; podrobnosti najdete v samostatném průvodci.',
      },
    ],
    related: ['stalin-monument', 'velvet-revolution', 'metronome', 'hanavsky-pavilion', 'letna-carousel', 'expo-58'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism – Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: 'říjen 2026',
  },

  'stalin-monument': {
    h1: 'Místo Stalinova pomníku na Letné',
    metaTitle: 'Stalinův Pomník Praha: Místo na Letné 1955–1962',
    metaDescription: 'Stalinův pomník na Letné: patnáctiapůlmetrová žulová socha odhalená v roce 1955, její zboření v roce 1962, co dnes na podstavci zbývá a jak ho Metronom nahradil.',
    intro: 'Největší věcí, jaká kdy na Letně stála, nebyl park. Sedm let nesla tato plošina největší ztvárnění Stalina na světě – a toto místo je dnes stále čitelné, když víte, na co se dívat.',
    sections: [
      {
        heading: 'Co se postavilo',
        body: 'Stalinův pomník byl patnáctiapůlmetrovou žulovou sochou sochaře Otakara Švece, odhalenou 1. května 1955 po více než pěti letech práce. Byla to tehdy největší reprezentace Stalina kdekoli na světě a stála na obrovském betonovém podstavci – základ, který v Letenských sadech stojí dodnes.',
      },
      {
        heading: 'Zboření',
        body: 'Socha byla zbořena koncem roku 1962, ve vlně destalinizace, která následovala po Chruščovově tajném projevu. Demolice probíhala řízenými výbuchy a podstavec zůstal na místě – byl příliš velký a jako plošina příliš užitečný, než aby se odstranil.',
      },
      {
        heading: 'Co dodnes přežívá',
        list: [
          'Obrovský betonový podstavec, dnes plošina pro Metronom',
          'Měřítko místa: už samotný podstavec vysvětluje, proč byla vybrána právě tahle plošina',
          'Skate areál pod ním, který přístup k podstavci využívá jako funkční spot',
        ],
      },
      {
        heading: 'Metronom jako náhrada',
        body: 'V roce 1991 byl na podstavec instalován Metronom Vratislava Karla Nováka – s kyvným ramenem asi 25 metrů vysoký a kolem sedmi tun těžký. Tam, kde pomník hlásal věčnost, Metronom je výslovně pomíjivý: udává čas. Právě tento kontrast dává místu smysl a vysvětluje, proč to místo působí jako pomník, ne jako pozůstatek.',
      },
    ],
    faq: [
      {
        question: 'Kdy byl Stalinův pomník v Praze zbořen?',
        answer: 'Koncem roku 1962, sedm let po svém odhalení 1. května 1955.',
      },
      {
        question: 'Jak velký byl Stalinův pomník na Letné?',
        answer: 'Žulová socha měřila 15,5 metru a byla tehdy největším ztvárněním Stalina na světě.',
      },
      {
        question: 'Co dnes stojí na místě Stalinova pomníku?',
        answer: 'Metronom, kinetická plastika instalovaná v roce 1991 na zachovaném betonovém podstavci.',
      },
    ],
    related: ['metronome', 'history', 'velvet-revolution', 'skateboarding', 'viewpoints'],
    sources: [
      { label: 'Prague City Tourism – Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'říjen 2026',
  },

  'velvet-revolution': {
    h1: 'Letná a Sametová revoluce 1989',
    metaTitle: 'Letná a Sametová Revoluce: Demonstrace 1989',
    metaDescription: 'Co se na Letenské pláni stalo během demonstrací roku 1989, které vedly k Sametové revoluci, a jak toto místo souvisí s událostmi, které změnily Československo.',
    intro: 'Letenská pláň byla jedním z přirozených shromažďovacích bodů masových demonstrací roku 1989 – protestů, které během několika týdnů svrhly komunistickou vládu v Československu.\n\nTahle stránka shrnuje to, co je doložené, a odkazuje na autoritativní zdroje, místo aby opakovala mýty.',
    sections: [
      {
        heading: 'Proč se používala právě tato pláň',
        body: 'Letenská pláň je velká, rovná, otevřená plocha na okraji centra s několika dopravními přístupy – přesně to, co masové shromáždění potřebuje. Během listopadových demonstrací 1989 se stala jedním z míst, kde se scházely davy naplněné centrální Prahou.',
      },
      {
        heading: 'Co je dobře doložené',
        list: [
          'Masové demonstrace v Praze během listopadu 1989 vedly k ukončení vlády jedné strany',
          'Letenská pláň patřila k otevřeným plochám, které se v těch týdnech používaly',
          'Generální stávka a davy na Letné jsou součástí standardního líčení revoluce',
        ],
      },
      {
        heading: 'Jak toto místo čteme dnes',
        body: 'Na pláni není žádný jednotlivý pomník událostí roku 1989; záznamem je samotná krajina. Nedaleký Metronom, instalovaný v roce 1991 na stalinistickém podstavci, je nejpřímější fyzický komentář k období – instalovaný dva roky po revoluci a záměrně pomíjivý tam, kde starý režim hlásal věčnost.',
      },
      {
        heading: 'Kde se dočtete víc',
        body: 'Pro seriózní vyprávění začněte u Národního muzea a Ústavu pro studium totalitních režimů, které drží dokumentaci protestů 1989. Stránky Prague City Tourism o Letné dávají standardní krátkou verzi moderních dějin plošiny.',
      },
    ],
    faq: [
      {
        question: 'Co se na Letně stalo v roce 1989?',
        answer: 'Letenská pláň byla použita k shromažďování během listopadových demonstrací 1989, které vedly k Sametové revoluci a konci komunistické vlády.',
      },
      {
        question: 'Je na Letně pomník Sametové revoluce?',
        answer: 'Na pláni není žádný jednotlivý pomník událostí 1989; Metronom instalovaný v roce 1991 na stalinistickém podstavci je nejbližší fyzický odkaz na to období.',
      },
    ],
    related: ['history', 'stalin-monument', 'metronome', 'letenska-plan', 'events'],
    sources: [
      { label: 'Prague City Tourism – Letná', url: 'https://prague.eu/en' },
    ],
    checked: 'říjen 2026',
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
        body: 'Velké akce se konají na Letenské pláni, rovné otevřené ploše přiléhající k parku. U hlavního letního festivalu běží ohrazená plocha mezi Kramářovou vilou a Hanavským pavilonem. Nejbližší zastávky jsou Chotkovy sady (tramvaje 2, 12, 18, 20 a 97, asi pět minut chůze) a Hradčanská (metro linky A, asi dvanáct minut).',
      },
      {
        heading: 'Co akční den s parkem dělá',
        body: 'Části pláně se zavřou, tramvaje jedou plné oběma směry a hluk se nese celým kopcem – včetně vyhlídky několik stovek metrů dál. Park sám obvykle zůstane otevřený, ale pokud jste přišli pro klidnou terasu, před cestou si situaci s akcemi ověřte.',
      },
      {
        heading: 'Vstupenky a plánování',
        body: 'Většina velkých akcí je předprodejová a populární festivaly se vyprodávají měsíce dopředu. Kupujte jen u oficiálního pořadatele a návaznou dopravu si naplánujte před koncem akce: tramvajové zastávky na Letenském náměstí a Chotkových sadech jsou praktické výstupy a budou plné.',
      },
    ],
    faq: [
      {
        question: 'Jak zjistím, co se na Letenské pláni jede?',
        answer: 'Podívejte se do výpisu akcí Prague City Tourism na prague.eu, na místní stránku Letenské pláně v Google Maps, nebo na web konkrétního pořadatele.',
      },
      {
        question: 'Kde je festivalový areál na Letné?',
        answer: 'Na Letenské pláni, rovné otevřené ploše přiléhající k parku; u hlavního letního festivalu běží ohrazená plocha mezi Kramářovou vilou a Hanavským pavilonem.',
      },
      {
        question: 'Můžu za akce navštívit Letenské sady?',
        answer: 'Obvykle ano – park sám zůstává otevřený – ale části pláně se zavírají, tramvaje jsou plné a hluk se nese celým kopcem.',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution'],
    sources: [
      { label: 'Letní Letná – praktické informace (areál a zastávky)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: 'Prague City Tourism', url: 'https://prague.eu/en' },
      { label: 'PID – informace o cestování', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'říjen 2026',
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
        body: 'Festival se koná v Letenských sadech mezi Kramářovou vilou a Hanavským pavilonem, nejbližší ulice jsou Gogolova a Na Baště Sv. Tomáše. Nejbližší zastávky jsou Chotkovy sady (tramvaje 2, 12, 18, 20 a 97 – asi pět minut chůze) a Hradčanská (metro linky A, asi dvanáct minut).',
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
        answer: 'Tramvají na Chotkovy sady (linky 2, 12, 18, 20, 97) na pět minut chůze, nebo metrem linky A na Hradčanskou na asi dvanáct minut.',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here'],
    sources: [
      { label: 'Letní Letná – oficiální stránky', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná – praktické informace', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'říjen 2026',
  },

  seasons: {
    h1: 'Nejlepší čas na návštěvu Letny: po ročních obdobích',
    metaTitle: 'Nejlepší Čas na Letnou: Srovnání Ročních Období',
    metaDescription: 'Kdy navštívit Letenské sady: jaro a podzim pro čisté výhledy, léto pro dlouhé večery a pivní zahradu, zima pro prázdné terasy – s rozdíly počasí, světla a zařízení.',
    intro: 'Letná funguje v každém ročním období, ale funguje jinak. Park se nikdy nezavírá, takže otázka nezní, zda tam můžete jít, ale co dostanete: světlo, davy a to, která zařízení jsou vůbec otevřená.',
    sections: [
      {
        heading: 'Jaro (březen–květen)',
        body: 'Nejčistší výhledy roku a pohodlné teploty na chůzi. Slunce zapadá směrem k hradu, takže při západu funguje celý hřeben. Pivní zahrada a kolotoč se otevírají během května – sezóna kolotoče začíná 1. května. Na trávnících kvete a ve víkendových večerech je rušno.',
      },
      {
        heading: 'Léto (červen–srpen)',
        body: 'Dlouhé večery a plná pivní zahrada, ale v horkých odpoledních hodinách se hromadí mlha a slunce zapadá za vyhlídku. Přijďte pozdě: terasa je nejlepší po 18:00 a světlo na mostech vydrží hodně přes 20:00. V srpnu část kopce zabere festival Letní Letná.',
      },
      {
        heading: 'Podzim (září–říjen)',
        body: 'Sladký bod: čistý vzduch, zlaté světlo, slunce zpátky ke hradu při západu a po letních prázdninách slabší davy. Sezóna kolotoče končí na konci září a pivní zahrada se zavírá, takže když na tom záleží, ověřte si zařízení.',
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
          'Nejlepší západ se sluncem v záběru: jaro a podzim',
        ],
      },
    ],
    faq: [
      {
        question: 'Jaký měsíc je na Letnu nejlepší?',
        answer: 'Květen, září nebo začátek října – čistý vzduch, pohodlné teploty a slunce zapadající směrem k hradu.',
      },
      {
        question: 'Vyplatí se Letná v zimě?',
        answer: 'Ano, kvůli prázdným terasám a čistému světlu. Zařízení jsou většinou zavřená a tma přichází brzy, takže naplánujte denní návštěvu.',
      },
      {
        question: 'Kdy je pivní zahrada na Letné otevřená?',
        answer: 'Hrubě od jara do začátku podzimu, podle počasí. Přesné časy si ověřte na stránkách provozovatele nebo podle tabule v den návštěvy.',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography'],
    checked: 'říjen 2026',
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
          'Letná – hřeben nad Vltavou; bezplatné panorama, rovina od zastávky, nejrušnější při západu slunce',
          'Stromovka – rovný údolní park; dlouhé stínové procházky, planetárium, bez panoramatu',
          'Petřín – zalesněný kopec s věží a lanovkou; skutečný výstup, placená věž, zahrady',
        ],
      },
      {
        heading: 'Doprava a stoupání',
        body: 'Letná je nejjednodušší ze tří pěšky: tramvají na Letenské náměstí a čtyři minuty po rovině na vyhlídku. Stromovka je zcela rovná. Petřín zahrnuje nejstrmější stoupání a je to jediná, kde je lanovka opravdu užitečná.',
      },
      {
        heading: 'Výhledy',
        body: 'Letná dává z bezplatné veřejné terasy klasické široké panorama mostů a Starého Města. Petřín dává vyšší, lesnatější výhled plus placenou plošinu věže. Stromovka dává stromy a řeku, ne panorama.',
      },
      {
        heading: 'Volba podle návštěvníka',
        list: [
          'První návštěvníci, kteří chtějí výhled z pohlednic: Letná',
          'Rodiny s kočárkem: Letná (od tramvaje) nebo Stromovka',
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
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    checked: 'říjen 2026',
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
          'Kopec, který je potřeba zdolat: žádný, když použijete zastávku',
          'Nejvhodnější pro: opakované návštěvy, fotografy, delší pobyty',
        ],
      },
      {
        heading: 'Malá Strana',
        body: 'Pod plošinou vedle hradního přístupu – tichá, atmosférická a blízko jak hradu, tak cesty nahoru na Letnu. Do parku to znamená 15–20 minut do kopce, což je poprvé romantické a pak už ne.',
      },
      {
        heading: 'Staré Město',
        body: 'Všechno v docházkové vzdálenosti, ale nejrušnější a nejhlučnější varianta. Dvě tramvajové zastávky nebo 20–30 minut chůze na Letnou. Nejlepší volba na krátkou první návštěvu, když chcete pamětihodnosti na dosah.',
      },
      {
        heading: 'Podél koridoru metra A',
        body: 'Ubytování dál na lince A se dostane na Hradčanskou bez přestupu – obvykle nejlepší poměr ceny a kvality, pokud jste na kopci jen na večer. Přidejte deset minut chůze do kopce od metra, nebo přestup na tramvaj na Letenské náměstí.',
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
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    checked: 'říjen 2026',
  },
};
