import type { TopicContentMap } from './topics-types';

// 中文专题指南。事实与英文版同源：布拉格城市旅游（prague.eu）、国家技术博物馆（NTM）、
// 国家农业博物馆（NZM）、Letenský zámeček 官方站与 Letní Letná 官网。
export const topicsZh: TopicContentMap = {
  viewpoints: {
    h1: '莱特纳公园观景点：在哪里看布拉格桥群',
    metaTitle: '莱特纳公园观景步道｜桥群、节拍器与啤酒花园',
    metaDescription: '想看多座桥沿河展开，去哈纳夫斯基亭旁。想正对 Čechův most，去节拍器。沿啤酒花园向西步行，提前看清陡坡与折返点。',
    intro: '若只想拍一张桥群沿河展开的照片，直接去西侧的哈纳夫斯基亭附近。若想一路看视角变化，从东侧啤酒花园开始，沿河向西走。',
    sections: [
      {
        heading: '1. Letenský zámeček 旁的啤酒花园',
        body: '从 Letenské náměstí 沿 Ovenecká 到博物馆，经 Kostelní 的铺石上坡走过旋转木马。在城堡旁从树隙眺望河对岸屋顶。沿公共步道移动就能换角度，无需在花园找座位。'
      },
      {
        heading: '2. 节拍器与 Čechův most',
        body: '让河保持在左侧。到旧纪念碑基座附近，视线正对 Čechův most，沿桥通往对岸。先在台下停留，再决定是否登高。最后一段是台阶或很陡的坡道。'
      },
      {
        heading: '3. 哈纳夫斯基亭旁的桥群全景',
        body: '继续向西走到 Hanavský pavilon。在亭前公共观景处顺着河道弯曲的方向望去，多座桥就会前后排列。从节拍器过来的这一侧坡更陡。进入亭子建筑另有台阶。'
      },
      {
        heading: '4. Letenská pláň 与回程',
        body: 'Sparta 站附近、体育场对面的空地适合集合。拍桥群要留在临河高地步道上。从啤酒花园走到亭子，含停留建议留 60–90 分钟。想缩短行程可在节拍器折返。'
      }
    ],
    faq: [
      {
        question: '在哪里能把多座桥拍进同一张照片？',
        answer: '去哈纳夫斯基亭旁的公共观景处。先沿弯道找到桥群，再调整焦距。'
      },
      {
        question: '哪里能正对 Čechův most？',
        answer: '在桥头楼梯上方的节拍器附近停下，沿桥望去就是老城方向。'
      },
      {
        question: '看景一定要点饮料吗？',
        answer: '不用。可以走城堡旁的公共步道，或去亭子外的观景处。餐厅座位另按店家规定使用。'
      },
      {
        question: '只去亭子，在哪站下车？',
        answer: '可选 Chotkovy sady，从 Badeniho 入园。柏油路局部不平，观景处附近有坡。'
      },
      {
        question: '不登节拍器高台能继续走吗？',
        answer: '可以。从靠 Letenská pláň 一侧的基座后方绕行。继续去亭子仍会遇到坡道。'
      },
      {
        question: '推婴儿车怎么缩短行程？',
        answer: '从 Korunovační 经内政部楼后入园。选中部步道的一段，赶在西侧陡坡前原路返回。'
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
        label: '布拉格市旅游局：莱特纳无障碍路线',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry 步道与坡度调查',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google 地图：莱特纳公园',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: '2026 年 12 月'
  },

  sunset: {
    h1: '莱特纳公园日落：什么时候来、站在哪里',
    metaTitle: '莱特纳公园日落指南：位置、季节与时间',
    metaDescription: '在莱特纳公园看日落：太阳全年如何移动、该选哪个露台、带什么、天黑后如何返程。',
    intro: '莱特纳是布拉格少数天黑后仍可使用的免费观景点，因此成为全城默认的日落去处。问题是视野朝向东南，一年中只有部分时间太阳真的在你正前方。\n\n以下内容就是关于按季节选择山脊的正确段落。',
    sections: [
      {
        heading: '太阳往哪边落',
        body: '春秋季日落大致在西南、靠近布拉格城堡方向，于是能看到太阳落到城堡背后，同时面前的城市转为金色。盛夏太阳落在西北——观景点背后——画面里没有太阳，但城市亮灯更晚，露台的热闹持续到深夜。冬季日落早且偏南，太阳一落台地很快空场。',
        list: [
          '春/秋：日落朝城堡——综合最佳',
          '夏：太阳在身后；为长光照与深夜城市灯光而来',
          '冬：日落早、山脊风大、人极少',
        ],
      },
      {
        heading: '到达时间',
        body: '晴天周末，啤酒花园旁的墙会在日落前约 30–45 分钟坐满。想要空间，就在日落前一小时到，或改去莱特纳平原西缘——地平线够长，晚到也有位置。冬季要比想象中更早：太阳触碰地平线后二十分钟内桥上的光就没了。',
      },
      {
        heading: '按季节选位置',
        list: [
          '春秋：主墙或亭阁台地——太阳与城市兼得',
          '夏季：莱特纳平原边缘，太阳落下后拍城市灯光',
          '冬季：节拍器平台——城堡一侧最早出彩',
          '阴天：跳过墙，直奔桥灯',
        ],
      },
      {
        heading: '天黑后返程',
        body: '园路夜间开放，但林荫道照明只是中等而非明亮。请沿主散步道走回 Letenské náměstí，不要走小径；冬季晚走请带手电。电车站有夜间班次，出发前用 PID 换乘查询确认当前时间，周末尤甚。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园几点日落？',
        answer: '布拉格全年日落时间相差约四小时，从 12 月下旬约 16:20 到 6 月下旬约 20:20。查好当日时间并提前 45–60 分钟到达。',
      },
      {
        question: '夏天能在莱特纳公园看日落吗？',
        answer: '能，但夏季太阳落在观景点背后。请为长傍晚光线与城市亮灯而来，而不是为太阳本身。',
      },
      {
        question: '莱特纳公园夜里安全吗？',
        answer: '主散步道与台地夜间有人使用，总体可以。走有照明的小路、避开未铺装捷径，在墙上注意手机与相机。',
      },
      {
        question: '看日落需要门票吗？',
        answer: '不需要。公园、步道与全部观景点全天免费。',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here'],
    checked: '2026 年 10 月',
  },

  map: {
    h1: '莱特纳公园地图：入口、步道和地标',
    metaTitle: '莱特纳公园地图｜入口、节拍器与桥群观景点',
    metaDescription: '按从东到西的顺序定位啤酒花园、节拍器和哈纳夫斯基亭。对照公园地图找电车站、平缓入口和陡坡。',
    intro: '下方的 Google 地图链接可打开莱特纳公园。步行时，用下面的捷克语地名分段设点。公园图钉表示整个区域，不能代替入口。',
    sections: [
      {
        heading: '从东往西走，河在左边',
        body: '从啤酒花园旁的 Letenský zámeček 起步，沿步道到 Čechův most 上方的 Pražský metronom，再往西就是看桥群的 Hanavský pavilon。反向走，河在右边。'
      },
      {
        heading: '三个入园方向',
        list: [
          '东侧：Letenské náměstí → Ovenecká → Kostelní 街的博物馆 → 旋转木马旁的短陡坡。',
          '中部：Korunovační → 内政部楼后平缓的柏油路 → 园内主路。',
          '西侧：Chotkovy sady → Badeniho → 西侧步道。注意路面裂缝和横坡。'
        ]
      },
      {
        heading: '看平面地图容易忽略的高差',
        body: '河堤和上方步道在地图上挨得很近，正对 Čechův most 的楼梯连接两个高度。到了公园还得再上一级才能登节拍器基座。往亭子走，临近观景点也有陡坡。'
      },
      {
        heading: '在远离河岸的一侧集合',
        body: 'Letenská pláň 是体育场对面的开阔地。在 Sparta 站集合时，记得说清楚在马路哪一边。看河景还要继续往 Letenské sady 里面走。'
      }
    ],
    faq: [
      {
        question: '查公园本身，输入什么名字？',
        answer: '查布拉格七区的 Letenské sady。搜 Letenská pláň 会定位到相邻的开阔地。'
      },
      {
        question: '啤酒花园旁的地标叫什么？',
        answer: '搜 Letenský zámeček。从博物馆过来，入园时可以用旋转木马辨认方向。'
      },
      {
        question: '亭子在节拍器东边吗？',
        answer: '在西边。往 Hanavský pavilon 走时，伏尔塔瓦河在左手边。'
      },
      {
        question: '想避开河边楼梯，先定位哪里？',
        answer: '从 Korunovační 出发，走内政部大楼后面。确认导航路线一直留在高地上。'
      },
      {
        question: '市旅游局路线上的洗手间在哪里？',
        answer: '市旅游局标出圣托马斯棱堡附近 Na Baště 的洗手间，通行条件为部分无障碍。出发前确认开放时间。'
      },
      {
        question: '纸质地图上印的电车线路还能照用吗？',
        answer: '纸质地图可用来辨认步道。电车班次请在 PID 按站名和出行日期查询。'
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
        label: 'PID 公共交通查询',
        url: 'https://pid.cz/en/'
      },
      {
        label: '布拉格市旅游局：莱特纳无障碍路线',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry 步道与坡度调查',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google 地图：莱特纳公园',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: '2026 年 12 月'
  },

  'getting-here': {
    h1: '莱特纳公园怎么去？电车、地铁接驳与步行入口',
    metaTitle: '布拉格莱特纳公园交通｜电车下车站与地铁 A 线换乘',
    metaDescription: '从 Hradčanská 转电车，去啤酒花园、找平缓入口或到西侧看桥群，该在哪站下车？按目的地选择去程和回程。',
    intro: '查电车之前先选好入园后要去的第一站。地图上河边车站离观景台很近，实际可能还隔着一长段上山楼梯。',
    sections: [
      {
        heading: '地铁 A 线在 Hradčanská 换乘',
        body: '找往 Sparta、Letenské náměstí 方向的电车，上车前看该班次的停靠站。从公交站或火车站出发，可在 PID 直接输入最后要下车的电车站，查询完整换乘方案。'
      },
      {
        heading: '去啤酒花园还是体育场？',
        body: '去啤酒花园在 Letenské náměstí 下车，沿 Ovenecká 走向博物馆，穿过 Kostelní，走旋转木马旁的铺石短坡，再往 Letenský zámeček 走。若在体育场对面的 Letenská pláň 集合，选 Sparta 站。'
      },
      {
        heading: '想少爬坡，从哪里进？',
        body: '从 Milady Horákové 路上的 Korunovační 站出发，沿内政部大楼后方的平缓柏油路进入公园中部。推婴儿车走这里，可以避开博物馆前的上坡。'
      },
      {
        heading: '从河边上山，或从西侧入园',
        body: '从老城过 Čechův most，正对节拍器下方的楼梯。若先去哈纳夫斯基亭，单独查到 Chotkovy sady 的班次，从 Badeniho 入园。入口高差小，接近亭子时仍有坡。'
      }
    ],
    faq: [
      {
        question: '去啤酒花园，导航终点填哪里？',
        answer: '电车行程填 Letenské náměstí，下车后步行导航改填 Letenský zámeček。广场和园内建筑是两个地点。'
      },
      {
        question: '地铁能直达园内吗？',
        answer: '不能。乘 A 线到 Hradčanská，再按要去的入口换电车。'
      },
      {
        question: '遇到改线还能照原计划换车吗？',
        answer: '在 PID 按出行日期和时间重新查询，同时核对上车站和下车站，改线可能影响两端。'
      },
      {
        question: '选低地板电车就能全程无障碍吗？',
        answer: '还要核对所乘方向两端站台的通行条件。想从平缓路面入园，可先查 Korunovační。'
      },
      {
        question: '能从另一站回程吗？',
        answer: '可以。经节拍器向西走到亭子后，先查 Chotkovy sady 的回程班次，再往 Badeniho 走。'
      },
      {
        question: '能沿河边自行车道直接骑到观景台吗？',
        answer: '沿河车道在山下，Čechův most 正前方是台阶。出发前要另查适合骑行的上山路线。'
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
        label: 'PID 公共交通查询',
        url: 'https://pid.cz/en/'
      },
      {
        label: '布拉格市旅游局：莱特纳无障碍路线',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry 步道与坡度调查',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google 地图：莱特纳公园',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: '2026 年 12 月'
  },

  parking: {
    h1: '莱特纳公园停车指南：停车区、停车场与 P+R',
    metaTitle: '莱特纳公园停车指南：蓝区、收费场与 P+R',
    metaDescription: '在莱特纳公园周边停车：居民优先蓝区、很快停满的收费停车场、P+R 方案、活动日封路，以及如何官方查询当前收费标准。',
    intro: '停车是莱特纳最常见的实际问题，坦白说答案很短：不要指望路边停车。Letná 与 Holešovice 大部分街道是工作日执法的居民优先蓝区，访客车位很少。\n\n请用本页在开车前定好策略，而不是到场再找空位。',
    sections: [
      {
        heading: '路边停车：蓝区意味着什么',
        body: 'Letná 与 Holešovice 的蓝区（modré zóny）主要供居民使用、工作日执法。访客可使用有停车盘或付费的标线车位，但容量有限且很早停满。收费标准、时限与区域边界由城市设定、年内多次变动——请以现场标志为准，本页信息也不例外。',
      },
      {
        heading: '收费停车场',
        list: [
          '体育场与 Letenské náměstí 附近的收费场是最近选择，但晴天周末很快停满',
          '演唱会、球赛或节庆日，它们在活动开始前很久就满了',
          '大型活动日请按「步行范围内无车位」规划',
        ],
      },
      {
        heading: 'P+R：通常总体更快',
        body: '把车停在 P+R Nádraží Veleslavín 或 P+R Nádraží Holešovice，再换 A 线地铁或电车完成最后一段。两处均为全天停车设计，并直连接达莱特纳的线路。对多数游客（尤其带行李或孩子）这是最省心的方案。',
      },
      {
        heading: '如何官方查询收费',
        body: '布拉格通过城市交通主管部门公布停车区图与当前费率；路面标志永远是最终依据。出发前两者都看，不确定就选 P+R——一张蓝区罚单远比一天 P+R 贵。',
      },
      {
        heading: '活动日',
        body: '莱特纳平原的大型活动会带来临时封路与交通管制。当天请视附近停车为不可用，改用 P+R，并预期电车双向拥挤。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园有免费停车吗？',
        answer: '不可靠。附近多数街道为工作日执法的居民蓝区，少量免费位也很早停满。P+R 通常是实际答案。',
      },
      {
        question: '莱特纳公园附近停车多少钱？',
        answer: '收费场与访客车位的费率由城市设定、一年内多次调整。请在官方停车信息或现场标志上查当前价格。',
      },
      {
        question: '去莱特纳公园最佳 P+R 是哪个？',
        answer: 'P+R Nádraží Veleslavín 或 P+R Nádraží Holešovice，两者都接驳 A 线地铁或通往 Letenské náměstí 的电车。',
      },
      {
        question: '演唱会那天能在莱特纳停车吗？',
        answer: '请当作不能。活动日莱特纳平原周边封路，最近停车场数小时前即满。',
      },
    ],
    related: ['getting-here', 'map', 'events', 'letenska-plan', 'accessibility'],
    sources: [
      { label: 'PID——出行信息', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Google 地图——Letná Park', url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA' },
    ],
    checked: '2026 年 10 月',
  },

  'letenska-plan': {
    h1: '莱特纳平原（Letenská pláň）：公园旁边那块平地是做什么的',
    metaTitle: '莱特纳平原解析：与莱特纳公园的区别',
    metaDescription: '什么是 Letenská pláň、它与 Letenské sady 有何不同：这块用于运动、市集与露天演唱会的开阔平地，以及两者如何步行相连。',
    intro: '搜「letenská pláň」会找到与莱特纳公园同一座山——但不是同一个地方。Letenské sady 是沿崖壁的阶梯式公园；Letenská pláň 是其正西侧的大片开阔平地。\n\n多数游客把两者当作连续的「莱特纳地区」一起体验，这正是两个名字被混用的原因。',
    sections: [
      {
        heading: '一句话区别',
        body: 'Letenské sady = 有观景墙、散步道与亭阁的公园。Letenská pláň = 用于运动、市集、滑板与露天演唱会的大片开阔地。公园是看景的地方，平原是布拉格办大型户外活动的地方。',
      },
      {
        heading: '平原上发生什么',
        list: [
          '露天演唱会与音乐节，多在夏季',
          '季节性市集与游园式活动',
          '运动场与节拍器下方的滑板区',
          '日常：遛狗、放风筝、跑步、踢球',
        ],
      },
      {
        heading: '两者如何相连',
        body: '从观景墙向西沿左手边散步道走，平原就在右侧展开。地面平坦，铺装与草地混合，双向过渡都很轻松。平原北缘最近的电车站是 Chotkovy Sady（电车 2、12、18、20、97），Hradčanská 地铁距节庆区步行约十二分钟。',
      },
      {
        heading: '活动日预期',
        body: '活动期间部分平原封闭、电车拥挤、噪声传遍全山。如果你是为安静观景而来，出行前请查活动情况——公园本身通常开放，但氛围完全不同。',
      },
    ],
    faq: [
      {
        question: 'Letenská pláň 就是莱特纳公园吗？',
        answer: '不是。Letenská pláň 是 Letenské sady 以西的开阔平地。两者在同一座山上相邻，通常一起游览，但是用途不同的两个区域。',
      },
      {
        question: 'Letenská pláň 为什么出名？',
        answer: '它是布拉格主要户外活动场地——露天演唱会、音乐节与市集——并且在节拍器安装前曾立有斯大林纪念碑。',
      },
      {
        question: 'Letenská pláň 具体在哪里？',
        answer: '在布拉格七区莱特纳高原上 Letenské sady 正西侧，位于公园与 Strahov 一侧之间。',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná——实用信息（场地与站点）', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: '2026 年 10 月',
  },

  'beer-garden': {
    h1: '莱特纳啤酒花园：带布拉格全景的露台',
    metaTitle: '莱特纳啤酒花园：露台、季节与须知',
    metaDescription: '莱特纳啤酒花园须知：位置、景观、季节性开放、柜台点单方式，以及关闭或客满时附近的替代选择。',
    intro: '莱特纳的啤酒花园是许多人傍晚上山的理由：一个环绕莱特纳城堡的大型露天啤酒花园，位于 Letenské sady 东端，与观景墙共享同一片东南向全景。',
    sections: [
      {
        heading: '位置与体验',
        body: '花园环绕新文艺复兴式莱特纳城堡（Letenské sady 341），城堡一层设有餐厅。座位是树下的长桌，视野越过伏尔塔瓦河到老城桥群。不收门票——只在柜台点单付费。',
        list: [
          '距 Letenské náměstí 电车站平坦步行约五分钟',
          '城堡一层部分无障碍；上层只能走楼梯',
          '台地旁有儿童游乐场',
        ],
      },
      {
        heading: '开放时间与季节',
        body: '运营为季节性且看天气——大致春季到初秋，冬季缩短或关闭。确切时间由经营方设定并在季内调整，请把任何 published 时间表视为参考，当天以经营方官网或现场告示为准。',
      },
      {
        heading: '实用提示',
        list: [
          '温暖周末视野最好的座位最先满——日落前到达',
          '刷卡与现金都常见，但售货亭请备些现金',
          '旺季晚上并桌是常态：这是啤酒花园，不是餐厅',
          '垃圾请入桶——草坪是本地人的客厅',
        ],
      },
      {
        heading: '附近替代',
        body: '若花园关闭或客满，沿公园走一段、圣托马斯棱堡附近的 Na Baště 餐饮点有露天座，散步道上还有售卖咖啡与小食的售货亭。想完全不消费，观景墙旁的草坪自带饮食坐坐即可。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园啤酒花园在哪里？',
        answer: '环绕 Letenské sady 东端的莱特纳城堡（Letenské sady 341），距 Letenské náměstí 电车站步行约五分钟。',
      },
      {
        question: '莱特纳啤酒花园冬天开吗？',
        answer: '通常不开或时间极短。露台是季节性的，寒冷月份出行前请向经营方确认。',
      },
      {
        question: '莱特纳啤酒花园要门票吗？',
        answer: '不要。入场免费，只付柜台点单费用。',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities'],
    sources: [
      { label: 'Letenský zámeček——经营方官网', url: 'https://www.letenskyzamecek.cz/' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  metronome: {
    h1: '布拉格节拍器：莱特纳上的历史与现状',
    metaTitle: '布拉格节拍器（莱特纳）：历史、尺寸与参观',
    metaDescription: '莱特纳公园的节拍器：1991 年动态雕塑立于斯大林纪念碑基座之上，尺寸数据、下方滑板区，以及如何到达平台。',
    intro: '节拍器是莱特纳山脊上建造过的最大的构筑物——而它是为了取代一个更大的东西而建。它立在 1962 年拆除的斯大林纪念碑的混凝土基座上，如今既是布拉格最知名的免费观景点之一，也是著名滑板点。',
    sections: [
      {
        heading: '它是什么',
        body: '节拍器是 Vratislav Karel Novák 的动能雕塑，1991 年安装。含摆锤总高约 25 米、重约 7 吨；摆锤以 60 度弧摆动，由带两吨配重的摇臂平衡，驱动机构置于金字塔形基座内。它也被人称作「时间机器」。',
      },
      {
        heading: '为什么立在这里',
        body: '基座是斯大林纪念碑的遗存——一座 15.5 米花岗岩雕像，1955 年 5 月 1 日揭幕，1962 年底拆除。城市没有移走基座，也没有重建一座宏伟纪念物，而是在其上安放了一个非永久、会动的物体。这个玩笑正是意义的一部分：节拍器计时，是对一个宣称历史已经终结的政权的安静评注。',
      },
      {
        heading: '参观平台',
        list: [
          '四面均为台阶或极陡坡道——平台并非无台阶',
          '下方是正在使用的滑板场，预期滑板、自行车与观众',
          '视野沿河湾朝西南，远处为布拉格城堡剪影',
          '蓝调时刻最佳，此时摆臂被照亮',
        ],
      },
      {
        heading: '下方的滑板文化',
        body: '节拍器下方的平地是中欧最知名的滑板场地之一，已持续数十年。这是共享公共空间：滑板者优先使用坡道，但步行穿过也属正常。夏季该处还举办替代性节目与小型活动。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园的节拍器是什么？',
        answer: 'Vratislav Karel Novák 1991 年的动能雕塑，立于被拆除的斯大林纪念碑基座上，含摆锤高约 25 米。',
      },
      {
        question: '节拍器就是斯大林纪念碑吗？',
        answer: '不是。它取代了 1955 年揭幕、1962 年拆除的斯大林纪念碑，仅存混凝土基座。',
      },
      {
        question: '能上节拍器平台吗？',
        answer: '能，但四面都是台阶或极陡坡道，不适合轮椅与婴儿车；平台下方可自由观看。',
      },
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: '布拉格城市旅游——Letná', url: 'https://prague.eu/en' },
    ],
    checked: '2026 年 10 月',
  },

  'hanavsky-pavilion': {
    h1: '哈纳夫斯基亭阁：莱特纳的铸铁观景亭',
    metaTitle: '哈纳夫斯基亭阁（莱特纳）：历史、台地与通行',
    metaDescription: '莱特纳公园的哈纳夫斯基亭阁：1891 年铸铁混凝土展览建筑、亭前台地、两侧坡道差异与当前开放情况。',
    intro: '哈纳夫斯基亭阁是 Letenské sady 内唯一重要的历史建筑——一座 1891 年的铸铁与混凝土展览厅，立于公园西南角岩台上，亭前小台地被布拉格城市旅游列为莱特纳一侧最美观景点之一。',
    sections: [
      {
        heading: '建筑',
        body: '该亭由 Komárov 铁厂为 1891 年布拉格领地百年博览会（Jubilee Territorial Exhibition）制作的展览与推广亭。它是布拉格历史上第一座以铸铁与混凝土建造的建筑，装饰性新巴洛克造型对工业产品而言刻意异域。它矗立于莱特纳平原的岩台上，与主散步道稍隔开。',
      },
      {
        heading: '台地',
        body: '亭前小台地俯瞰老城与部分小城区，两侧树木形成天然画框，是高原上拍长焦压缩城市的最佳位置——也最安静，因为多数游客止步于主墙。',
      },
      {
        heading: '到达与坡度',
        list: [
          '从节拍器方向：铺装步道坡度约为博物馆方向两倍',
          '从博物馆一侧：约一百米铺装步道，上升约 6%',
          '通往亭阁本体有台阶；台地可由步道到达',
        ],
      },
      {
        heading: '开放与现状',
        body: '亭阁为受保护历史建筑，内部以文化与商业用途对外出租并时有变动。不要假定能进入——请把台地当作观景点，并当天确认是否有开放活动。',
      },
    ],
    faq: [
      {
        question: '哈纳夫斯基亭阁是什么？',
        answer: '为 1891 年布拉格领地百年博览会由 Komárov 铁厂建造的铸铁混凝土展览亭，是布拉格第一座此类结构的建筑。',
      },
      {
        question: '哈纳夫斯基亭阁观景免费吗？',
        answer: '免费。亭外台地为公共、全天开放；能否进入建筑内部则取决于当前用途。',
      },
      {
        question: '哈纳夫斯基亭阁轮椅可达吗？',
        answer: '博物馆一侧长步道约 6% 上升且为铺装，但亭阁本体需走台阶；节拍器一侧坡道约为两倍陡。',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: '布拉格城市旅游——Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: '2026 年 10 月',
  },

  'walking-route': {
    h1: '莱特纳公园步行路线：一圈 3 公里、60–90 分钟',
    metaTitle: '莱特纳公园步行路线：3 公里环线与距离',
    metaDescription: '莱特纳公园完整步行路线：从 Letenské náměstí 出发，经观景墙、节拍器、哈纳夫斯基亭阁与啤酒花园，附距离、坡度与缩短版方案。',
    intro: '这条环线适合几乎所有人：搭电车到达，穿园到观景墙，沿山脊走到节拍器，再经亭阁返回，最后停在啤酒花园。全程约三公里园路，步行节奏 60–90 分钟。\n\n路线基本平坦。唯一真正的爬坡是你从 Hradčanská 地铁而非电车出发时的那段。',
    sections: [
      {
        heading: '路线分步',
        list: [
          '起点：Letenské náměstí 电车站——经主林荫道入园（0 分钟）',
          '穿 Letenské sady 到崖壁上的观景台地（5 分钟，平坦）',
          '沿山脊向西下行至节拍器平台（10 分钟）',
          '经哈纳夫斯基亭阁及其台地沿低处步道返回（5 分钟）',
          '在莱特纳城堡周围啤酒花园露台休息（10 分钟）',
          '穿到莱特纳平原看开阔地平线（5 分钟）',
          '日落前最后半小时回到观景墙',
          '终点：步行下山至小城区，或回电车站',
        ],
      },
      {
        heading: '距离、时间与强度',
        body: '约三公里园路，几乎全部铺装；若搭电车到达，累计爬升不足 50 米。不停约 60 分钟，停下小酌约 90 分钟，若等日落则需预备半个傍晚。山脊暴露多风——夏季也请带一件外套。',
      },
      {
        heading: '缩短版',
        list: [
          '30 分钟：电车到 Letenské náměstí，直走去观景墙再返回',
          '60 分钟：上述环线去掉莱特纳平原延伸段',
          '半日：加 Kostelní 街的国家技术博物馆与旋转木马',
        ],
      },
      {
        heading: '路面与天气',
        body: '主散步道为沥青或马赛克铺装；部分小径未铺装，雨后泥泞。整条路线冬季可用，但暴露段寒冷、天黑早——计划在日落前离开山脊。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园步行路线多长？',
        answer: '约三公里园路，含停留 60–90 分钟。',
      },
      {
        question: '莱特纳公园步行难吗？',
        answer: '不难。搭电车到 Letenské náměstí 时路线基本平坦且铺装；只有节拍器平台与亭阁涉及台阶或陡坡。',
      },
      {
        question: '能推婴儿车走莱特纳吗？',
        answer: '能，从 Letenské náměstí 的主散步道可以。节拍器平台与部分小径不适合——请走低处路线返回。',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka'],
    checked: '2026 年 10 月',
  },

  'from-old-town': {
    h1: '从老城步行到莱特纳公园',
    metaTitle: '老城到莱特纳公园：步行路线与交通方案',
    metaDescription: '从布拉格老城到莱特纳公园：过河上山的步行路线、所需时间，以及更快的电车与地铁替代方案。',
    intro: '莱特纳位于左岸、老城以北，因此到达意味着过伏尔塔瓦河并爬约四十米。步行是 20–30 分钟的愉快路程，一路有河景——也是唯一能让你理解「公园为何在这里」的进山方式。',
    sections: [
      {
        heading: '步行路线',
        body: '从老城朝河方向走，在中央桥梁之一过河——若你已在查理大桥附近，这是最自然的选择。到对岸后穿过小城区继续朝城堡一侧，再向东北爬上高原。最后一段穿过莱特纳下方的街道，坡度稳定而不陡，出口靠近公园东端的啤酒花园。',
        list: [
          '距离：约 2.5 公里',
          '时间：正常步速 20–30 分钟，含停留更久',
          '爬升：从河面到台地约 40 米',
          '路面：城市街道与台阶——穿平底鞋，勿穿高跟',
        ],
      },
      {
        heading: '交通替代',
        body: '若不想步行，可从 Staroměstská 或 Můstek 乘 A 线地铁到 Hradčanská 或 Malostranská 再上山，或搭电车到 Letenské náměstí。当天请在 PID 换乘查询确认线路——老城电车站常因施工调整。',
      },
      {
        heading: '步行时机',
        body: '最佳版本是下午晚些：趁光线尚好过桥，在街道阴凉中上山，日落前最后一小时到达台地。冬季请更早出发——你还在爬坡时光就没了。',
      },
      {
        heading: '与城堡串联',
        body: '穿过小城区上山会把你带到城堡一侧，因此同一下午加游布拉格城堡或城堡花园很轻松。若想之后继续步行去城堡，请参见专门的城堡路线页。',
      },
    ],
    faq: [
      {
        question: '老城到莱特纳公园多远？',
        answer: '约 2.5 公里——过河上山步行 20–30 分钟。',
      },
      {
        question: '老城到莱特纳公园最快怎么走？',
        answer: 'A 线地铁从 Staroměstská 或 Můstek 到 Hradčanská，再步行十分钟上山；或搭电车到 Letenské náměstí。',
      },
      {
        question: '能从查理大桥走到莱特纳公园吗？',
        answer: '能。过查理大桥，穿小城区继续，向东北爬上高原——约 30 分钟。',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: '布拉格城市旅游——查理大桥', url: 'https://prague.eu/en/objevujte/charles-bridge-karluv-most/' },
    ],
    checked: '2026 年 10 月',
  },

  accessibility: {
    h1: '轮椅与婴儿车游莱特纳公园',
    metaTitle: '莱特纳公园无障碍路线｜平缓入口、坡道与洗手间',
    metaDescription: '从 Korunovační 沿平缓步道入园，绕开节拍器高台。出发前了解博物馆与哈纳夫斯基亭附近的陡坡、回程和洗手间条件。',
    intro: '若想尽量少爬坡，从 Korunovační 进入，走公园中部柏油路，再原路返回。市旅游局介绍的博物馆环线从另一处出发，途中有上坡。',
    sections: [
      {
        heading: '从 Korunovační 进出的小段往返路线',
        body: '从 Milady Horákové 沿内政部楼后的平缓柏油路进园。到主步道后可选一张长椅作集合点。想避开节拍器旁的坡，走靠 Letenská pláň 一侧的基座后方。到下河边的路口前就折返。'
      },
      {
        heading: '博物馆环线与 Kostelní 上坡',
        body: '布拉格市旅游局介绍的 2.9 公里路线从 Letenské náměstí 经 Ovenecká 到博物馆。其资料记载技术博物馆对面约 20 米路段坡度约 6%。Přes bariéry 调查则记录这里一段约 30 米的铺石路坡度达 15%。两者可能测量了不同路段。若需要稳定缓坡，建议改走中部入口。'
      },
      {
        heading: '节拍器基座与亭子是两处不同的上坡',
        body: '步道从节拍器下方经过。登台要走楼梯或很陡的坡道。再往西，从节拍器通往哈纳夫斯基亭这一侧的坡度接近另一侧（约 6%）的两倍。可直接略过这段支路。进入亭子建筑另有台阶。'
      },
      {
        heading: '路面与乘车检查',
        body: '从 Chotkovy sady 经 Badeniho 入园，起初高差不大，但柏油路裂缝和横坡可能让轮椅难以保持方向。在 PID 查询低地板班次及上下车站台的通行条件，回程方向另查。'
      }
    ],
    faq: [
      {
        question: '哪个入口能避开博物馆上坡？',
        answer: '选 Milady Horákové 路上的 Korunovační 站，沿内政部楼后平缓的柏油路进园。'
      },
      {
        question: '必须走完 2.9 公里吗？',
        answer: '不必。可只走中部主步道的一段，沿原路返回，为回电车站留足体力。'
      },
      {
        question: '节拍器下方的步道能平缓登台吗？',
        answer: '不能。若无法应付楼梯或陡坡，请停留在台下，沿基座后方继续走高地步道。'
      },
      {
        question: '看桥群必须进入亭子餐厅吗？',
        answer: '观景处在哈纳夫斯基亭外面。即使避开餐厅入口的楼梯，去观景处仍有坡。'
      },
      {
        question: '哪里有部分无障碍洗手间？',
        answer: '市旅游局列出圣托马斯棱堡附近的 Na Baště。入口前石板缝较宽。出行前请确认开放时间和厕间尺寸是否适用。'
      },
      {
        question: '推车回程适合下到河边吗？',
        answer: '通往 Štefánikův most 的小路和台阶很陡。建议沿高地步道回到选好的电车站。'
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
        label: 'PID 公共交通查询',
        url: 'https://pid.cz/en/'
      },
      {
        label: '布拉格市旅游局：莱特纳无障碍路线',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry 步道与坡度调查',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google 地图：莱特纳公园',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: '2026 年 12 月'
  },

  'opening-hours-fees': {
    h1: '莱特纳公园开放时间与费用：按设施分开说',
    metaTitle: '莱特纳公园开放时间与门票（2026）',
    metaDescription: '莱特纳公园什么免费、什么收费：公园与观景点 24 小时免费开放，啤酒花园、旋转木马与博物馆各有自己的开放时间与票价。',
    intro: '莱特纳不是只有一个开放时间的单一场所，这是游览前最该理解的一点。公园本身从不关闭也从不收费；园内与周边的事物各有经营者、时间与票价。',
    sections: [
      {
        heading: '公园与观景点',
        body: 'Letenské sady 与 Letenská pláň 是公共市政绿地：每天 24 小时、全年开放，免费。台地、散步道与开阔地均无门、无闭园、无门票。',
      },
      {
        heading: '有时间与价格的部分',
        list: [
          '莱特纳啤酒花园——季节性露台，无门票，点单付费',
          '莱特纳旋转木马——2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日运营；单次 120 捷克克朗，仅现场购票',
          '国家技术博物馆——收费，通常周一闭馆；当前时间查 ntm.cz',
          '国家农业博物馆——收费，查 nzm.cz',
          'Restaurace Praha（Expo 58 展馆）——餐厅与画廊各自开放时间',
        ],
      },
      {
        heading: '临时活动',
        body: '莱特纳平原的演唱会、音乐节与市集按主办方日程运行，并可能封闭部分高原。活动时间由主办方而非城市公园设定，请查具体活动页面。',
      },
      {
        heading: '实际意义',
        body: '你可以在任何时刻免费游览莱特纳，包括清晨与深夜。若想要啤酒花园、旋转木马或博物馆，则按它们的开放时间安排——并当天确认，因为季节性经营者改时间很少提前通知。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园几点开关门？',
        answer: '不关门。公园与观景台地每天 24 小时、全年、免费开放。',
      },
      {
        question: '莱特纳公园免费吗？',
        answer: '进入免费。只有消费项目付费——啤酒花园、旋转木马、博物馆与活动都是独立收费设施。',
      },
      {
        question: '莱特纳旋转木马什么时候开？',
        answer: '2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日；单次 120 克朗，仅现场购票。',
      },
      {
        question: '莱特纳晚上有什么开放吗？',
        answer: '公园本身开放，台地是热门夜间去处。啤酒花园、旋转木马与博物馆都是日间设施。',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events'],
    sources: [
      { label: 'NTM——莱特纳旋转木马（时间与票价）', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM——开放时间', url: 'https://www.ntm.cz/' },
    ],
    checked: '2026 年 10 月',
  },

  facilities: {
    h1: '莱特纳公园设施：厕所、饮水、游乐场与垃圾桶',
    metaTitle: '莱特纳公园设施：厕所、饮水、游乐场',
    metaDescription: '莱特纳公园周边的厕所、游乐场、餐饮点与垃圾桶位置，哪些是季节性开放，以及你该自带什么。',
    intro: '莱特纳是城市公园而非受管理景区，因此设施有限且部分季节性。老实说：厕所与餐饮只有两三处，游乐场很好，其他别指望——请自带饮水并带走垃圾。',
    sections: [
      {
        heading: '厕所',
        body: 'Na Bašťe 餐饮点（圣托马斯棱堡附近）的公共厕所为部分无障碍（厕间宽约 157 厘米，有折叠与固定扶手）。啤酒花园与城堡餐厅有顾客设施。高原其他地方的厕所不要指望，冬季尤甚。',
      },
      {
        heading: '饮水',
        body: '公园内没有可靠的饮水点网络。夏季请自带饮水——尤其走完整圈或带孩子时——并在博物馆咖啡区或回城后补水。',
      },
      {
        heading: '游乐场',
        body: '圣托马斯棱堡附近岔口、直沥青路沿线有一座大型创意游乐场，是无障碍路线上的亲子停靠点。莱特纳城堡周围啤酒花园旁还有一座较小游乐场。',
      },
      {
        heading: '餐饮与垃圾桶',
        list: [
          'Na Bašťe——圣托马斯棱堡附近带露天座的餐饮点',
          '公园东端啤酒花园与城堡餐厅',
          '主散步道上的售货亭，多为季节性',
          '热门点设桶；人少时请把垃圾带走',
        ],
      },
      {
        heading: '该带什么',
        body: '水、一件挡风外套（山脊风大）、一个小垃圾袋。冬季请带手电——林荫道照明中等，小径则真的黑。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园有厕所吗？',
        answer: '有——Na Bašťe（圣托马斯棱堡附近）的公共厕所为部分无障碍，啤酒花园与城堡餐厅有顾客设施。',
      },
      {
        question: '莱特纳公园有直饮水吗？',
        answer: '不可靠。请自带饮水，夏季尤甚，并在博物馆区或回城后补水。',
      },
      {
        question: '莱特纳公园有游乐场吗？',
        answer: '有。圣托马斯棱堡附近一座大型游乐场，莱特纳城堡啤酒花园旁一座较小的。',
      },
    ],
    related: ['accessibility', 'with-kids', 'picnic', 'map', 'opening-hours-fees'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  'with-kids': {
    h1: '带孩子游莱特纳公园：游乐场、婴儿车与节奏',
    metaTitle: '带孩子游莱特纳公园：游乐场与婴儿车路线',
    metaDescription: '带孩子游览莱特纳公园：两座游乐场、婴儿车友好路线、旋转木马、厕所，以及一个家庭下午的节奏安排。',
    intro: '莱特纳适合带孩子，因为它开阔、该平的地方平、且免费。诀窍是用公园东段——游乐场、啤酒花园露台与旋转木马——并推着婴儿车跳过节拍器平台。',
    sections: [
      {
        heading: '亲子环线',
        body: '搭电车到 Letenské náměstí，先去圣托马斯棱堡旁游乐场放电，继续到莱特纳城堡周围啤酒花园喝一杯并玩第二座游乐场，再走到莱特纳平原草地奔跑。这一段全部平坦铺装。',
        list: [
          '距离：走完整圈约 2 公里',
          '路面：沥青与马赛克铺装，此路线无台阶',
          '厕所：Na Bašťe（部分无障碍）与城堡餐厅',
        ],
      },
      {
        heading: '婴儿车友好与否',
        body: '从 Letenské náměstí 到观景墙的散步道无台阶且平坦，轮椅与婴儿车可行。节拍器平台四面台阶或极陡坡道，部分小径未铺装、雨后泥泞。推车家庭请走低处路线返回。',
      },
      {
        heading: '旋转木马',
        body: '莱特纳旋转木马是 1892 年的木制旋转木马，位于原十二边形木亭内，2026 年季（5 月 1 日至 9 月 28 日）周五、周六、周日与公共假日运营。单次 120 克朗，现场购票。它位于 Letenské sady、国家技术博物馆对面。',
      },
      {
        heading: '节奏与实务',
        list: [
          '含休息的亲子环线约需两小时',
          '山脊风大——夏季也带外套',
          '无可靠饮水点；请带水',
          '看顾孩子远离观景墙',
        ],
      },
    ],
    faq: [
      {
        question: '莱特纳公园适合孩子吗？',
        answer: '适合。两座游乐场、开阔草地、季节性旋转木马，以及从电车站平坦铺装的路线。',
      },
      {
        question: '能推婴儿车上莱特纳观景台吗？',
        answer: '能，从 Letenské náměstí 的路线无台阶。请避开四面台阶或陡坡的节拍器平台。',
      },
      {
        question: '莱特纳旋转木马什么时候开？',
        answer: '2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日；单次 120 克朗，现场购票。',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'NTM——莱特纳旋转木马', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  picnic: {
    h1: '莱特纳公园野餐：铺开的地点与须知',
    metaTitle: '莱特纳公园野餐：草坪选择、规则与补给',
    metaDescription: '在莱特纳公园野餐：哪些草坪好用、当地对烧烤与酒精的规定、垃圾处理，以及附近哪里买补给。',
    intro: '在草地上野餐正是莱特纳存在的意义——至少对布拉格人如此。温暖傍晚草坪上铺满毯子，没人介意，只要你遵守基本规矩。\n\n本页讲坐哪里、什么真的被允许，以及如何不当那个被人吐槽的人。',
    sections: [
      {
        heading: '在哪里铺开',
        list: [
          '公园中部散步道沿线草坪——离观景墙最近',
          '莱特纳平原开阔草地——空间大、风大、工作日人少',
          '莱特纳城堡周围台地——靠近游乐场与啤酒花园',
          '避开运动场与节拍器下方滑板区',
        ],
      },
      {
        heading: '规则与礼仪',
        body: '莱特纳是市政绿地，适用普通公园规则：禁止烧烤与明火、按告示避免玻璃制品上草坪、犬只必要时系绳、不得损坏树木草坪。音乐请私人化——整座山都听得见。本地习惯是把每一件垃圾带走或投入最近垃圾桶。',
      },
      {
        heading: '补给',
        body: '高原上没有超市。请在上来前买好食物饮料——Letenské náměstí 与 Holešovice 一带的商店是实际选择——并自带饮水，因为公园内饮水点不可靠。售货亭与啤酒花园可救急。',
      },
      {
        heading: '时机',
        body: '傍晚晚些是甜点时段：一日游客已散、光线正好、可以坐到日落。温暖周末墙边好位很早被占，请在 17:00 前到，或去莱特纳平原找空间。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园可以野餐吗？',
        answer: '可以——草坪野餐是公园主要用途之一。只是禁止烧烤与明火，并请带走垃圾。',
      },
      {
        question: '莱特纳公园最佳野餐地点？',
        answer: '想看景选中部散步道沿线草坪；想空间大、人少去莱特纳平原草地。',
      },
      {
        question: '莱特纳公园附近有买野餐补给的地方吗？',
        answer: '高原本身没有。请在 Letenské náměstí 或 Holešovice 买好再上山，并自带饮水。',
      },
    ],
    related: ['facilities', 'with-kids', 'viewpoints', 'seasons', 'letenska-plan'],
    checked: '2026 年 10 月',
  },

  running: {
    h1: '莱特纳公园跑步：路线、路面与坡度',
    metaTitle: '莱特纳公园跑步：环线距离与路面指南',
    metaDescription: '在莱特纳公园周边跑步：平坦山脊环线、距离与路面、从 Hradčanská 出发的爬坡，以及如何与行人、滑板者共享空间。',
    intro: '莱特纳是布拉格人的日常跑步地，而非标线跑公园：沿山脊的平坦步道、散步道与开阔平原，构成一个紧凑、带景的环线；若搭电车到达，坡度很温和。',
    sections: [
      {
        heading: '标准环线',
        body: '从 Letenské náměstí 穿园到观景墙，沿山脊向西跑到节拍器，再沿低处步道返回。约 3 公里，基本铺装，累计爬升不足 50 米。加莱特纳平原延伸段可拉长且更空旷。',
        list: [
          '短版：2 公里——观景墙往返',
          '标准环线：3 公里——山脊、节拍器、亭阁、返回',
          '长版：5 公里以上——加莱特纳平原与博物馆区街道',
        ],
      },
      {
        heading: '路面与坡度',
        body: '主散步道为沥青或马赛克铺装，适合路跑鞋。部分小径未铺装、雨后泥泞。唯一陡坡是从 Hradčanská 地铁出发的上坡，以及节拍器下方的坡道。',
      },
      {
        heading: '共享空间',
        body: '山脊在日落时行人很多，节拍器下方平地是有盲区的滑板场。窄路请礼让、过滑板区请减速，傍晚墙上人多请预期拥挤。',
      },
      {
        heading: '实务提示',
        list: [
          '无可靠饮水——请带水瓶',
          '山脊风大：冬季防风层很重要',
          '照明中等，夜间请走有灯路线',
          'Letenské náměstí 的电车是轻松起点与终点',
        ],
      },
    ],
    faq: [
      {
        question: '莱特纳公园可以跑步吗？',
        answer: '可以。山脊步道与散步道公共且 24 小时开放；标准环线约 3 公里、基本铺装。',
      },
      {
        question: '莱特纳公园适合跑步吗？',
        answer: '适合轻松带景的跑——平坦山脊路、铺装路面与景观——而非结构化场地训练。',
      },
      {
        question: '跑步时水和包放哪？',
        answer: '没有储物柜。请轻装，或利用 Letenské náměstí 周边的商店与咖啡厅。',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here'],
    checked: '2026 年 10 月',
  },

  cycling: {
    h1: '骑行前往与游览莱特纳公园',
    metaTitle: '骑行去莱特纳公园：沿河路线与骑行规则',
    metaDescription: '如何骑行前往莱特纳公园：沿河路线、爬坡难度、公园内骑行限制，以及如何与观景步行结合。',
    intro: '骑车去莱特纳是最舒服的进山方式之一：沿河路径平坦连续，从河岸到高原的爬坡短但实在。公园内部骑行实际受限——散步道上请推车。',
    sections: [
      {
        heading: '骑车到达',
        body: '伏尔塔瓦河滨自行车道连接老城、Holešovice 与 Karlín 到莱特纳脚下，再爬约四十米到高原。共享单车随处可见，但请在上车前查清运营商对公园与山坡骑行的规定。',
      },
      {
        heading: '爬坡',
        body: '从河面到台地约四十米、多处陡；Kostelní 街（国家技术博物馆对面）的铺装步道以约 6% 上升约二十米。多数人在最陡处推车，尤其周边有车流时。',
      },
      {
        heading: '园内骑行',
        body: 'Letenské sady 是行人优先公园：散步道上满是行人、狗与孩子，因此只在明确允许骑行处骑行，其余推车。莱特纳平原开阔地被非正式骑车使用，但与行人及活动设施共享。',
      },
      {
        heading: '车步结合',
        body: '对多数游客最实际的组合是沿河骑行，在 Letenské náměstí 或 Holešovice 附近锁车，再步行上山。锁车前请查当前共享单车停放规则与区域——违规区拖车常见。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园内能骑车吗？',
        answer: '公园为行人优先，散步道请推车。可沿河骑行路线到达，并在上山前锁车。',
      },
      {
        question: '骑车上莱特纳坡有多陡？',
        answer: '从河面约四十米、多处陡；Kostelní 街铺装步道约 6% 上升二十米。',
      },
      {
        question: '莱特纳公园附近有共享单车吗？',
        answer: '有，共享单车遍布布拉格中心与沿河路线。结束骑行前请查运营商地图上 Letenské náměstí 附近的可停区域。',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka'],
    checked: '2026 年 10 月',
  },

  skateboarding: {
    h1: '莱特纳滑板：节拍器下方的场地',
    metaTitle: '莱特纳滑板：节拍器下方滑板点',
    metaDescription: '节拍器下方的滑板区：场地背景、使用者、如何到达，以及游客如何观看而不挡路。',
    intro: '节拍器下方的平地是中欧最知名的滑板场地之一，已持续数十年。布拉格城市旅游称其为「几乎是邪典场所」，初学者与高手共享同一片地。\n\n对游客它是景观；对滑板者它是可用的场地。',
    sections: [
      {
        heading: '场地',
        body: '该区域就在节拍器平台正下方、旧斯大林纪念碑基座坡道处。地面是铺装广场与坡道的混合，开阔的一侧便于观看。夏季该处下方还举办替代性节目与小型活动。',
      },
      {
        heading: '谁在用',
        list: [
          '各水平本地滑板者，多在傍晚',
          'BMX 与滑板车共享部分空间',
          '观众坐在周边台沿',
          '拍摄频繁——拍照请带长焦',
        ],
      },
      {
        heading: '到达',
        body: '从观景墙沿山脊向西，或从莱特纳平原方向接近。四面台阶或极陡坡道上节拍器平台，但滑板区本身在平地层，由其下方的平路可达。',
      },
      {
        heading: '观看礼仪',
        body: '请靠场地边缘、避开滑行线路。不要站在坡道底部或坐在障碍物上。从外围拍摄没问题，但有人冲刺时请退后。这是共享公共空间，它之所以能运转，正因为访客不挡路。',
      },
    ],
    faq: [
      {
        question: '莱特纳滑板点在哪里？',
        answer: '就在节拍器正下方，Letenské sady 西端旧斯大林纪念碑基座坡道处。',
      },
      {
        question: '初学者能在莱特纳滑板吗？',
        answer: '该场地初学者与高手都用，但人多——学新招请挑工作日清早。',
      },
      {
        question: '游客能看滑板吗？',
        answer: '能，请从外围观看。远离坡道与滑行线路，尤其有人正在冲坡时。',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  photography: {
    h1: '莱特纳公园摄影：机位、镜头与光线',
    metaTitle: '莱特纳公园摄影：机位、镜头与最佳光线',
    metaDescription: '莱特纳公园拍照机位：观景墙、亭阁台地、节拍器与平原，附镜头选择、光线方向以及无人机与人群的实话。',
    intro: '莱特纳是横向全景而非纵向：你是隔河拍一座城。这意味着实用器材是标准变焦加一支短长焦，实用技术是为手中的光线选对山脊段落。',
    sections: [
      {
        heading: '机位',
        list: [
          '主观景墙——经典画面：伏尔塔瓦桥群与老城塔楼，城堡更靠南',
          '哈纳夫斯基亭阁台地——树木框景，最适合长焦压缩',
          '节拍器平台——雕塑对天际线；夜间可拍摆臂虚影',
          '啤酒花园露台——前景桌椅，主墙拥挤时好用',
          '莱特纳平原边缘——体育场上方的空旷地平线',
        ],
      },
      {
        heading: '镜头与参数',
        body: '24–70 mm 覆盖桥群；70–135 mm 短长焦可切出城堡并压缩河湾。夜间拍节拍器，一秒或更慢快门可把摆臂拉成弧线——请用三脚架或扶栏稳住。清晨空气最透、人最少。',
      },
      {
        heading: '光线方向',
        body: '台地朝向东南，因此城市在清晨受光、桥群在日落时逆光。春秋日落朝城堡；盛夏太阳落到身后。热天下午起雾会柔化远处城堡——清晨是全天最透的时段。',
      },
      {
        heading: '无人机与礼仪',
        body: '公园位于城市中心管制空域内，请勿在此飞无人机。拍人时请保持距离——草坪是本地人的傍晚，不是片场。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园最佳拍照点？',
        answer: '主观景墙是经典全景；哈纳夫斯基亭阁台地则是同一视野更安静、有树框的版本。',
      },
      {
        question: '莱特纳公园能飞无人机吗？',
        answer: '不能。公园位于布拉格城市中心管制空域，不允许无人机飞行。',
      },
      {
        question: '拍莱特纳用什么镜头？',
        answer: '标准变焦（24–70 mm）拍全景，短长焦（70–135 mm）切城堡与压缩河湾。',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion'],
    checked: '2026 年 10 月',
  },

  'at-night': {
    h1: '莱特纳公园夜间：照明路线、出口与返程',
    metaTitle: '莱特纳公园夜间：照明路线、安全与交通',
    metaDescription: '夜游莱特纳公园：哪些路线有灯、节拍器与夜景什么样、如何回电车站，以及合理的注意事项。',
    intro: '莱特纳是布拉格少数真正可在天黑后使用的观景点——免费、开放、满是本地人。代价是林荫道照明只是中等，一离开主散步道公园就真的黑了。',
    sections: [
      {
        heading: '夜景什么样',
        body: '日落后对岸城市亮灯，桥本身成为主体而非画框。蓝调时刻节拍器被照亮，长曝时摆臂成一道弧。更晚，左手边散步道可见地平线上 Pankrác 的楼群。',
      },
      {
        heading: '哪些路线有灯',
        list: [
          'Letenské náměstí 到观景墙的主散步道——有灯、人多、应走的路线',
          '通往节拍器的山脊路——照明中等、人更少',
          '小径与未铺装捷径——黑暗，夜间请避开',
          '莱特纳平原——开阔暴露，几乎无照明',
        ],
      },
      {
        heading: '回家',
        body: '沿主散步道走回 Letenské nměstí 搭电车。夜间班次运行但频率下降——依赖末班车前请查 PID 换乘查询，并准备步行回市中心的后备方案（20–30 分钟）。',
      },
      {
        heading: '合理注意事项',
        body: '台地与散步道夜间有人使用、结伴时安全感正常，但这仍是夜间城市公园：走有灯路、在墙上收好手机相机、深夜避开莱特纳平原空旷段。冬季请带手电。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园夜里开放吗？',
        answer: '开放——公园 24 小时，观景台是热门夜间去处。',
      },
      {
        question: '莱特纳公园夜里安全吗？',
        answer: '主散步道与台地夜间有人使用，总体可以。走有灯路、避开小径与开阔平原，并采取常规城市防范。',
      },
      {
        question: '夜里怎么从莱特纳公园回去？',
        answer: '走到 Letenské náměstí 搭电车（1、8、12、25、26）。夜间频率下降，请用 PID 查末班。',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID——出行信息', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'letensky-chateau': {
    h1: '莱特纳城堡（Letenský zámeček）：带啤酒花园的别墅',
    metaTitle: '莱特纳城堡：别墅、啤酒花园与参观',
    metaDescription: '莱特纳城堡：一座两层塔楼的新文艺复兴别墅，周围是一层餐厅、大型啤酒花园与游乐场，以及如何参观。',
    intro: '莱特纳城堡是多数游客拍了照却不知名字的建筑：一座带两层塔楼的新文艺复兴别墅，位于 Letenské sady 东端，周围环绕大型啤酒花园与游乐场。\n\n它也是公园的社交核心——本地人真正会去的地方，而不是「看看就好」的地方。',
    sections: [
      {
        heading: '建筑',
        body: '城堡为带两层塔楼的新文艺复兴别墅，其周边是公园最有活力的区域：一层部分无障碍餐厅、大型啤酒花园，以及平坦铺装地面上的儿童游乐场。上层只能走楼梯到达。',
      },
      {
        heading: '今天这里有什么',
        list: [
          '一层餐厅——部分无障碍，花园可达',
          '大型啤酒花园——季节性、无门票、点单付费',
          '台地旁儿童游乐场',
          '建筑本身也是婚礼与私人活动热门场地',
        ],
      },
      {
        heading: '参观',
        body: '城堡位于 Letenské sady 341，距 Letenské náměstí 电车站平坦步行约五分钟。场地公共且免费；只有进餐厅或参加活动才涉及经营方。当前开放时间随季节与私人预订变动，请查经营方官网。',
      },
      {
        heading: '它对公园的意义',
        body: '没有城堡，莱特纳就是「一个带草的观景点」。有了它，公园才有运转的社交生活：带全景的晚间小酌、邻里的游乐场、散步道东端的锚点。它也是布拉格城市旅游无障碍路线的参照点。',
      },
    ],
    faq: [
      {
        question: '莱特纳城堡是什么？',
        answer: '位于 Letenské sady 东端（Letenské sady 341）的新文艺复兴别墅，带两层塔楼，周围有餐厅、大型啤酒花园与游乐场。',
      },
      {
        question: '能进莱特纳城堡里面吗？',
        answer: '一层餐厅对访客开放；上层仅楼梯且用于私人活动。当前开放情况请向经营方确认。',
      },
      {
        question: '莱特纳啤酒花园是在城堡吗？',
        answer: '莱特纳那座带全景的大型啤酒花园就在公园东端的莱特纳城堡周围。',
      },
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček——经营方官网', url: 'https://www.letenskyzamecek.cz/' },
      { label: '布拉格城市旅游——Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: '2026 年 10 月',
  },

  'letna-carousel': {
    h1: '莱特纳旋转木马：欧洲现存最古老的旋转木马',
    metaTitle: '莱特纳旋转木马：1892 年木制旋转木马指南',
    metaDescription: 'Letenské sady 的莱特纳旋转木马：1892 年木制旋转木马与原十二边形木亭，由国家技术博物馆运营——2026 年季、运营日与票价。',
    intro: '很少有游客注意到 Kostelní 街上坡步道旁那座十二边形平面的木亭。它是欧洲现存最古老的旋转木马：一台由 Vinohrady 木匠大师 Matěj Bílek 于 1890 年代打造的木制机械，1894 年起就在莱特纳，至今仍在季内运转。',
    sections: [
      {
        heading: '旋转木马本身',
        body: '旋转木马造于 1892 年，最初立于 Královské Vinohrady，两年后移至莱特纳并延续至今。它是带木马与座舱的地面旋转木马，安置在原新文艺复兴木亭内——按十二边形平面、带金字塔形屋顶。布拉格城市旅游称其为「很可能是欧洲现存最古老的旋转木马」。',
      },
      {
        heading: '季节与票价',
        list: [
          '2026 年季：5 月 1 日至 9 月 28 日',
          '周五、周六、周日与公共假日运营',
          '单次 120 捷克克朗，所有年龄同价',
          '仅可现场购票',
        ],
      },
      {
        heading: '谁来运营',
        body: '旋转木马由国家技术博物馆运营，其主馆就在 Kostelní 街正对面。这也是为什么坐一次旋转木马，是带孩子进入莱特纳博物馆区最友好的方式。',
      },
      {
        heading: '怎么找',
        body: '它位于 Letenské sady，在从 Kostelní 街博物馆对面爬上来的铺装步道左侧——约二十米、约 6% 的上升。若搭电车到 Letenské náměstí，则向南过观景点再穿园绕到。',
      },
    ],
    faq: [
      {
        question: '莱特纳旋转木马什么时候运营？',
        answer: '2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日。',
      },
      {
        question: '坐一次旋转木马多少钱？',
        answer: '单次 120 捷克克朗，所有年龄同价，仅现场购票。',
      },
      {
        question: '莱特纳旋转木马有多老？',
        answer: '木制旋转木马造于 1892 年，1894 年起在莱特纳，被认为是欧洲现存最古老的旋转木马。',
      },
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'NTM——莱特纳旋转木马（季节、运营日、票价）', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: '布拉格城市旅游——The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: '2026 年 10 月',
  },

  'expo-58': {
    h1: '莱特纳的 Expo 58：留下来的捷克斯洛伐克展馆',
    metaTitle: 'Expo 58 展馆（莱特纳）：布鲁塞尔玻璃钢建筑',
    metaDescription: '莱特纳的 Expo 58 捷克斯洛伐克展馆：1958 年布鲁塞尔世博会获奖的玻璃钢建筑，1959 年拆运到布拉格重建，今为餐厅与画廊。',
    intro: '在莱特纳一侧的河岸旁，立着 1950 年代捷克建筑最重要的作品之一：1958 年布鲁塞尔世博会捷克斯洛伐克馆——夺得世博会最高奖，展后被拆解运来此地重建。',
    sections: [
      {
        heading: '它在布鲁塞尔赢得了什么',
        body: '在 1958 年布鲁塞尔世博会——二战后第一届世博会——捷克斯洛伐克馆是全场的焦点。由 František Cubr、Josef Hrubý 与 Zdeněk Pokorný 设计，其玻璃钢餐厅夺得大奖（金之星）及十余项其他奖项，凭约六百万访客成为全场最受欢迎的展馆之一，并成为捷克斯洛伐克建筑重返国际现代主义的象征。',
      },
      {
        heading: '从布鲁塞尔到莱特纳',
        body: '展馆本就是为可拆解而设计。世博会后它被运到布拉格并在莱特纳重建，至今仍在——一座两层新功能主义玻璃钢建筑，透明墙面朝向河景与城景。其下方翻修中露出一座十六世纪文艺复兴酒窖，部分现已开放。',
      },
      {
        heading: '现在的用途',
        body: '该建筑及周边如今作为餐厅与画廊使用——Restaurace Praha Expo 58——轮换展出捷克与国际艺术家作品，展馆综合体内还有其他用途。内部开放随餐厅与展览节目而变，专为画廊前往者请先查场馆信息。',
      },
      {
        heading: '参观',
        body: '展馆位于 Letenské sady 80，在公园下方的莱特纳一侧——已在高原上步行轻松可达，或从 Holešovice 河岸来。它与国家技术博物馆及 Kostelní 街博物馆区可自然串成一线。',
      },
    ],
    faq: [
      {
        question: '布拉格的 Expo 58 建筑是什么？',
        answer: '1958 年布鲁塞尔世博会捷克斯洛伐克馆——一座夺得世博会最高奖的玻璃钢建筑，展后迁至莱特纳重建。',
      },
      {
        question: '能参观 Expo 58 展馆吗？',
        answer: '建筑内设餐厅与画廊（Restaurace Praha Expo 58）。内部开放取决于当前餐厅与展览安排——前往前请查场馆。',
      },
      {
        question: 'Expo 58 展馆在哪里？',
        answer: 'Letenské sady 80，在河畔莱特纳一侧，步行短程可达莱特纳公园与博物馆区。',
      },
    ],
    related: ['history', 'national-technical-museum', 'letna-carousel', 'walking-route', 'getting-here'],
    sources: [
      { label: 'VisitCzechia——Expo 1958 Pavilion', url: 'https://www.visitczechia.com/en-us/things-to-do/places/landmarks/urban-architecture/c-prague-expo58-pavilion' },
      { label: 'Mapa památek——Pavilon Expo 58', url: 'https://mapamatky.cz/en/seznam-mapamatek/pavilon-expo-58-2/' },
    ],
    checked: '2026 年 10 月',
  },

  'national-technical-museum': {
    h1: '国家技术博物馆与莱特纳公园：半日组合',
    metaTitle: '国家技术博物馆与莱特纳公园：半日指南',
    metaDescription: '把国家技术博物馆（Kostelní 42，布拉格七区）与莱特纳公园串成半天：看什么、开放时间、旁边旋转木马，以及可行的时间表。',
    intro: '国家技术博物馆就在莱特纳公园正前方的 Kostelní 街上——捷克最大的技术博物馆，26 个常设展分布于三栋建筑。公园与博物馆是天然的半日搭配：下午看馆，傍晚上山脊。',
    sections: [
      {
        heading: '哪些值得花时间',
        list: [
          '交通展——博物馆最著名的常设展，从汽车摩托到铁路航空',
          '摄影、印刷与天文展厅——图像史部分很强',
          '单主题展厅分散在综合体中，一次看不完',
          '馆对面的莱特纳旋转木马——季内 120 克朗一次',
        ],
      },
      {
        heading: '开放与票务',
        body: '主馆周一闭馆，其他日通常为日间开放（近期至 18:00）。票为单次入场，离馆即失效。当前时间、票价与临时闭馆请出行前查博物馆官网。',
      },
      {
        heading: '博物馆到公园的步行',
        body: '从博物馆对面的 Kostelní 街，一条铺装步道以约二十米、约 6% 的上升进入 Letenské sady——与城市无障碍路线同一段坡。到顶后几分钟到观景墙，向西到节拍器约 10–15 分钟。',
      },
      {
        heading: '一个可行的半天',
        list: [
          '地铁 A 线到 Hradčanská 或电车到 Letenské náměstí 到达',
          '先看博物馆（约 2 小时）',
          '爬进 Letenské sady，沿山脊走到节拍器',
          '光线好时在啤酒花园或野餐',
          '留在观景墙看日落',
        ],
      },
    ],
    faq: [
      {
        question: '国家技术博物馆离莱特纳公园近吗？',
        answer: '很近——就在公园正前方 Kostelní 街，由一条爬约二十米进入 Letenské sady 的铺装步道相连。',
      },
      {
        question: '国家技术博物馆周一闭馆吗？',
        answer: '主馆周一闭馆。当前开放时间与票价请查 ntm.cz。',
      },
      {
        question: '博物馆和莱特纳公园能一天逛完吗？',
        answer: '轻松可以——馆内两小时加山脊步行与日落就是自然的半日。',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'NTM——官网', url: 'https://www.ntm.cz/' },
      { label: '布拉格城市旅游——National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: '2026 年 10 月',
  },

  'national-agricultural-museum': {
    h1: '国家农业博物馆：莱特纳旁安静的孪生馆',
    metaTitle: '国家农业博物馆（莱特纳）参观指南',
    metaDescription: 'Kostelní 街上的国家农业博物馆，紧邻国家技术博物馆与莱特纳公园：功能主义建筑、屋顶露台与参观方式。',
    intro: '国家农业博物馆是隔壁国家技术博物馆安静的孪生：同一位 1930 年代功能主义建筑师、同一个莱特纳地址、访客零头——却有一个全区最好的观景屋顶露台。',
    sections: [
      {
        heading: '建筑与藏品',
        body: '博物馆占用的功能主义建筑建于 1930 年代后半，由建筑师 Milan Babuška 设计——与对面的技术馆同一建筑师。展览涵盖捷克土地的农业、林业、食品与乡村生活，农机藏品扎实，对乡村议题感兴趣者还有实用的支馆网络。',
      },
      {
        heading: '屋顶露台',
        body: '与技术馆不同，农业馆没有好咖啡馆——但有更好的：一处宽敞、部分草皮的屋顶露台，可俯瞰城市，乘电梯到达。它是整条莱特纳坡最不拥挤的观景点之一，且无障碍可达。',
      },
      {
        heading: '无障碍',
        body: '入口楼梯配四段坡道，建筑后侧还有第二适应入口带垂直升降台。两部电梯连接地下室与屋顶露台，并设适应厕所——这是布拉格较无障碍的博物馆建筑之一。',
      },
      {
        heading: '与莱特纳串联',
        body: '博物馆在 Kostelní 街，与国家技术博物馆隔几步，就在那条爬入 Letenské sady 的铺装步道下方。这里一小时加山脊环线，是一个不匆忙的好半日。',
      },
    ],
    faq: [
      {
        question: '国家农业博物馆有什么？',
        answer: '农业、林业、食品与捷克乡村生活展览，位于 Kostelní 街 1930 年代功能主义建筑内，紧邻国家技术博物馆。',
      },
      {
        question: '农业博物馆有观景台吗？',
        answer: '有——一处宽敞、部分草皮的屋顶露台，视野开阔，乘电梯可达，是莱特纳坡最不拥挤的观景点之一。',
      },
      {
        question: '国家农业博物馆无障碍吗？',
        answer: '基本可以：坡道入口、后侧带升降台的第二适应入口、通往屋顶露台的电梯与适应厕所。',
      },
    ],
    related: ['national-technical-museum', 'accessibility', 'half-day-itinerary', 'expo-58', 'map'],
    sources: [
      { label: '布拉格城市旅游——National Museum of Agriculture', url: 'https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  'to-stromovka': {
    h1: '从莱特纳公园步行到斯特罗莫夫卡公园',
    metaTitle: '莱特纳公园到 Stromovka：步行路线',
    metaDescription: '从莱特纳公园步行到 Stromovka（皇家鹿苑）：穿 Holešovice 与展览区的路线、距离时间，以及两座公园的差异。',
    intro: 'Stromovka（Královská obora）是布拉格另一座大型中央公园，而且比多数游客以为的更近。两园之间的步行穿过 Holešovice 一侧山坡，途经展览区与工业宫。',
    sections: [
      {
        heading: '路线',
        body: '从莱特纳向北再向东下行朝 Holešovice，在展览区（Výstaviště）附近穿过铁路与电车走廊，再进入 Stromovka。距离约 2 公里，轻松步速 20–25 分钟，基本平坦，含从莱特纳高原的短下坡。',
        list: [
          '起点：观景墙或 Letenské náměstí',
          '途经：展览区与工业宫（Průmyslový palác）',
          '终点：Stromovka 草坪与天文馆一侧',
          '时间：20–25 分钟；2 公里',
        ],
      },
      {
        heading: 'Stromovka 有何不同',
        body: 'Stromovka 是谷地公园——平坦、多树、夹在河与铁路之间；莱特纳是有景的山脊。Stromovka 更适合长距离荫下散步、天文馆与水族馆；莱特纳更适合全景与日落。两者互补而非替代。',
      },
      {
        heading: '实务提示',
        body: '两园之间的走廊有繁忙道路与电车轨道，请走标线人行横道。展期展览区会围栏，把步行路线挤到外侧。若想部分坐车，请查 PID 换乘查询。',
      },
    ],
    faq: [
      {
        question: 'Stromovka 离莱特纳公园多远？',
        answer: '约 2 公里——穿 Holešovice 一侧步行 20–25 分钟。',
      },
      {
        question: '莱特纳和 Stromovka 哪个好？',
        answer: '莱特纳看观景与日落；Stromovka 适合长距离荫下散步、天文馆与林地氛围。一天内可搭配。',
      },
      {
        question: '能推婴儿车从莱特纳走到 Stromovka 吗？',
        answer: '平坦段基本可以，但两园之间的走廊有繁忙横道与部分未铺装路径——想省力请坐电车。',
      },
    ],
    related: ['walking-route', 'cycling', 'running', 'prague-parks-comparison', 'map'],
    checked: '2026 年 10 月',
  },

  'to-prague-castle': {
    h1: '从莱特纳公园步行到布拉格城堡',
    metaTitle: '莱特纳公园到布拉格城堡：步行路线与时间',
    metaDescription: '从莱特纳公园步行到布拉格城堡：路线选项、距离时间、两段爬坡、休息点，以及如何与城堡参观时间衔接。',
    intro: '莱特纳与布拉格城堡同在伏尔塔瓦河一岸，中间隔着小城区的坡——所以两处之间的步行就是一个坡度问题。莱特纳正下方没有桥，这决定了所有路线选项。\n\n步行约 2.5–3 公里、40–55 分钟，有两段值得规划的爬升。',
    sections: [
      {
        heading: '步行路线',
        body: '从观景点沿山脊向西穿 Letenské sady 与莱特纳平原，再朝小城区一侧下行至河岸。在中央桥梁之一过伏尔塔瓦河，再穿过小城区爬上城堡。从莱特纳高原下行约四十米；从河面穿小城区到城堡庭院再上一百米左右。',
        list: [
          '距离：约 2.5–3 公里',
          '时间：步行步速 40–55 分钟',
          '下行：从台地到河面约 40 米',
          '爬升：穿小城区到城堡约 100 米',
        ],
      },
      {
        heading: '路线选项',
        list: [
          '经查理大桥：经典、最热闹——过桥后穿小城区上爬',
          '经西侧桥梁：过桥更安静，到城堡approach更长',
          '沿山脊向西：在莱特纳一侧多走一段，朝 Strahov 下行',
        ],
      },
      {
        heading: '休息点与节奏',
        body: '啤酒花园与台地是离开莱特纳前的好第一站；小城区咖啡馆与城堡花园是第二站。傍晚走山脊，把到达城堡的时间卡在最后入场时段——然后你在上面时全城亮灯。',
      },
      {
        heading: '交通替代',
        body: '若不想全程步行，A 线地铁 Hradčanská 或 Malostranská 可把你放到城堡下方，Letenské náměstí 的电车接驳两站。PID 换乘查询提供当前线路与施工改道。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园到布拉格城堡多远？',
        answer: '步行约 2.5–3 公里，含穿小城区的爬升共 40–55 分钟。',
      },
      {
        question: '能从莱特纳公园走到布拉格城堡吗？',
        answer: '能——同在河流一岸。沿山脊向西，下行至河岸，过中央桥梁，再穿小城区上爬。',
      },
      {
        question: '莱特纳到城堡的步行难吗？',
        answer: '中等：从高原下行 40 米、再上城堡约 100 米，走城市街道与台阶而非山径。',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here'],
    sources: [
      { label: '布拉格城堡——官方网站', url: 'https://www.hrad.cz/en' },
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'from-prague-airport': {
    h1: '从布拉格机场到莱特纳公园',
    metaTitle: '布拉格机场到莱特纳公园：交通指南',
    metaDescription: '从布拉格瓦茨拉夫·哈维尔机场到莱特纳公园：电车与地铁衔接、耗时、行李提示，以及最后一段步行。',
    intro: '机场在城西，但去莱特纳的连接很简单，因为终点同在 A 线上。门到台地请预算约 45–60 分钟，视交通与你想走多少上坡而定。',
    sections: [
      {
        heading: '公共交通',
        body: '从布拉格瓦茨拉夫·哈维尔机场乘 59 路无轨电车（或 119 路公交）到 Nádraží Veleslavín，换 A 线地铁到 Hradčanská，再穿园步行约十分钟到观景点。或坐到 Malostranská，坡更短更陡。',
        list: [
          '耗时：约 45–55 分钟',
          '换乘：一次（公交转地铁）',
          '最后步行：从 Hradčanská 上行十分钟',
        ],
      },
      {
        heading: '带行李',
        body: '从 Hradčanská 的爬坡是带行李时的弱点：约十分钟园路上坡，部分小径未铺装。若行李重，请改从 Nádraží Veleslavín 搭电车到 Letenské náměstí——该方向平坦、距台地约四分钟——或先把行李放到住处。',
      },
      {
        heading: '出租车与网约车',
        body: '出租车或网约车约 30–45 分钟（视交通），直接送到高原顶部。出发前确认计价方式，并预期高峰时莱特纳周边道路缓慢。',
      },
      {
        heading: '当天查询',
        body: '机场连接偶因施工调整。出行当天请在 PID 换乘查询或机场交通页面确认当前线路，并上车前购票。',
      },
    ],
    faq: [
      {
        question: '机场怎么去莱特纳公园？',
        answer: '59 路无轨电车或 119 路公交到 Nádraží Veleslavín，换 A 线地铁到 Hradčanská，再步行约十分钟上山。',
      },
      {
        question: '机场到莱特纳公园多久？',
        answer: '公共交通约 45–55 分钟；出租车视交通 30–45 分钟。',
      },
      {
        question: '能带行李去莱特纳公园吗？',
        answer: '可以，但从 Hradčanská 是上坡。行李重请搭电车到 Letenské náměstí 平坦到达，或先存行李。',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID——出行信息', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'from-main-station': {
    h1: '从布拉格中央火车站到莱特纳公园',
    metaTitle: '布拉格中央火车站到莱特纳公园：交通指南',
    metaDescription: '从 Praha hlavní nádraží 到莱特纳公园：地铁与电车方案、步行路线、耗时，以及最后那段爬坡怎么办。',
    intro: 'Praha hlavní nádraží 在中心东侧，所以去莱特纳是短地铁加一个决定：从地铁站走上山，还是搭电车直达公园门口。',
    sections: [
      {
        heading: '最快方案',
        body: '从 Hlavní nádraží 乘 C 线地铁到 Muzeum，换 A 线到 Hradčanská。再穿 Letenské sady 上行约十分钟到观景点。全程约 25–30 分钟。',
        list: [
          '换乘：一次（C 线转 A 线）',
          '最后步行：上行十分钟',
          '适合：乘城际列车抵达、只带轻便日用包',
        ],
      },
      {
        heading: '平坦方案',
        body: '若想避开爬坡，可从车站附近河岸电车站搭往 Letenské náměstí 方向的电车，出站距台地平坦步行约四分钟。该区域线路与站点随施工变动，出行当天请在 PID 换乘查询确认当前线路与站点。',
      },
      {
        heading: '步行',
        body: '步行约 3 公里、35–45 分钟：向西北穿过中心、过河、再上爬。有时间且无行李时是愉快路线，并经过多数中心景点。',
      },
      {
        heading: '带行李',
        body: 'Hlavní nádraží 有行李寄存，若你在入住前抵达可用。行程本身上，平坦电车到 Letenské náměstí 对行李最友好；地铁加上坡可行但费力。',
      },
    ],
    faq: [
      {
        question: 'Hlavní nádraží 怎么去莱特纳公园？',
        answer: 'C 线地铁到 Muzeum，换 A 线到 Hradčanská，再步行约十分钟上山——全程约 25–30 分钟。',
      },
      {
        question: '中央火车站有电车到莱特纳公园吗？',
        answer: '河岸电车站有通往 Letenské náměstí 方向的电车，但线路随施工变动——请在 PID 查询当前线路与站点。',
      },
      {
        question: '中央火车站步行到莱特纳公园多远？',
        answer: '约 3 公里，35–45 分钟，含上高原的爬坡。',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map'],
    sources: [
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'lesser-town-walk': {
    h1: '从小城区步行上莱特纳公园',
    metaTitle: '小城区到莱特纳公园：步行路线与时间',
    metaDescription: '从小城区（Malá Strana）步行上莱特纳公园：爬坡、距离时间、台阶位置，以及电车与地铁替代方案。',
    intro: '小城区就在莱特纳高原下方的同岸，因此步行路线很短——而且陡。这是最直接的步行进山方式，也是多数游客上午逛完城堡后用的路线。',
    sections: [
      {
        heading: '步行',
        body: '从小城区向东北朝河方向，再沿莱特纳下方的街道爬上高原。是稳定的 15–20 分钟爬坡，而非山径，走城市街道与台阶，出口在 Letenské sady 东端啤酒花园附近。',
        list: [
          '时间：上行 15–20 分钟',
          '爬升：从河面约 40 米',
          '路面：街道与台阶——勿穿高跟或不稳轮子',
        ],
      },
      {
        heading: '选哪条线',
        body: '从小城区上莱特纳有好几条街，实际差别在荫凉与台阶。挑能找到的最宽那条，视野开阔处休息，并朝城堡与啤酒花园而不是主墙走——可省一段山脊往返。',
      },
      {
        heading: '与城堡串联',
        body: '这是城堡上午的自然下半场：从布拉格城堡穿小城区下来，再爬莱特纳看下午全景。城堡到莱特纳版本见专门的城堡路线页。',
      },
      {
        heading: '若不想爬',
        body: 'A 线地铁从 Malostranská 到 Hradčanská 再步行十分钟，或搭电车到 Letenské náměstí，都能完全避开爬坡。当前连接请查 PID。',
      },
    ],
    faq: [
      {
        question: '小城区到莱特纳公园步行多久？',
        answer: '沿街道与台阶上行约 15–20 分钟。',
      },
      {
        question: '小城区到莱特纳的步行陡吗？',
        answer: '陡——街道与台阶上爬约 40 米。请走最宽路线，在视野开阔处休息。',
      },
      {
        question: '能避开小城区到莱特纳的爬坡吗？',
        answer: '能：A 线地铁从 Malostranská 到 Hradčanská，或搭电车到 Letenské náměstí。',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'half-day-itinerary': {
    h1: '莱特纳半日游：一个可行的行程',
    metaTitle: '莱特纳公园半日行程：博物馆、山脊与日落',
    metaDescription: '莱特纳公园半日行程：下午博物馆或旋转木马、山脊步行、啤酒花园与观景墙日落，附时间安排。',
    intro: '莱特纳值得给半天而不是一小时：足够做一件室内的事、认真走一遍山脊，并留下来等晚光。本行程假定你下午早些到达、日落后离开。',
    sections: [
      {
        heading: '行程',
        list: [
          '14:00——搭电车到 Letenské náměstí 或地铁到 Hradčanská',
          '14:15——国家技术博物馆（约 2 小时），带孩子则改为旋转木马与博物馆区',
          '16:30——爬进 Letenské sady，沿山脊向西到节拍器',
          '17:30——哈纳夫斯基亭阁台地，再沿低处步道返回',
          '18:00——莱特纳城堡旁啤酒花园或野餐',
          '19:00–20:00——观景墙看日落',
          '结束后——步行下山至小城区或回电车站',
        ],
      },
      {
        heading: '变体',
        body: '雨天：把山脊换成两座博物馆加 Expo 58 展馆，再趁阵雨间隙上台地短暂一看。带孩子：从圣托马斯棱堡旁游乐场开始，加旋转木马（季内），最后在草地收尾。摄影：16:00 到，山脊走两遍——一遍规划，一遍等光。',
      },
      {
        heading: '需要订或查的',
        body: '博物馆票到场购买，旋转木马仅现场。出行前查博物馆当前时间（主馆周一闭馆）与莱特纳平原活动情况。其余无需预订。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园需要留多久？',
        answer: '一小时覆盖观景点；半天可加博物馆、旋转木马、山脊步行与日落。',
      },
      {
        question: '莱特纳公园最佳游览时段？',
        answer: '傍晚到日落——光线最好、一日游客已散，台地在最热闹的同时也最美。',
      },
      {
        question: '博物馆和莱特纳公园能一天逛完吗？',
        answer: '可以——馆内两小时加山脊步行与日落就是自然的半日。',
      },
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    checked: '2026 年 10 月',
  },

  history: {
    h1: '莱特纳公园历史：从葡萄园到城市阳台',
    metaTitle: '莱特纳公园历史：葡萄园、斯大林与节拍器',
    metaDescription: '有出处的莱特纳公园时间线：城墙外葡萄园、1891 年博览会、1955 年斯大林纪念碑、1962 年拆除、1991 年节拍器与 1989 年示威。',
    intro: '莱特纳是一座人工景观，历史却异常紧凑：一百年内，这座高原从城墙外的葡萄园与荒坡，变成展览场地、斯大林主义纪念物基址，最后成为布拉格人当作自家阳台的公园。',
    sections: [
      {
        heading: '葡萄园与城墙',
        body: '成为公园之前，莱特纳高原是城墙外的葡萄园与开阔地。位置——高出伏尔塔瓦河约四十米的崖顶，隔河望老城——才是它的价值所在，并最终使其公共化。',
      },
      {
        heading: '19 世纪公园与 1891 年博览会',
        body: '莱特纳在 19 世纪被辟为公共绿地，按散步功能布局：沿山脊的林荫道、草坪，以及顺崖壁而上的铺装台地。1891 年布拉格领地百年博览会带来了铸铁的哈纳夫斯基亭阁——由 Komárov 铁厂建造，是布拉格历史上第一座铸铁与混凝土建筑。至今仍在 Letenské sady 运转的木制旋转木马也属同一时代。',
      },
      {
        heading: '斯大林纪念碑及其拆除',
        body: '高原上建造过的最宏大构筑物是斯大林纪念碑：一座 15.5 米花岗岩雕像，由 Otakar Švec 创作，1955 年 5 月 1 日揭幕，历时五年余，是当时世界最大的斯大林形象。它于 1962 年底被拆除，只留下巨大的混凝土基座。',
      },
      {
        heading: '节拍器与现代公园',
        body: '1991 年，Vratislav Karel Novák 的节拍器被安装在那座遗存基座上——一个会动的、明确非永久的物件。此后高原承办了布拉格最大的露天演唱会、节拍器下方的滑板文化，以及定义今日莱特纳的野餐、跑步与遛狗日常。',
      },
      {
        heading: '出处与延伸',
        body: '本时间线的主要一手参考是布拉格城市旅游各地标页面、运营旋转木马的国家技术博物馆，以及斯大林纪念碑的标准参考文献。凡日期有争议处（如 1891 年展览建筑的具体序列），本指南依布拉格城市旅游公布的说法。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园是什么时候建的？',
        answer: '高原在 19 世纪被辟为公共绿地，此前为城墙外的葡萄园。',
      },
      {
        question: '节拍器位置上原来是什么？',
        answer: '斯大林纪念碑——一座 15.5 米花岗岩雕像，1955 年 5 月 1 日揭幕、1962 年底拆除，仅存混凝土基座。',
      },
      {
        question: '1989 年莱特纳发生了什么？',
        answer: '高原承办了导致天鹅绒革命的 1989 年示威中的大型集会，详见专题页。',
      },
    ],
    related: ['stalin-monument', 'velvet-revolution', 'metronome', 'hanavsky-pavilion', 'letna-carousel', 'expo-58'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: '布拉格城市旅游——Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: '2026 年 10 月',
  },

  'stalin-monument': {
    h1: '莱特纳的斯大林纪念碑旧址',
    metaTitle: '布拉格斯大林纪念碑：莱特纳旧址 1955–1962',
    metaDescription: '莱特纳的斯大林纪念碑：1955 年揭幕的 15.5 米花岗岩雕像、1962 年拆除、基座今日遗存与节拍器如何取代它。',
    intro: '莱特纳上建造过最大的东西不是公园。有七年，这座高原扛着世界最大的斯大林形象——而这个旧址今天依然可读，只要你知道该看什么。',
    sections: [
      {
        heading: '建造了什么',
        body: '斯大林纪念碑是雕塑家 Otakar Švec 创作的 15.5 米花岗岩雕像，1955 年 5 月 1 日揭幕，历时五年余。它是当时世界最大的斯大林形象，立于巨大的混凝土基座上——这个基座今天仍在莱特纳公园。',
      },
      {
        heading: '拆除',
        body: '雕像于 1962 年底被拆除，正值赫鲁晓夫秘密报告之后的去斯大林化浪潮。拆除以控制爆破进行，基座被保留——它太大，作为平台也太有用。',
      },
      {
        heading: '今天还剩什么',
        list: [
          '巨大的混凝土基座，如今是节拍器的平台',
          '场地尺度：仅基座就解释了为何选这座高原',
          '下方的滑板区，把基座坡道当实用场地使用',
        ],
      },
      {
        heading: '节拍器作为替代',
        body: '1991 年节拍器被装上基座——含摆锤高约 25 米、重约 7 吨。纪念碑宣称永恒，节拍器则明确临时：它只是计时。这个反差正是作品的重点，也解释了为何这个旧址读起来像纪念物而非残留物。',
      },
    ],
    faq: [
      {
        question: '布拉格斯大林纪念碑什么时候拆除？',
        answer: '1962 年底，距 1955 年 5 月 1 日揭幕七年。',
      },
      {
        question: '莱特纳的斯大林纪念碑有多大？',
        answer: '花岗岩雕像高 15.5 米，是当时世界最大的斯大林形象。',
      },
      {
        question: '现在纪念碑旧址上是什么？',
        answer: '节拍器——1991 年安装于遗存混凝土基座上的动能雕塑。',
      },
    ],
    related: ['metronome', 'history', 'velvet-revolution', 'skateboarding', 'viewpoints'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 10 月',
  },

  'velvet-revolution': {
    h1: '莱特纳与 1989 年天鹅绒革命',
    metaTitle: '莱特纳公园与天鹅绒革命：1989 年示威',
    metaDescription: '莱特纳平原在导致天鹅绒革命的 1989 年示威中扮演的角色，以及该旧址与改变捷克斯洛伐克事件的关联。',
    intro: '莱特纳平原是 1989 年大规模示威的天然集结点——那场几周内推翻捷克斯洛伐克共产主义政府的抗议。\n\n本页只概述有据可查的部分并指向权威来源，不重复传说。',
    sections: [
      {
        heading: '为什么用这片平原',
        body: '莱特纳平原是城边一大片平坦开阔地，且有多个交通approach——正是大规模集会所需。1989 年 11 月示威期间，它成为挤满布拉格中心的人群的集会地之一。',
      },
      {
        heading: '有据可查的部分',
        list: [
          '1989 年 11 月布拉格的大规模示威导致一党制终结',
          '莱特纳平原是那几周中使用过的开阔集会地之一',
          '总罢工与莱特纳的人群是革命标准叙述的一部分',
        ],
      },
      {
        heading: '今天如何读这个旧址',
        body: '平原上没有纪念 1989 事件的单一纪念碑；景观本身就是记录。附近的节拍器——1991 年安装于斯大林基座——是对那个时期最直接的实体评注：革命后两年安装，在旧政权宣称永恒之处刻意非永久。',
      },
      {
        heading: '延伸阅读',
        body: '严肃叙述请从捷克国家博物馆与极权主义政权研究所开始，两者均藏 1989 年抗议的文献。布拉格城市旅游的莱特纳页面提供高原现代史的标准简短版本。',
      },
    ],
    faq: [
      {
        question: '1989 年莱特纳发生了什么？',
        answer: '莱特纳平原是 1989 年 11 月示威的集会地之一，那场示威导致天鹅绒革命与共产主义统治终结。',
      },
      {
        question: '莱特纳有天鹅绒革命纪念碑吗？',
        answer: '平原上没有纪念 1989 事件的单一纪念碑；1991 年安装于斯大林基座的节拍器是最接近的实体参照。',
      },
    ],
    related: ['history', 'stalin-monument', 'metronome', 'letenska-plan', 'events'],
    sources: [
      { label: '布拉格城市旅游——Letná', url: 'https://prague.eu/en' },
    ],
    checked: '2026 年 10 月',
  },

  events: {
    h1: '莱特纳平原活动：怎么查当前有什么',
    metaTitle: '莱特纳平原活动查询指南：官方入口与交通影响',
    metaDescription: '长期有效的莱特纳平原活动查询指南：官方列表、克拉马尔别墅与哈纳夫斯基亭阁之间的节庆区、最近站点与交通影响。',
    intro: '莱特纳平原是布拉格主要户外活动场地，节目每周变动。本页刻意做成长期有效的查询指南而非实时日历：告诉你在哪查、节庆区在哪、活动日对公园意味着什么。',
    sections: [
      {
        heading: '官方查询入口',
        list: [
          '布拉格城市旅游（prague.eu）——城市官方活动列表',
          'Google 地图——搜「Letenská pláň」看地点页与近期动态',
          '具体音乐节或演唱会的主办方官网',
          'PID——活动日交通变动与拥挤情况',
        ],
      },
      {
        heading: '节庆区在哪里',
        body: '大型活动在公园旁的莱特纳平原举行。主要夏季节庆的围栏区位于克拉马尔别墅与哈纳夫斯基亭阁之间。最近站点为 Chotkovy Sady（电车 2、12、18、20、97，步行约五分钟）与 Hradčanská（地铁 A 线，步行约十二分钟）。',
      },
      {
        heading: '活动日对公园的影响',
        body: '部分平原封闭、电车双向拥挤、噪声传遍全山——包括几百米外的观景点。公园本身通常开放，但若你为安静台地而来，出行前请查活动情况。',
      },
      {
        heading: '票务与规划',
        body: '多数大型活动需提前购票，热门节庆数月前售罄。请只从官方主办方购票，并在活动结束前规划返程：Letenské náměstí 与 Chotkovy Sady 的电车站是实用出口，而且会很挤。',
      },
    ],
    faq: [
      {
        question: '怎么查莱特纳平原有什么活动？',
        answer: '查布拉格城市旅游 prague.eu 活动列表、Google 地图中 Letenská pláň 地点页，或具体主办方网站。',
      },
      {
        question: '莱特纳节庆区在哪里？',
        answer: '在公园旁的莱特纳平原；主要夏季节庆的围栏区在克拉马尔别墅与哈纳夫斯基亭阁之间。',
      },
      {
        question: '活动期间还能逛莱特纳公园吗？',
        answer: '通常可以——公园本身开放——但部分平原封闭、电车拥挤、噪声传遍全山。',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution'],
    sources: [
      { label: 'Letní Letná——实用信息（场地与站点）', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: '布拉格城市旅游', url: 'https://prague.eu/en' },
      { label: 'PID——出行信息', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: '2026 年 10 月',
  },

  'letni-letna': {
    h1: 'Letní Letná：莱特纳的夏日马戏与戏剧节',
    metaTitle: 'Letní Letná 节庆指南：时间、场地与票务',
    metaDescription: 'Letní Letná 指南：每年 8 月在 Letenské sady 举办的国际当代马戏与戏剧节——场地、节目、票务与交通。',
    intro: 'Letní Letná（夏日莱特纳）是每年 8 月在 Letenské sady 举办的国际当代马戏与戏剧节，场地位于克拉马尔别墅与哈纳夫斯基亭阁之间。二十多年来，它一直定义着捷克新马戏的风向。',
    sections: [
      {
        heading: '节庆',
        body: 'Letní Letná 呈现国际当代马戏，兼有捷克新马戏、儿童戏剧与周边节目，表演在节庆区的帐篷与露天舞台进行。节庆于 8 月举办，为期约两周。',
      },
      {
        heading: '场地与交通',
        body: '节庆在 Letenské sady、克拉马尔别墅与哈纳夫斯基亭阁之间举行，最近街道为 Gogolova 与 Na Bašťe Sv. Tomáše。最近站点为 Chotkovy Sady（电车 2、12、18、20、97——步行约五分钟）与 Hradčanská（地铁 A 线，步行约十二分钟）。',
      },
      {
        heading: '票务与规划',
        list: [
          '热门场次很早售罄——请提前购票',
          '只从节庆官网购票',
          '节庆期间预期人多、封闭与电车满载',
          '附近停车实际不可用；请用 P+R',
        ],
      },
      {
        heading: '节庆期间游览',
        body: '节庆期间莱特纳公园其余部分仍开放，观景台仍可步行——但山上的氛围就是节庆氛围。想要安静的公园，请在日间早些来，或选节庆两周之外的日期。',
      },
    ],
    faq: [
      {
        question: 'Letní Letná 什么时候办？',
        answer: '每年 8 月，为期约两周。当年日期与节目请查节庆官网。',
      },
      {
        question: 'Letní Letná 在哪里办？',
        answer: '在 Letenské sady、克拉马尔别墅与哈纳夫斯基亭阁之间的节庆区。',
      },
      {
        question: '怎么去 Letní Letná？',
        answer: '电车到 Chotkovy Sady（2、12、18、20、97）步行五分钟，或地铁 A 线到 Hradčanská 步行约十二分钟。',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here'],
    sources: [
      { label: 'Letní Letná——官网', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná——实用信息', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: '2026 年 10 月',
  },

  seasons: {
    h1: '莱特纳公园最佳游览时间：按季节说明',
    metaTitle: '莱特纳公园最佳时间：四季对比',
    metaDescription: '何时游览莱特纳公园：春秋视野通透、夏季长傍晚与啤酒花园、冬季空台地——附天气、日照与设施的季节差异。',
    intro: '莱特纳四季皆可，但四季体验不同。公园从不关闭，所以问题不是「能不能来」，而是「会得到什么」：光线、人群，以及哪些设施真的开着。',
    sections: [
      {
        heading: '春季（3–5 月）',
        body: '全年最通透的视野与舒适的步行温度。日落朝城堡，整条山脊在日落时都可用。啤酒花园与旋转木马在 5 月陆续开放（旋转木马 2026 年季自 5 月 1 日起）。草坪开花，周末傍晚人多。',
      },
      {
        heading: '夏季（6–8 月）',
        body: '长傍晚与完整啤酒花园体验，但热天下午起雾、日落在观景点背后。请晚点来：台地 18:00 后最佳，桥上的光可延续到 20:00 以后。8 月 Letní Letná 节庆会占据部分山坡。',
      },
      {
        heading: '秋季（9–10 月）',
        body: '甜点时段：空气透、光金色、日落重回城堡方向、暑假后人流回落。旋转木马季 9 月底结束、啤酒花园逐步收摊，若你在意设施请查。',
      },
      {
        heading: '冬季（11–2 月）',
        body: '布拉格最空的台地与晴天里最好的光，代价是山脊寒风、日落早、设施多关。公园完全可走——步道会清理，未铺装小径可能结冰。日落后逗留请带手电。',
      },
      {
        heading: '速查',
        list: [
          '最通透：春与秋',
          '傍晚最长：6–7 月',
          '人最少：冬季工作日早晨',
          '设施最全：5–9 月',
          '日落有太阳入镜最佳：春与秋',
        ],
      },
    ],
    faq: [
      {
        question: '莱特纳公园最佳月份？',
        answer: '5 月、9 月或 10 月上旬——空气透、温度舒适、日落朝城堡。',
      },
      {
        question: '冬天值得去莱特纳公园吗？',
        answer: '值得，为空旷台地与清透光线。设施多关且天黑早，请安排日间行程。',
      },
      {
        question: '莱特纳啤酒花园什么时候开？',
        answer: '大致春季到初秋、看天气。确切时间请查经营方官网或当天告示。',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography'],
    checked: '2026 年 10 月',
  },

  'prague-parks-comparison': {
    h1: '莱特纳、Stromovka 还是佩特任？布拉格公园怎么选',
    metaTitle: '莱特纳 vs Stromovka vs 佩特任：布拉格公园对比',
    metaDescription: '对比布拉格三座中央公园——莱特纳、Stromovka 与佩特任——的交通、坡度、景观、人群与家庭、摄影适配度。',
    intro: '布拉格有三座被反复问起的中央绿地，而它们不可互换。莱特纳是带全景的山脊，Stromovka 是散步的谷地公园，佩特任是带塔的山。以下是真正决定一次游览的维度对比。',
    sections: [
      {
        heading: '并排看',
        list: [
          '莱特纳——伏尔塔瓦河上的山脊；免费全景、电车站起平坦、日落时最热闹',
          'Stromovka——平坦谷地公园；长荫下散步、天文馆、无天际线',
          '佩特任——树林山加索道；真爬坡、塔楼收费、有花园',
        ],
      },
      {
        heading: '交通与坡度',
        body: '三者中莱特纳步行最省：电车到 Letenské náměstí，平坦四分钟到观景点。Stromovka 完全平坦。佩特任坡度最陡，也是唯一索道真正有用的一个。',
      },
      {
        heading: '景观',
        body: '莱特纳从免费公共台地给出经典桥群与老城大全景。佩特任给更高、更多树的视野加收费塔台。Stromovka 给树与河，而非天际线。',
      },
      {
        heading: '按游客选',
        list: [
          '首访要明信片视野：莱特纳',
          '推婴儿车的家庭：莱特纳（从电车）或 Stromovka',
          '黄金时刻摄影师：莱特纳',
          '长而安静的散步：Stromovka',
          '花园、塔与真爬坡：佩特任',
        ],
      },
    ],
    faq: [
      {
        question: '莱特纳比佩特任好吗？',
        answer: '要经典免费全景，是——莱特纳台地视野更宽、无票无排队。佩特任给更高视野、花园与收费塔楼。',
      },
      {
        question: '散步选莱特纳还是 Stromovka？',
        answer: 'Stromovka 适合长距离荫下散步；莱特纳适合短步行、终点有天际线。',
      },
      {
        question: '布拉格哪个公园最适合日落？',
        answer: '莱特纳——它是少数天黑后仍开放的中心观景点，且免费。',
      },
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    checked: '2026 年 10 月',
  },

  'where-to-stay': {
    h1: '莱特纳公园周边住宿区域怎么选',
    metaTitle: '莱特纳公园周边住宿：区域对比',
    metaDescription: '莱特纳公园附近住哪个区：Letná/Holešovice、小城区、老城与 A 线沿线——附距离、坡度与噪声的实际权衡。',
    intro: '本指南不推荐具体酒店——我们是独立站点，无法核实当前经营者。这里给出适合「以莱特纳为主」行程的四个区域及其真实取舍。',
    sections: [
      {
        heading: 'Letná 与 Holešovice（布拉格七区）',
        body: '住宅街距公园几分钟，有咖啡馆与 Letenské náměstí 电车。若莱特纳是主要目的最适合：可走上看日落再走下来。代价是中心其余景点需 20–30 分钟步行或短电车。',
        list: [
          '到公园步行：5–15 分钟',
          '要爬的坡：用电车站则无',
          '适合：回访客、摄影师、长住',
        ],
      },
      {
        heading: '小城区（Malá Strana）',
        body: '在高原下方、城堡approach旁——安静、有氛围，且近城堡与上莱特纳的步行路。到公园需 15–20 分钟上坡，第一次浪漫，天天走就烦。',
      },
      {
        heading: '老城（Staré Město）',
        body: '一切步行可达，但最热闹吵闹。两个电车站或 20–30 分钟步行到莱特纳。适合短首访、想住在景点门口。',
      },
      {
        heading: 'A 线沿线',
        body: '更靠外的 A 线住宿到 Hradčanská 无需换乘——若你只在山上待一晚通常性价比最高。加上从地铁十分钟上坡，或改搭电车到 Letenské náměstí。',
      },
      {
        heading: '噪声与活动夜',
        body: '若夏季住在莱特纳一侧又逢莱特纳平原演唱会或节庆，你会听到。预订时问活动日期，或选离高原几条街的住宿。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园附近最佳住宿区？',
        answer: '以莱特纳为重点选 Letná 与 Holešovice（七区）；想中心景点在门口选老城或小城区。',
      },
      {
        question: '住 Letná 还是老城好？',
        answer: 'Letná 更安静、离公园近；老城主要景点全部步行可达。取决于你的行程重点是公园还是中心。',
      },
      {
        question: '莱特纳公园附近住宿吵吗？',
        answer: '夏季莱特纳平原演唱会或节庆期间可能吵。预订时请查活动日期。',
      },
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    checked: '2026 年 10 月',
  },
};
