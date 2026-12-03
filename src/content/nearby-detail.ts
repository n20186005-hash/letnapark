import type { AppLocale } from '@/data/site';

type Localized = [en: string, cs: string, zh: string];
type Detail = [history: Localized, photograph: Localized, approach: Localized, onward: Localized];

const details: Record<string, Detail> = {
  'letna-water-tower': [
    ['The late-19th-century waterworks supplied the growing district from its high position on the hill. The restored tower retains its clock and upper arcades, while part of the complex now houses a community library.', 'Vodárna z konce 19. století využívala výšku kopce k zásobování rostoucí čtvrti. Opravená věž má stále hodiny a horní arkády. V části areálu dnes sídlí sousedská knihovna.', '19 世纪末的水塔借助山坡高差向扩张中的城区供水。修复后保留了钟面与顶部拱廊，建筑群的一部分如今用作社区图书馆。'],
    ['From the opposite pavement on Na Výšinách, use a vertical frame for the clock, arcades and roofline.', 'Z protějšího chodníku v ulici Na Výšinách použijte svislý záběr na hodiny, arkády a střechu.', '在 Na Výšinách 对面人行道竖拍，把钟面、拱廊和屋顶收入同框。'],
    ['Follow Ovenecká from Letenské náměstí towards Na Výšinách and look for the tower above the houses.', 'Z Letenského náměstí se vydejte Oveneckou k ulici Na Výšinách a hledejte věž nad domy.', '从 Letenské náměstí 沿 Ovenecká 走向 Na Výšinách，留意屋顶上方露出的塔身。'],
    ['Return along Ovenecká towards the museums on Kostelní for an indoor stop.', 'Po Ovenecké se vraťte k muzeím v Kostelní ulici.', '沿 Ovenecká 折返，接着去 Kostelní 街的博物馆。'],
  ],
  'st-anthony-church': [
    ['The parish church dates from the early 20th century, when Holešovice was becoming a dense urban district. Its twin spires and pointed entrance arches show how Gothic forms were revived for a modern parish.', 'Farní kostel vznikl na počátku 20. století, kdy se Holešovice měnily v hustě zastavěnou čtvrť. Dvojice věží a lomené oblouky vstupu ukazují, jak nová farnost navázala na gotické tvary.', '教堂建于 20 世纪初，见证霍莱绍维采逐渐发展为密集城区。双尖塔和入口尖拱是近代堂区建筑对哥特式形制的延续。'],
    ['Stand well back on Strossmayerovo náměstí to fit both spires in the frame and let the tram lines lead towards the façade.', 'Ze Strossmayerova náměstí zaberte obě věže a využijte koleje jako linii vedoucí k průčelí.', '从 Strossmayerovo 广场退后取景，把双塔拍完整，也可用电车轨道引导视线。'],
    ['Use the marked crossing from the tram stop to the church steps and inspect the portal from the forecourt.', 'Od tramvaje přejděte po přechodu ke schodům a prohlédněte si portál z předprostoru.', '从电车站沿标线过街到教堂台阶，在门前空地近看入口。'],
    ['Continue north along Dukelských hrdinů towards the Trade Fair Palace.', 'Pokračujte po Dukelských hrdinů na sever k Veletržnímu paláci.', '沿 Dukelských hrdinů 向北步行，接上展览宫。'],
  ],
  'trade-fair-palace': [
    ['Built for trade fairs in the 1920s, the palace became a landmark of Czech Functionalism. The long window bands and open interior hall show how light and circulation were built into the exhibition plan.', 'Palác vznikl ve 20. letech pro veletrhy a stal se významnou funkcionalistickou stavbou. Pásová okna a otevřená hala ukazují, jak návrh využil světlo a pohyb návštěvníků.', '这座 20 世纪 20 年代兴建的展览宫是捷克功能主义地标。长条窗与贯通楼层的中庭，让人看出早期展览建筑如何处理采光和人流。'],
    ['From an upper gallery where photography is permitted, frame the central void and railings to show the scale.', 'Z horního ochozu, kde je focení dovoleno, zaberte centrální prostor a zábradlí pro představu o měřítku.', '在允许拍照的上层回廊，拍进纵向中庭和栏杆，能交代建筑的尺度。'],
    ['Enter from Dukelských hrdinů, orient yourself at the central hall and select an exhibition floor.', 'Vejděte z Dukelských hrdinů, zorientujte se v centrální hale a vyberte si výstavní patro.', '从 Dukelských hrdinů 进馆，在中央厅看清楼层再选展。'],
    ['Continue north to the Exhibition Grounds or south to St Anthony’s Church.', 'Pokračujte na sever k Výstavišti nebo na jih ke kostelu sv. Antonína.', '往北可接展览场，往南可回圣安多尼教堂。'],
  ],
  stromovka: [
    ['A former royal game reserve, Stromovka retains its broad basin and a chain of ponds below the higher paths. Its banks, meadows and slopes offer a clearer sense of the landscape than a quick circuit around one pond.', 'Bývalá královská obora si zachovala širokou kotlinu a soustavu rybníků pod výše položenými cestami. Břehy, louky a svahy odhalí podobu parku lépe než jediný okruh kolem vody.', '这里原是皇家猎苑，低处的宽谷和池塘群仍清晰可见。沿水岸、草地与坡路分段走，比只绕一个池塘更能读懂园地格局。'],
    ['Try a pond-side footbridge for reflections, keeping the opening and the opposite bank in the frame.', 'Pro odrazy využijte lávku u rybníka a do záběru přidejte volnou hladinu a protější břeh.', '在池塘旁的小桥取倒影，把开阔水面和对岸一起带入画面。'],
    ['Enter from Výstaviště and take the lower paths towards the ponds for the gentler approach.', 'Vstupte od Výstaviště a po mírnějších dolních cestách zamiřte k rybníkům.', '从 Výstaviště 一侧进园，沿坡度较缓的下层步道走向池塘。'],
    ['Climb towards the Governor’s Summer Residence for a higher view or return along the lower path to the planetarium.', 'Vystoupejte k Místodržitelskému letohrádku za výhledem, nebo se dolní cestou vraťte k planetáriu.', '想看高处景观就往总督夏宫上坡，也可沿原来的低处步道走回天文馆。'],
  ],
  'prague-planetarium': [
    ['The planetarium opened in 1960 beside Stromovka. Its dome makes the building easy to spot and now houses an LED projection surface that fills the field of view.', 'Planetárium bylo otevřeno v roce 1960 u Stromovky. Kopule je dobře viditelná zvenčí a uvnitř dnes obsahuje LED projekční plochu pokrývající zorné pole.', '天文馆于 1960 年在斯特罗莫夫卡公园旁开放。远看标志是圆顶，进入后才看出如今的 LED 穹幕如何覆盖视野。'],
    ['From the path on the park side, frame the dome above the lower entrance building before your screening.', 'Z parkové cesty vyfoťte kopuli nad nižší vstupní částí ještě před projekcí.', '入场前从公园一侧取景，拍下入口低楼上方的圆顶。'],
    ['From Výstaviště, head towards the park and follow the signs to the planetarium entrance.', 'Z Výstaviště se vydejte k parku a sledujte směrovky ke vstupu do planetária.', '从 Výstaviště 朝公园走，按天文馆标志找到入口。'],
    ['After the show, continue to the lower park paths and ponds.', 'Po projekci pokračujte dolními cestami parku k rybníkům.', '散场后沿公园低处步道走到池塘。'],
  ],
  'industrial-palace': [
    ['The Industrial Palace anchored Prague’s 1891 Jubilee Exhibition. Seen front-on, the central tower and two wings show how its iron-and-glass exhibition halls were designed as a single composition.', 'Průmyslový palác byl dominantou Jubilejní výstavy roku 1891. Čelní pohled na věž a obě křídla ukazuje, jak železné a prosklené haly tvoří jeden celek.', '工业宫是 1891 年布拉格博览会的核心建筑。从正面看，钟楼和两翼把铁与玻璃构成的展厅组织成一个整体。'],
    ['Use the main axis for symmetry, then step to one side to isolate the curve of a glazed wing.', 'Na hlavní ose získáte souměrný záběr. Z boku pak vyfoťte oblouk jednoho z prosklených křídel.', '先在主轴线上拍对称全景，再向一侧走，单独拍玻璃侧翼的弧线。'],
    ['Enter Výstaviště from the tram side and follow the main avenue towards the clock tower.', 'Na Výstaviště vstupte od tramvaje a hlavní alejí jděte k hodinové věži.', '从电车站侧进展览场，沿主大道走向钟楼。'],
    ['Head to the hall and door named on your event ticket, or turn back towards the stone sculpture museum.', 'Pokračujte ke vstupu uvedenému na vstupence, nebo se vraťte k lapidáriu.', '参加活动按票面找展厅与门号，外观参观结束可折返石雕馆。'],
  ],
  lapidarium: [
    ['The National Museum keeps original stone sculptures here, including works associated with Charles Bridge and Prague buildings. The galleries let you compare carved faces and drapery at close range.', 'Národní muzeum tu uchovává původní kamenné plastiky, mimo jiné díla spojená s Karlovým mostem a pražskými stavbami. V sálech si lze prohlédnout tváře a drapérie zblízka.', '捷克国家博物馆在这里保存石雕原作，包括来自查理大桥和布拉格建筑的作品。馆内能在近处比较面部和衣褶雕刻。'],
    ['Start with the museum façade for a clear landmark photo. Inside, follow the gallery’s photography rules.', 'Začněte snímkem průčelí muzea. V sálech dodržujte pravidla fotografování.', '先从展览场空地拍石雕馆正面，馆内再按各展厅的摄影规定取景。'],
    ['Follow the Výstaviště signs to the museum’s own entrance rather than joining an exhibition queue.', 'Podle značení na Výstavišti jděte k samostatnému vchodu muzea.', '从展览场沿导览标志找石雕馆独立入口，避免走进其他活动的候场队伍。'],
    ['Finish outside on the exhibition grounds, or save Charles Bridge for a separate walk to compare the setting.', 'Prohlídku zakončete na Výstavišti nebo si na porovnání později projděte Karlův most.', '出来后可绕展览场散步，也可另安排查理大桥，对照石雕原本所在的环境。'],
  ],
  'sea-world': [
    ['Prague’s aquarium is housed in the Výstaviště complex. Its route takes visitors from large display windows to smaller tanks where habitats and fish can be examined at closer range.', 'Pražské akvárium sídlí v areálu Výstaviště. Prohlídka vede od velkých oken nádrží k menším expozicím, kde si lze ryby a jejich prostředí prohlédnout zblízka.', '布拉格水族馆设在展览场内。展线从大水槽的观景窗转向较小的展缸，适合近距离观察鱼群活动和水下环境。'],
    ['At the large tank, hold the camera close to the glass without touching it and switch the flash off.', 'U velké nádrže držte fotoaparát blízko skla, nedotýkejte se ho a vypněte blesk.', '在大水槽前把相机靠近玻璃但不要碰触，关掉闪光灯以减少倒影。'],
    ['From the tram stop, follow signs through the exhibition complex to the aquarium entrance.', 'Od tramvaje sledujte značení areálem ke vstupu do akvária.', '从电车站进展览场，按水族馆标志找到独立入口。'],
    ['After the darker rooms, take a daylight break on the open paths towards Stromovka.', 'Po tmavších sálech si odpočiňte venku na cestách směrem ke Stromovce.', '逛完较暗的展厅，可沿室外通道往斯特罗莫夫卡公园走一段。'],
  ],
  dox: [
    ['DOX opened in a converted industrial complex in 2008. The timber Gulliver airship above the buildings adds a contrasting silhouette to the former factory and gallery volumes.', 'DOX byl otevřen v roce 2008 v přestavěném průmyslovém areálu. Dřevěná vzducholoď Gulliver kontrastuje s objemy bývalé továrny a galerií.', 'DOX 于 2008 年在改造后的工业建筑群开放。木制「格列佛」飞艇横在屋顶之间，与原厂房和展厅的体量形成对照。'],
    ['From a permitted courtyard or terrace, frame the wooden airship against the straight edges of the gallery.', 'Z přístupného dvora nebo terasy zaberte dřevěnou vzducholoď proti přímým hranám galerie.', '从开放的院子或露台拍飞艇，用展厅直线作为对照。'],
    ['Walk from Ortenovo náměstí to Poupětova and check the gallery plan at reception.', 'Z Ortenova náměstí dojděte do Poupětovy a u recepce si prohlédněte plán galerie.', '从 Ortenovo náměstí 走到 Poupětova，进馆先在接待处看展厅图。'],
    ['Choose the exhibition you want to spend most time in, then finish outdoors if the courtyard or terrace is open.', 'Vyberte výstavu, které chcete věnovat nejvíc času, a zakončete venku, je-li dvůr nebo terasa otevřená.', '先看最感兴趣的展览，院子或露台开放时再到室外收尾。'],
  ],
  'holesovice-market': [
    ['The market occupies Prague’s former municipal slaughterhouse. Its brick halls and numbered buildings preserve the working layout of an industrial compound, now used for shops, food and events.', 'Tržnice sídlí v bývalých městských jatkách. Cihlové haly a čísla budov připomínají provozní uspořádání areálu, kde dnes fungují obchody, občerstvení a akce.', '市场原是布拉格市立屠宰场。砖砌市场厅与建筑编号保留了当年的工业布局，如今用作购物、餐饮与活动空间。'],
    ['Look along one of the internal lanes for the low brick halls in perspective without blocking deliveries.', 'Z jedné vnitřní ulice vyfoťte perspektivu nízkých cihlových hal a ponechte prostor zásobování.', '站在内部通道一侧，用低矮砖厅拍出纵深，并给卸货车辆留路。'],
    ['Enter from Bubenské nábřeží and follow the hall numbers to Hall 22.', 'Vstupte z Bubenského nábřeží a podle čísel hal dojděte k hale 22.', '从 Bubenské nábřeží 进入，按编号走到 22 号厅。'],
    ['Return to the riverfront and use the HolKa bridge to continue towards Štvanice.', 'Vraťte se na nábřeží a po lávce HolKa pokračujte na Štvanici.', '回到河岸，从 HolKa 步桥走向什特瓦尼采岛。'],
  ],
  'cross-club': [
    ['Cross Club developed around a deliberately mechanical interior. Welded parts, gears and light fixtures link the entrance, bar and performance spaces into a design that changes as you move through it.', 'Cross Club vyrostl kolem výrazně mechanického interiéru. Svařované díly, ozubená kola a svítidla propojují vstup, bar a prostory pro vystoupení.', 'Cross Club 用焊接机件、齿轮和灯具串联入口、吧台与演出空间。沿楼梯移动时，装置的视角和灯光也随之变化。'],
    ['Photograph the entrance from the pavement while there is still daylight, then ask about rules for the performance itself.', 'Vstup vyfoťte z chodníku ještě za světla a před vystoupením si ověřte pravidla focení.', '天还亮时先在人行道拍入口的机械装置，演出现场按当晚的摄影规则走。'],
    ['Leave Nádraží Holešovice towards Plynární and look for the cluster of metalwork at the entrance.', 'Od Nádraží Holešovice vyjděte k Plynární a u vstupu hledejte kovové instalace.', '从 Nádraží Holešovice 朝 Plynární 一侧出站，认准门口成组的金属装置。'],
    ['Find the room on the programme and check the night return trip before the set starts.', 'V programu najděte sál a před začátkem si zkontrolujte noční spojení.', '按节目找到演出厅，开演前先确认夜间回程车次。'],
  ],
  'la-fabrika': [
    ['La Fabrika adapted former industrial premises into a performing arts venue. The large openings and exposed structure in the shared areas still show the scale of the old workshops.', 'La Fabrika přeměnila bývalé průmyslové prostory na scénu pro živé umění. Velké otvory a přiznané konstrukce ve společných prostorách ukazují měřítko někdejších dílen.', 'La Fabrika 把旧工业空间改造为演出场地。公共区域的大开口和外露构件还保留着原车间的尺度。'],
    ['Arrive before doors close to photograph the entrance or exposed framework where the venue permits photography.', 'Přijďte s předstihem a vyfoťte vstup nebo přiznanou konstrukci tam, kde je to dovoleno.', '提前抵达，在允许拍摄的区域取门面或外露框架，开演后以现场规定为准。'],
    ['Walk from Dělnická along Komunardů and compare the room name on your ticket with the entrance signs.', 'Od Dělnické jděte Komunardů a podle názvu sálu na vstupence najděte správný vstup.', '从 Dělnická 沿 Komunardů 步行，按票面演出厅名称和门口标志入场。'],
    ['Leave time for the foyer, then return to Dělnická for the tram after the performance.', 'Nechte si čas na foyer a po představení se vraťte k tramvaji na Dělnické.', '留几分钟看门厅，散场后步行回 Dělnická 搭车。'],
  ],
  vnitroblock: [
    ['The café and cultural spaces use a former factory courtyard. Look for tall industrial openings and the exposed hall structure to see how the new uses fit into the old block.', 'Kavárna a kulturní prostory využívají dvůr bývalé továrny. Vysoké otvory a přiznané konstrukce ukazují, jak nový provoz zapadl do starého bloku.', '咖啡馆和文化活动使用的是原工厂院落。高大的工业窗洞与大厅外露结构，能看出更新后的空间如何嵌进旧街区。'],
    ['Photograph back through the Tusarova passage to frame the courtyard inside its brick surroundings.', 'Z průchodu od Tusarovy vyfoťte dvůr orámovaný okolními cihlovými zdmi.', '从 Tusarova 的入口通道往里取景，用两侧砖墙框住院子。'],
    ['From Tusarova tram stop, follow the street to the courtyard passage and walk inside.', 'Od zastávky Tusarova jděte ulicí k průchodu a vstupte do dvora.', '从 Tusarova 站沿街找到院落通道，穿进去就是主要空间。'],
    ['Leave towards the river and continue to Holešovice Market for a different example of industrial reuse.', 'Vyjděte směrem k řece a zamiřte do Holešovické tržnice za jinou přestavbou průmyslového areálu.', '出门后往河边走，可到霍莱绍维采市场看另一种工业建筑再利用。'],
  ],
  'bio-oko': [
    ['Bio Oko is a neighbourhood single-screen cinema on Františka Křížka. Its street sign and compact foyer make for a very different evening from a multiplex visit.', 'Bio Oko je čtvrťové kino s jedním sálem v ulici Františka Křížka. Vývěsní štít a komorní foyer dávají návštěvě jiný ráz než v multikině.', 'Bio Oko 是 Františka Křížka 街上的社区单厅影院，沿街招牌和紧凑的门厅都保留着街坊电影院的尺度。'],
    ['Photograph the sign and canopy from the opposite pavement before going inside, without filming the screening.', 'Před vstupem vyfoťte nápis a markýzu z protějšího chodníku. Projekci nenatáčejte.', '进场前从对面人行道拍招牌与门檐，放映开始后不拍影片。'],
    ['From Strossmayerovo náměstí, turn into Františka Křížka and find the cinema sign.', 'Ze Strossmayerova náměstí odbočte do ulice Františka Křížka a hledejte nápis kina.', '从 Strossmayerovo 广场拐入 Františka Křížka，认准电影院招牌。'],
    ['Check the film language and subtitles, then return to the square for onward trams after the show.', 'Zkontrolujte znění filmu a titulky. Po projekci se vraťte na náměstí k tramvajím.', '进场前检查原声与字幕语种，散场后沿原路返回广场搭电车。'],
  ],
  'holka-footbridge': [
    ['Opened in 2023, HolKa links Holešovice and Karlín with a landing on Štvanice. The pale deck and slim profile make its fork to the island easy to read from the riverbank.', 'HolKa byla otevřena v roce 2023 a spojuje Holešovice s Karlínem s odbočkou na Štvanici. Světlá mostovka a štíhlý profil vyniknou při pohledu z nábřeží.', 'HolKa 步桥于 2023 年开放，连接霍莱绍维采与卡林，中途设什特瓦尼采岛连接道。从河岸看，浅色桥身与登岛分岔很清楚。'],
    ['Step down to the island or shoot from the embankment to show the bridge against the water.', 'Sejděte na ostrov nebo vyfoťte lávku z nábřeží proti hladině.', '从岛上或河岸拍桥身，把河面收进画面，避免在桥面中央停留。'],
    ['Start on Bubenské nábřeží near the market and follow the pale deck from the Holešovice side.', 'Začněte na Bubenském nábřeží u tržnice a přejděte na světlou mostovku z holešovické strany.', '从市场旁的 Bubenské nábřeží 出发，自霍莱绍维采侧踏上浅色桥面。'],
    ['Use the island connection for a riverside detour, or cross the full span to Karlín.', 'Odbočte na Štvanici kvůli procházce u vody, nebo pokračujte přes celý most do Karlína.', '想沿水边走就从连接道下岛，想逛街区则走完全程到卡林。'],
  ],
  'cech-bridge': [
    ['The early-20th-century Svatopluk Čech Bridge is distinguished by its Art Nouveau decoration. Tall figures rise above the approaches, while its shallow arches are easier to see from below.', 'Most Svatopluka Čecha z počátku 20. století vyniká secesní výzdobou. U předmostí stojí vysoké postavy, mělké oblouky lépe uvidíte zdola.', '切赫桥是 20 世纪初的布拉格新艺术风格桥梁。桥头高柱上立有雕像，低平的桥拱从河岸仰看更容易辨认。'],
    ['From the embankment take a diagonal view across the bridge to show the figures and the arches together.', 'Z nábřeží pořiďte šikmý záběr, aby se do něj vešly postavy i oblouky.', '从河岸斜拍，把高柱雕像与桥拱一起收进画面。'],
    ['Descend from Letná towards the Čechův most stop or approach on the pavement from the riverfront.', 'Z Letné sejděte k zastávce Čechův most nebo přijďte po chodníku od nábřeží.', '从莱特纳下坡走到切赫桥站，或从河边人行道接近桥头。'],
    ['Cross towards Pařížská, then continue on foot to Josefov.', 'Přejděte k Pařížské a pokračujte pěšky do Josefova.', '过桥往 Pařížská 街走，继续进入约瑟夫城。'],
  ],
  rudolfinum: [
    ['The Neo-Renaissance Rudolfinum opened in 1885 as a home for music and visual arts. Its riverfront position, broad steps and rows of columns are easiest to appreciate from Jan Palach Square.', 'Novorenesanční Rudolfinum bylo otevřeno v roce 1885 pro hudbu a výtvarné umění. Polohu u řeky, široké schody a sloupy nejlépe uvidíte z náměstí Jana Palacha.', '新文艺复兴风格的鲁道夫音乐厅于 1885 年开放，兼顾音乐与视觉艺术。从扬·帕拉赫广场可看清临河建筑的宽阶梯和柱列。'],
    ['From the square, align the main steps with the central entrance, then try the river side for a lower, oblique view.', 'Z náměstí srovnejte hlavní schody s osou vstupu, od řeky pak zkuste nižší šikmý záběr.', '在广场中央沿台阶中轴拍正面，再到河岸拍低角度侧面。'],
    ['From Staroměstská, cross to Jan Palach Square and identify the entrance used by your gallery or concert.', 'Od Staroměstské přejděte na náměstí Jana Palacha a vyhledejte vstup do galerie nebo na koncert.', '从 Staroměstská 站过街到扬·帕拉赫广场，再按展览或音乐会找对应入口。'],
    ['Before an evening performance, walk to the riverfront and return with time for the door check.', 'Před večerním koncertem se projděte k řece a vraťte se včas ke kontrole vstupenek.', '晚场前有空可走一小段河岸，留出验票时间再回音乐厅。'],
  ],
  'museum-of-decorative-arts': [
    ['The museum’s Neo-Renaissance main building opened at the turn of the 20th century. Inside, the staircase and decorated surfaces add architectural context to displays of glass, textiles, furniture and design.', 'Novorenesanční hlavní budova muzea byla otevřena na přelomu 19. a 20. století. Schodiště a výzdoba doplňují expozice skla, textilu, nábytku a designu.', '工艺美术博物馆主楼在 19 至 20 世纪之交开放，采用新文艺复兴风格。楼梯与装饰面和馆藏玻璃、织物、家具一起构成完整的参观体验。'],
    ['Start outside on 17. listopadu. Where the museum allows photography, use the level changes of the stair for a view of the interior.', 'Začněte venku v ulici 17. listopadu. Tam, kde je focení dovoleno, využijte výškové rozdíly schodiště k pohledu na interiér.', '先在 17. listopadu 街拍立面，馆内允许摄影时用楼梯高差拍室内层次。'],
    ['Walk from Staroměstská to the building beside the Rudolfinum and select an exhibition at the entrance.', 'Ze Staroměstské dojděte k budově vedle Rudolfina a u vstupu si vyberte výstavu.', '从 Staroměstská 站走到鲁道夫音乐厅旁的主楼，进门先选展。'],
    ['After the galleries, step out towards Jan Palach Square to compare the two adjacent public buildings.', 'Po prohlídce vyjděte na náměstí Jana Palacha a porovnejte obě sousední veřejné budovy.', '看完展可回到扬·帕拉赫广场，对照相邻的两座公共建筑。'],
  ],
  'old-jewish-cemetery': [
    ['The cemetery served Prague’s Jewish community for centuries. Limited burial space led to layered burials, which helps explain why stones now stand so close together and at different angles.', 'Hřbitov sloužil pražské židovské obci po staletí. Omezený prostor vedl k pohřbívání ve vrstvách, což vysvětluje hustotu a různé sklony náhrobků.', '墓园为布拉格犹太社群使用了数个世纪。有限的土地使墓葬分层叠置，如今石碑之间的密度和倾斜角度反映了这段历史。'],
    ['From the marked path, look across the layers of stones and observe carved motifs. Follow the site’s photography and conduct rules.', 'Ze značené cesty se dívejte přes vrstvy náhrobků na vytesané symboly. Dodržujte místní pravidla focení a chování.', '留在指定小径上观察石碑密度与雕刻符号，摄影和举止遵循墓园规定。'],
    ['Start on Široká at the entry for your Jewish Museum circuit and follow the designated cemetery path.', 'Začněte v Široké u vstupu do svého okruhu Židovského muzea a držte se vyznačené hřbitovní trasy.', '从 Široká 街按联票指定入口入场，全程走标记小径。'],
    ['Read the signs for the circuit exit and pair the visit with the nearby Pinkas Synagogue.', 'Podle značení najděte východ z okruhu a spojte návštěvu s nedalekou Pinkasovou synagogou.', '按联票动线找到出口，并与附近的平卡斯会堂安排在同一段行程。'],
  ],
  'spanish-synagogue': [
    ['The Spanish Synagogue was built in the 19th century in the Moorish Revival style. The patterns, arches and colour cover much of the interior and make it distinct from the older Gothic synagogue nearby.', 'Španělská synagoga byla postavena v 19. století v maurském stylu. Vzory, oblouky a barvy pokrývají velkou část interiéru a odlišují ji od nedaleké gotické synagogy.', '西班牙犹太会堂建于 19 世纪，是摩尔复兴风格建筑。室内的纹样、拱形构件和色彩，与附近哥特式会堂形成明显对比。'],
    ['Where permitted, look along the central aisle towards the decorated arches. Outside, use the small square for the façade.', 'Je-li focení dovoleno, zaberte zdobené oblouky ze střední uličky. Průčelí si prohlédněte z prostranství venku.', '馆内允许摄影时从中轴看装饰拱，外观可在门口小广场拍摄。'],
    ['Approach from Vězeňská and consult your ticket for the museum circuit before entering.', 'Přijďte z Vězeňské a před vstupem si na vstupence zkontrolujte muzejní okruh.', '从 Vězeňská 街走到会堂，进场前核对联票所含站点。'],
    ['After the galleries, visit the Kafka sculpture beside the square or continue through Josefov.', 'Po prohlídce se zastavte u Kafkovy sochy nebo pokračujte Josefovem.', '看完展厅后顺路看广场旁的卡夫卡雕塑，再继续逛约瑟夫城。'],
  ],
  'old-new-synagogue': [
    ['The medieval Old-New Synagogue remains a place of worship. The stepped gable signals the Gothic building outside, while the vaulted hall brings the visitor close to its older architectural fabric.', 'Středověká Staronová synagoga stále slouží bohoslužbám. Zvenčí gotickou stavbu poznáte podle stupňovitého štítu, uvnitř podle klenutého sálu.', '这座中世纪会堂至今仍用于宗教活动。室外看阶梯式山墙，室内看拱顶大厅，是辨认其哥特式建筑的两个重点。'],
    ['From Červená, find a clear line to the stepped gable. Observe the posted rules before photographing inside.', 'Z Červené hledejte volný pohled na stupňovitý štít. Uvnitř se řiďte vyvěšenými pravidly.', '在 Červená 街找无遮挡的角度拍阶梯式山墙，入内先看摄影与参观规则。'],
    ['From Staroměstská, walk into Josefov towards Červená and use the visitor entrance during visiting hours.', 'Ze Staroměstské jděte Josefovem k Červené a v návštěvní době využijte vstup pro veřejnost.', '从 Staroměstská 站走进约瑟夫城，沿 Červená 街在参观时段从游客入口进入。'],
    ['Continue to Široká for the Pinkas Synagogue and cemetery circuit.', 'Pokračujte do Široké k Pinkasově synagoze a hřbitovnímu okruhu.', '接着可走向 Široká 街的平卡斯会堂和旧墓园。'],
  ],
  'pinkas-synagogue': [
    ['The 16th-century synagogue houses a memorial to Jewish victims of the Shoah from the Czech lands. The walls of inscribed names are the central feature and call for time to stop and read.', 'Synagoga ze 16. století hostí památník židovských obětí šoa z českých zemí. Hlavní součást tvoří stěny se jmény, u kterých stojí za to se zastavit.', '这座 16 世纪会堂现设有纪念捷克地区犹太大屠杀遇难者的展陈。写满姓名的墙面是参观核心，适合停下来慢慢读。'],
    ['Take an exterior reference photo from Široká. Inside the memorial, follow staff instructions and give other visitors room.', 'Pořiďte orientační snímek exteriéru ze Široké. V památníku respektujte pokyny a ponechte prostor ostatním.', '外观可从 Široká 街拍摄。室内是纪念空间，按工作人员指引并给其他访客留出空间。'],
    ['Find the entrance on Široká and leave time for the memorial rooms before moving to the next ticketed space.', 'Najděte vstup v Široké a vyhraďte si čas na památník před další zastávkou okruhu.', '在 Široká 街找到入口，先留足看纪念厅的时间再往下一站走。'],
    ['Follow signs towards the Old Jewish Cemetery if your circuit includes it.', 'Pokud je hřbitov součástí okruhu, sledujte značení ke Starému židovskému hřbitovu.', '联票含旧犹太公墓时，按馆内指示步行连接。'],
  ],
  'prague-castle': [
    ['The castle grew over centuries from a fortified seat into a complex of palaces, courtyards and churches. Compare the mass of St Vitus Cathedral with the enclosed courtyards to see the different stages of building.', 'Hrad se po staletí vyvíjel z opevněného sídla v soubor paláců, nádvoří a kostelů. Srovnejte hmotu katedrály sv. Víta s uzavřenými nádvořími.', '布拉格城堡由设防驻地逐步发展为宫殿、庭院与教堂群。将圣维特主教座堂的高大体量与较封闭的庭院对照，更能理解不同营建阶段。'],
    ['From the Third Courtyard, use a wide angle for the cathedral. The eastern descent offers a different view over the city roofs.', 'Ze třetího nádvoří použijte široký záběr na katedrálu. Východní sestup nabízí jiný pohled na střechy města.', '第三庭院适合用广角拍教堂，走到东端下坡时可换拍城区屋顶。'],
    ['Use the Pražský hrad tram stop for the north-side approach, then follow the signs to the courtyards.', 'Od tramvaje Pražský hrad přijďte ze severu a podle směrovek pokračujte na nádvoří.', '从 Pražský hrad 电车站走北侧入口，沿指示进入各座庭院。'],
    ['Walk east along Jiřská towards Lobkowicz Palace and descend towards Malostranská.', 'Pokračujte Jiřskou na východ k Lobkowiczkému paláci a sejděte k Malostranské.', '沿 Jiřská 向东到洛布科维茨宫，再下行到 Malostranská。'],
  ],
  'lobkowicz-palace': [
    ['The palace on Jiřská is part of the castle precinct and presents the Lobkowicz family collections. Its rooms bring paintings, decorative objects and music history together at a domestic scale.', 'Palác v Jiřské patří do areálu Hradu a představuje sbírky rodu Lobkowiczů. V pokojích propojuje malířství, užité umění a dějiny hudby v měřítku šlechtického sídla.', 'Jiřská 街上的洛布科维茨宫属于城堡建筑群，现展出家族收藏。绘画、工艺品和音乐藏品分布在宫殿房间里，能看出贵族宅邸的空间尺度。'],
    ['Use the Jiřská entrance for a landmark photo before entering, and follow the collection’s photography rules indoors.', 'Před vstupem si vyfoťte vchod z Jiřské a uvnitř dodržujte pravidla sbírky.', '进门前从 Jiřská 街拍宫殿入口，进入馆藏展厅后留意摄影规定。'],
    ['Enter the castle precinct and continue east along Jiřská to the palace door.', 'Vstupte do areálu Hradu a po Jiřské pokračujte na východ ke dveřím paláce.', '进入城堡区后沿 Jiřská 向东走到宫殿门口。'],
    ['Choose the collection or the concert before continuing down towards Malostranská.', 'Vyberte si sbírky nebo koncert a poté pokračujte dolů k Malostranské.', '按预订安排看家族收藏或听音乐会，再下行到 Malostranská。'],
  ],
  'wallenstein-garden': [
    ['Created alongside the 17th-century Wallenstein Palace, the garden uses straight axes, a monumental sala terrena and a deliberately rough grotto wall. Rotate between them to see the contrasts of a Baroque garden.', 'Zahrada vznikla u Valdštejnského paláce v 17. století. Přímé osy, monumentální sala terrena a hrubá krápníková stěna vytvářejí výrazný barokní kontrast.', '花园与 17 世纪的瓦伦斯坦宫相连。规整中轴、敞廊大厅和粗糙的人造石窟墙形成对照，是辨认巴洛克园林布局的重点。'],
    ['From the pond edge photograph across the water. At the sala terrena, take a central view of the open arches.', 'U rybníka foťte přes vodu. U saly terreny použijte středový pohled na otevřené oblouky.', '在池边隔水取景，到敞廊大厅时再从中轴正拍开敞拱廊。'],
    ['From Malostranská, use an open garden gate and follow the straight paths towards the sala terrena.', 'Od Malostranské využijte otevřenou bránu a rovnými cestami dojděte k sale terreně.', '从 Malostranská 出站后从当日开放的园门进，沿笔直园路走到敞廊大厅。'],
    ['Continue to the pond and return past the artificial grotto wall before leaving.', 'Pokračujte k rybníku a cestou ven se vraťte kolem krápníkové stěny.', '接着走到池塘，离园前绕到人造石窟墙看一眼。'],
  ],
  'charles-bridge': [
    ['Charles Bridge was commissioned in the 14th century. The stone spans, towers and later rows of statues frame a crossing that still connects Old Town and Lesser Town on foot.', 'Karlův most byl založen ve 14. století. Kamenné oblouky, věže a později osazené sochy rámují pěší spojení Starého Města a Malé Strany.', '查理大桥始建于 14 世纪。石拱、两端桥塔和后来增设的雕像，构成今天仍连接老城区与小城区的步行通道。'],
    ['Start early for a view along the statues. For the complete span, shoot later from the riverbank instead of the crowded deck.', 'Na pohled podél soch se vydejte brzy ráno. Celý most pak vyfoťte raději z nábřeží.', '清早适合沿桥拍雕像与桥塔。想拍完整桥身，随后到河岸取景。'],
    ['Walk from Staroměstská towards the Old Town Bridge Tower and enter beside it.', 'Ze Staroměstské jděte ke Staroměstské mostecké věži a vstupte vedle ní.', '从 Staroměstská 站走向老城桥塔，从塔旁上桥。'],
    ['On the Lesser Town side, take the streets towards Kampa for riverside views.', 'Na malostranské straně pokračujte ulicemi ke Kampě za pohledy od řeky.', '抵达小城区一侧后，沿街下到康帕岛看河景。'],
  ],
  'old-town-square': [
    ['This medieval market square is bordered by buildings from several periods. Pick out the Gothic towers of the Church of Our Lady before Týn, the clock on the town hall and the Rococo Kinský Palace to read the square in layers.', 'Středověké tržiště lemují stavby z různých období. Všimněte si gotických věží Týnského chrámu, orloje na radnici a rokokového paláce Kinských.', '广场由中世纪市场发展而来，边缘汇集不同时代的建筑。可先辨认泰恩教堂哥特双塔、老城市政厅的天文钟与洛可可式金斯基宫。'],
    ['From the square’s centre, frame the Týn towers above the houses. Move closer to the town hall to frame the clock separately.', 'Ze středu náměstí zaberte věže Týna nad domy. Orloj vyfoťte zvlášť z prostoru blíže k radnici.', '先在广场中间拍从屋顶上露出的泰恩双塔，再走到市政厅附近单拍天文钟。'],
    ['From Staroměstská, approach the square along Kaprova and orient yourself at the Jan Hus Memorial.', 'Od Staroměstské přijďte Kaprovou a zorientujte se u pomníku Jana Husa.', '从 Staroměstská 沿 Kaprova 入广场，以扬·胡斯纪念碑辨认方向。'],
    ['Circle towards the town hall’s south side for the clock, then head back into the lanes or continue north to Josefov.', 'Obejděte radnici k orloji na jižní straně a vraťte se do uliček nebo pokračujte na sever do Josefova.', '绕到市政厅南侧看钟，再穿回老城巷道，也可向北接约瑟夫城。'],
  ],
  'museum-kampa': [
    ['Museum Kampa occupies the former Sova Mills on the Vltava. Between the gallery rooms, courtyard and river edge, the site shows both how the mills sat against the water and how exhibition spaces now occupy them.', 'Museum Kampa sídlí v bývalých Sovových mlýnech u Vltavy. Galerie, dvůr a nábřeží ukazují původní vztah mlýnů k vodě i jejich využití pro výstavy.', '康帕博物馆设在伏尔塔瓦河畔的旧索瓦磨坊。展厅、院落与河岸并列，能看出磨坊如何临水布置，以及旧楼怎样改成展览空间。'],
    ['From the Kampa waterfront, shoot the waterside walls and roofline. Check gallery rules before taking interior photos.', 'Z nábřeží Kampy vyfoťte zdi u vody a střechy. Před focením v sálech zkontrolujte pravidla.', '从康帕岛河边拍临水墙体和屋顶线条，室内按展厅摄影规则取景。'],
    ['From Újezd, cross towards Kampa Park and follow the riverside path to the mill entrance.', 'Z Újezdu přejděte do parku Kampa a cestou u vody dojděte ke vstupu do mlýnů.', '从 Újezd 站走进康帕公园，沿河岸步道到旧磨坊入口。'],
    ['Finish in the courtyard, then follow the island paths towards Charles Bridge.', 'Návštěvu zakončete ve dvoře a pak po cestách na Kampě pokračujte ke Karlovu mostu.', '参观后到院子停一下，再沿岛上步道走向查理大桥。'],
  ],
  'st-agnes-convent': [
    ['Founded in the 13th century by Agnes of Bohemia, the convent preserves an early Gothic setting for the National Gallery’s medieval art. Give the plain stone passages and the painted or carved exhibits separate time.', 'Klášter založila ve 13. století Anežka Česká. Raně gotické prostory dnes doplňuje středověké umění Národní galerie. Věnujte čas kamenným chodbám i malovaným a řezaným dílům.', '圣阿涅丝修道院由波希米亚的阿涅丝于 13 世纪创建。早期哥特式空间如今展示国立美术馆的中世纪馆藏，石砌回廊和绘画雕刻都值得分别停留。'],
    ['Use the courtyard for the exterior and look along the vaults where interior photography is permitted.', 'Na exteriér použijte dvůr a tam, kde je focení dovoleno, se podívejte podél kleneb.', '在院中拍建筑外观，馆内允许摄影的地方可沿拱顶纵向取景。'],
    ['From Dlouhá třída, take the quieter streets towards U Milosrdných and find the gallery entrance.', 'Od Dlouhé třídy se klidnějšími ulicemi vydejte do U Milosrdných ke vstupu do galerie.', '从 Dlouhá třída 进入较安静的街巷，走到 U Milosrdných 的画廊入口。'],
    ['Start with the building plan, then visit the medieval galleries and return towards Josefov on foot.', 'Začněte plánem budovy, projděte středověkou expozici a pěšky pokračujte k Josefovu.', '先看建筑平面，再逛中世纪展厅，离开后可步行去约瑟夫城。'],
  ],
  'prague-zoo': [
    ['Prague Zoo opened in Troja in 1931. The grounds spread from the Vltava floodplain up a steep hillside, so the lower and upper sections feel like different walks.', 'Zoo Praha byla otevřena v Troji v roce 1931. Areál sahá od vltavské nivy na strmý svah, takže dolní a horní část působí jako dvě různé procházky.', '布拉格动物园于 1931 年在特罗亚开放，园区从伏尔塔瓦河低地延伸到坡上，因此低区与高区很适合分段游览。'],
    ['Use signed viewing areas and avoid flash or tapping on glass. For a landscape photo, include the hillside from an open public path.', 'Foťte z vyznačených míst, bez blesku a klepání na sklo. Svah vyfoťte z otevřené veřejné cesty.', '在标记的观察区拍摄，不用闪光灯，也不敲玻璃。想表现坡地格局，可从开阔公共步道取景。'],
    ['Use the bus stop by the main entrance and choose a lower loop or an upper-area route from the zoo map.', 'Vystupte u hlavního vchodu a podle mapy vyberte dolní okruh nebo trasu horní částí.', '在主入口旁的公交站下车，先看园图，选低区环线或高区路线。'],
    ['Allow time for a break before moving between levels, then follow signs back to the exit used by your bus.', 'Před přechodem mezi úrovněmi si nechte čas na odpočinek a pak sledujte šipky k výstupu u autobusu.', '上下两区之间留出休息时间，离园前按标志走回接公交的出口。'],
  ],
  'troja-chateau': [
    ['The late-17th-century château uses a Baroque garden axis, a sculpted exterior staircase and a large painted hall. The staircase and façade were composed to be seen from the garden together.', 'Zámek z konce 17. století propojuje barokní osu zahrady, venkovní schodiště se sochami a velký malovaný sál. Schodiště i průčelí vystupují nejlépe při pohledu ze zahrady.', '特罗亚宫建于 17 世纪末，以巴洛克园林中轴、雕塑阶梯和壁画大厅为主要看点。从花园看，阶梯与正面立面原本就是一组构图。'],
    ['Stand on the garden axis for the complete façade, then move to one side to frame the stair sculptures without flattening their relief.', 'Na ose zahrady vyfoťte celé průčelí a potom ze strany zachyťte sochy schodiště s větší hloubkou.', '在花园中轴拍正面全景，再移到侧面拍阶梯雕像，保留立体层次。'],
    ['From Zoologická zahrada bus stop, cross towards the château entrance and check the garden and interior arrangements separately.', 'Od zastávky Zoologická zahrada přejděte ke vstupu do zámku a zvlášť si ověřte přístup do zahrady i dovnitř.', '从 Zoologická zahrada 公交站过街到宫殿入口，分别确认花园与室内参观安排。'],
    ['Walk up the garden axis to the staircase, visit the hall with the relevant admission and return through the garden.', 'Po ose zahrady dojděte ke schodišti, s příslušnou vstupenkou navštivte sál a vraťte se zahradou.', '沿花园中轴到阶梯，持对应门票看壁画大厅，再经花园折返。'],
  ],
  'prague-botanical-garden': [
    ['The municipal botanical garden in Troja brings outdoor collections and the Fata Morgana greenhouse together on a hillside. The structure follows the slope, while the outdoor paths separate different planted habitats.', 'Městská botanická zahrada v Troji spojuje venkovní sbírky a skleník Fata Morgana na svahu. Stavba využívá sklon terénu, venkovní cesty oddělují různá stanoviště.', '特罗亚的市立植物园在坡地上结合室外栽培区与 Fata Morgana 温室。温室顺坡布置，室外步道把不同生境的植物区串了起来。'],
    ['On an outdoor path, shoot along the slope to show the layering of plantings. Inside the greenhouse, give your lens time to adjust to humidity.', 'Venku foťte podél svahu, aby vynikly vrstvy výsadby. Ve skleníku nechte objektiv přivyknout vlhkosti.', '在室外沿坡取景，拍出植物的层次。进温室后可等镜头适应湿度再拍。'],
    ['Check the garden map before leaving the bus stop and choose the gate for your first collection or greenhouse visit.', 'Před odchodem od autobusu si prohlédněte mapu a zvolte vstup podle první sbírky nebo skleníku.', '公交下车后先看园区图，按第一个要逛的栽培区或温室选入口。'],
    ['Follow signed paths between collections and leave extra time for the uphill sections or a separate greenhouse slot.', 'Držte se značených cest mezi sbírkami a nechte si čas na stoupání nebo samostatnou návštěvu skleníku.', '沿标记步道穿过各植物区，为上坡和单独安排的温室参观留出时间。'],
  ],
};

export function nearbyDetail(slug: string, locale: AppLocale) {
  const [history, photograph, approach, onward] = details[slug];
  const index = { en: 0, cs: 1, zh: 2 }[locale];
  return { history: history[index], photograph: photograph[index], approach: approach[index], onward: onward[index] };
}
