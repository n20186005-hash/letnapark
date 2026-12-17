import type { TopicContentMap } from './topics-types';

// 中文专题指南。事实与英文版同源：布拉格城市旅游（prague.eu）、国家技术博物馆（NTM）、
// 国家农业博物馆（NZM）、Letenský zámeček 官方站与 Letní Letná 官网。
export const topicsZh: TopicContentMap = {
  viewpoints: {
    h1: '莱特纳公园观景点：在哪里看布拉格桥群',
    metaTitle: '莱特纳公园观景点｜哪里能看到布拉格桥群',
    metaDescription: '想看多座桥沿河重叠，去哈纳夫斯基亭前的观景处。比较节拍器正对捷克桥的视角与啤酒花园的开阔河景。',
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
    metaTitle: '莱特纳公园日落｜到达时间、观赏位置与返程',
    metaDescription: '按季节和当天日落时间安排到达，比较山脊上不同位置的傍晚视野，天黑前认清回电车站的路。',
    intro: '想看太阳落下，还是想拍暮色中的桥群？河道弯曲，沿途视角各不相同。拍桥群可趁天亮先到哈纳夫斯基亭旁，熟悉回程的坡道。',
    sections: [
      {
        heading: '太阳往哪边落',
        body: '春秋分前后太阳大致落在正西，夏季偏西北，冬季偏西南。树木、建筑和站位都会影响太阳何时消失。能看到桥群的位置未必能同时拍到落日。',
        list: [
          '春秋分前后，先看看所选步道西面的视野是否开阔。',
          '夏季可观察对岸屋顶上的暖光。',
          '冬季天黑早，先认清出口。',
        ],
      },
      {
        heading: '到达时间',
        body: '先查当天布拉格的日落时间，建议提前 30–45 分钟到选好的拍摄点。若从啤酒花园一路向西边走边拍，另给这段步道留 60–90 分钟。',
      },
      {
        heading: '按想拍的前景选位置',
        list: [
          '桥群层叠：哈纳夫斯基亭前的公共观景处。',
          '树隙中的屋顶：Letenský zámeček 旁的步道。',
          '正对 Čechův most：节拍器旁的步道。',
          '体育场旁的开阔天空：离河岸较远的 Letenská pláň。',
        ],
      },
      {
        heading: '天黑后返程',
        body: '天黑前在 PID 查回程。亭子一侧可经 Badeniho 去 Chotkovy sady，城堡一侧经 Kostelní 和 Ovenecká 回 Letenské náměstí。下雨后铺石坡道可能湿滑。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园几点日落？',
        answer: '按出行日期查布拉格当地日落时间。树木可能提前挡住太阳，记得留出回程时间。',
      },
      {
        question: '夏天能在莱特纳公园看日落吗？',
        answer: '可以。夏季日落偏西北，朝对岸拍摄时可能主要拍到反射的晚霞。',
      },
      {
        question: '莱特纳公园夜里安全吗？',
        answer: '先在白天认路。天黑后选有照明的道路，不抄陡坡近路，晚归可带手电。',
      },
      {
        question: '看日落需要门票吗？',
        answer: '不需要。公园、步道与全部观景点全天免费。',
      },
      {
        question: '一定能拍到太阳落在布拉格城堡后面吗？',
        answer: '不一定。查具体日期和机位的方位角，稍微移动就可能改变构图。',
      },
      {
        question: '想拍桥灯去哪里？',
        answer: '天黑前到哈纳夫斯基亭前的观景处，先熟悉回程坡道。',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here', 'walking-route'],
    sources: [
      { label: '布拉格日落时间与方向', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  map: {
    h1: '莱特纳公园地图：入口、步道和地标',
    metaTitle: '莱特纳公园地图｜入口、园路与地标位置',
    metaDescription: '从东到西辨认莱特纳城堡、节拍器和哈纳夫斯基亭的位置。根据目的地选择入园方向，提前了解从河岸上山的陡坡。',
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
    metaTitle: '莱特纳公园交通｜电车下车站与地铁换乘',
    metaDescription: '去啤酒花园在 Letenské náměstí 下车，想走平缓入口可选 Korunovační。查看地铁 A 线换电车的位置和回程站点。',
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
    "h1": "莱特纳公园停车指南：停车区、停车场与 P+R",
    "metaTitle": "莱特纳公园停车｜车库入口、蓝区与 P+R 换乘",
    "metaDescription": "查找 Milady Horákové 街的车库入口、蓝区访客限时与缴费方式。遇到大型活动，可在 P+R Letňany 停车换地铁 C 线。",
    "intro": "自驾先查 Milady Horákové 街的 Garáže Letná 车库。若计划逛一整天，也可考虑在 P+R Letňany 停车换地铁。",
    "sections": [
      {
        "heading": "路边停车：蓝区意味着什么",
        "body": "看清所在路段的标志。蓝区允许访客在线付费短停，最长三小时。付款前核对本段限时、车牌和区段代码。"
      },
      {
        "heading": "收费停车场",
        "body": "从 Milady Horákové 街驶向 U Sparty 街对面的车库入口。下坡道前先看费率与车辆限制。"
      },
      {
        "heading": "从 P+R Letňany 换乘地铁",
        "body": "从 Letňany 搭地铁 C 线到 Vltavská，再用 PID 查接驳电车。去博物馆选 Letenské náměstí，去平原选 Sparta。"
      },
      {
        "heading": "如何官方查询收费",
        "body": "比较全程停车费和来回交通费。若要过夜，先查停车场的跨夜规定。"
      },
      {
        "heading": "活动日",
        "body": "莱特纳平原的大型活动会带来临时封路与交通管制。当天请视附近停车为不可用，改用 P+R，并预期电车双向拥挤。"
      }
    ],
    "faq": [
      {
        "question": "周日街边停车免费吗？",
        "answer": "以该路段标志的收费时段为准，周末也要看牌。"
      },
      {
        "question": "蓝区放停车计时盘就够了吗？",
        "answer": "计时盘不能代替缴费。管制时段内访客需在线付费，并遵守限时。"
      },
      {
        "question": "导航应该搜什么？",
        "answer": "搜 Garáže Letná。公园定位可能把车带到步道旁，离车库入口还有一段路。"
      },
      {
        "question": "Letňany 就在莱特纳公园旁吗？",
        "answer": "两处相距较远，需要预留地铁 C 线到 Vltavská 和换电车的时间。"
      },
      {
        "question": "玩半天适合停哪里？",
        "answer": "可选车库或换乘停车场。管制时段内连续停四小时已超过蓝区访客上限。"
      },
      {
        "question": "球赛当天要注意什么？",
        "answer": "先查体育场周边封路和 PID 返程班次，散场时预留排队时间。"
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
    "checked": "2026 年 12 月"
  },

  'letenska-plan': {
    h1: '莱特纳平原与公园之间怎么走',
    metaTitle: '莱特纳平原与公园的区别｜从 Sparta 站怎么走',
    metaDescription: '在 Sparta 站找到体育场对面的开阔平原，再往河岸方向走到节拍器与观景步道。了解活动场地和公园的位置区别。',
    intro: 'Letenská pláň 是体育场对面的空地，Letenské sady 是沿河高地公园。约见面时先说清地标再选电车站。',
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
          '平地适合运动，滑板区另在靠河的节拍器旁',
          '日常：遛狗、放风筝、跑步、踢球',
        ],
      },
      {
        heading: '两者如何相连',
        body: '从 Sparta 站到体育场对面的空地，朝河走可到节拍器基座后方的步道。登台另有台阶或很陡的坡道。',
      },
      {
        heading: '活动日预期',
        body: '活动期间部分平原封闭、电车拥挤、噪声传遍全山。如果你是为安静观景而来，出行前请查活动情况——公园本身通常开放，但氛围完全不同。',
      },
    ],
    faq: [
      {
        question: 'Letenská pláň 就是莱特纳公园吗？',
        answer: '两者相邻。平原在体育场旁，公园步道俯瞰河面。',
      },
      {
        question: 'Letenská pláň 为什么出名？',
        answer: '这里曾举行大型集会，包括 1989 年 11 月的示威活动。旧斯大林纪念碑的基座上如今立着节拍器。',
      },
      {
        question: 'Letenská pláň 具体在哪里？',
        answer: '在布拉格七区 Sparta 站附近的体育场对面。想看河景，继续往 Letenské sady 走。',
      },
      {
        question: '约在体育场选哪站？',
        answer: '选 Sparta，先约好马路哪一侧。',
      },
      {
        question: '从平原往哪里看河？',
        answer: '往节拍器走，再到临河高地步道。',
      },
      {
        question: '所有节庆入口都在 Sparta 旁吗？',
        answer: '不是。尤其是亭子附近的活动，先核对票面入口。',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints', 'map'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná——实用信息（场地与站点）', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: '2026 年 12 月',
  },

  'beer-garden': {
    h1: '莱特纳啤酒花园：带布拉格全景的露台',
    metaTitle: '莱特纳啤酒花园｜营业查询、现金付款与电车站',
    metaDescription: '从 Letenské náměstí 步行到莱特纳城堡旁的啤酒花园。查看季节性营业与现金付款提示，满座时可沿公共步道欣赏河景。',
    intro: '啤酒花园位于公园东侧的 Letenský zámeček 旁，适合坐在树下看对岸屋顶。想看多座桥前后排列，沿步道向西走过节拍器。',
    sections: [
      {
        heading: '位置与体验',
        body: '步行导航可搜 Letenský zámeček，地址为 Letenské sady 341。户外花园与楼内底层餐厅分开经营。公共步道无需消费。',
        list: [
          '从 Letenské náměstí 沿 Ovenecká 到博物馆，再从 Kostelní 走旋转木马旁的铺石短坡。',
          '城堡一层部分无障碍；上层只能走楼梯',
          '台地旁有儿童游乐场',
        ],
      },
      {
        heading: '开放时间与季节',
        body: '专程前往请查运营方的啤酒花园页面。公园开放时户外售卖处也可能休息，室内餐厅的营业时间不能用来判断花园是否供应饮品。',
      },
      {
        heading: '实用提示',
        list: [
          '温暖周末视野最好的座位最先满——日落前到达',
          '带好现金。运营方注明啤酒花园只收现金。',
          '旺季晚上并桌是常态：这是啤酒花园，不是餐厅',
          '垃圾请入桶——草坪是本地人的客厅',
        ],
      },
      {
        heading: '附近替代',
        body: '满座时可沿公共步道走，让河保持在左手边。在节拍器旁看 Čechův most，或继续去哈纳夫斯基亭看桥群。临近亭子有陡坡。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园啤酒花园在哪里？',
        answer: '在公园东侧的 Letenský zámeček 旁。从 Letenské náměstí 电车站沿 Ovenecká 走向博物馆。',
      },
      {
        question: '莱特纳啤酒花园冬天开吗？',
        answer: '请按日期向运营方确认。若售卖处休息，旁边的公共步道仍可看河景。',
      },
      {
        question: '莱特纳啤酒花园要门票吗？',
        answer: '不要。入场免费，只付柜台点单费用。',
      },
      {
        question: '户外花园能刷卡吗？',
        answer: '运营方注明啤酒花园只收现金，排队前请准备好。',
      },
      {
        question: '没有座位还能看河吗？',
        answer: '可以。在旁边的公共步道透过树隙看河。',
      },
      {
        question: '怎样避开旋转木马旁的坡？',
        answer: '从 Korunovační 内政部楼后入园，经中部步道走向城堡。',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Letenský zámeček 啤酒花园', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček——经营方官网', url: 'https://www.letenskyzamecek.cz/' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 12 月',
  },

  metronome: {
    h1: '布拉格节拍器与莱特纳观景平台',
    metaTitle: '布拉格节拍器｜莱特纳平台、台阶与河景',
    metaDescription: '布拉格节拍器位于捷克桥上方。比较河岸阶梯与从公园高处接近平台的走法，了解旧纪念碑基座和下方滑板场的位置。',
    intro: '布拉格节拍器坐落在 Čechův most 上方的旧斯大林纪念碑基座上。公园步道正对桥身，若要登上摆锤所在的高台，还得再爬一段。',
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
          '从 Čechův most 河边上山有长楼梯。从 Korunovační 可走内政部楼后的平缓道路进入公园。',
          '下方是正在使用的滑板场，预期滑板、自行车与观众',
          '登台要走台阶或非常陡的坡道。绕行可走靠 Letenská pláň 一侧的基座后方。',
          '想看桥群，可继续向西前往哈纳夫斯基亭，临近观景点坡度增大。',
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
      {
        question: '节拍器正对哪座桥？',
        answer: 'Čechův most。长阶连接河堤与上方公园。',
      },
      {
        question: '怎样绕开河边长阶？',
        answer: '从高地 Korunovační 出发，沿内政部楼后柏油路进园。',
      },
      {
        question: '从这里往哪边去亭子？',
        answer: '向西走，河在左边。观景点前有陡坡。',
      },
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset', 'accessibility', 'map'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: '布拉格城市旅游——Letná', url: 'https://prague.eu/en' },
    ],
    checked: '2026 年 12 月',
  },

  'hanavsky-pavilion': {
    h1: '哈纳夫斯基亭与伏尔塔瓦河观景处',
    metaTitle: '哈纳夫斯基亭｜铸铁建筑、桥群观景处与坡道',
    metaDescription: '在莱特纳西侧寻找建于 1891 年的铸铁亭，了解亭前公共观景处的位置和从河岸上来的坡度。',
    intro: '哈纳夫斯基亭在节拍器西侧。从亭前的公共观景处顺着伏尔塔瓦河弯道望去，可看到多座桥前后排列。拍照无需进入建筑。',
    sections: [
      {
        heading: '建筑',
        body: '该亭由 Komárov 铁厂为 1891 年布拉格领地百年博览会（Jubilee Territorial Exhibition）制作的展览与推广亭。它是布拉格历史上第一座以铸铁与混凝土建造的建筑，装饰性新巴洛克造型对工业产品而言刻意异域。它矗立于莱特纳平原的岩台上，与主散步道稍隔开。',
      },
      {
        heading: '台地',
        body: '沿河道方向取景。先用广角从树隙中找到桥群，再收紧画面。若想正对一座桥拍摄，向东去 Čechův most 上方的节拍器。',
      },
      {
        heading: '到达与坡度',
        list: [
          '从节拍器过来的一侧更陡，坡度接近另一侧的两倍。',
          '从 Chotkovy sady 经 Badeniho 入园，起初高差小，但柏油路有裂缝和横坡。亭子附近较缓的一侧也有约 6% 的坡度。',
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
        answer: '建筑入口有台阶，室外观景处也有坡。如果无法应付陡坡，可从 Korunovační 进入中部步道，在亭子前折返。',
      },
      {
        question: '捷克语地图搜什么？',
        answer: '搜布拉格七区的 Hanavský pavilon。桥群观景处在建筑外。',
      },
      {
        question: '从西侧来在哪站下车？',
        answer: '选 Chotkovy sady，经 Badeniho 入园。回程班次单独查。',
      },
      {
        question: '能从这里走到啤酒花园吗？',
        answer: '可以。让河在右边，向东走过节拍器。亭子附近有坡。',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history', 'map'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: '布拉格城市旅游——Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilon/' },
    ],
    checked: '2026 年 12 月',
  },

  'walking-route': {
    h1: '莱特纳公园步行路线：从啤酒花园到桥群观景点',
    metaTitle: '莱特纳公园步行路线｜从啤酒花园出发走 60–90 分钟',
    metaDescription: '从啤酒花园向西，经节拍器到哈纳夫斯基亭旁看桥群。全程含停留约 60–90 分钟，时间有限可在节拍器折返。',
    intro: '从啤酒花园向亭子走时，伏尔塔瓦河在左手边。走完可从 Chotkovy sady 搭车，或沿原路返回。需要避开陡坡时，先选好折返点。',
    sections: [
      {
        heading: '路线分步',
        list: [
          '在 Letenské náměstí 下车，沿 Ovenecká 走到博物馆。',
          '穿过 Kostelní，走旋转木马旁的铺石短坡上山。',
          '在 Letenský zámeček 的啤酒花园旁，从树隙看河对岸。',
          '沿高地步道向西，到正对 Čechův most 的节拍器。',
          '从基座靠平原的一侧绕行，避开登台的陡坡与台阶。',
          '继续向西往 Hanavský pavilon，走最后一段前先看坡度是否合适。',
          '在亭前公共步道顺河道望去，欣赏层叠的桥群。',
          '经 Badeniho 去 Chotkovy sady 搭电车，或沿原路返回，回程河在右侧。',
        ],
      },
      {
        heading: '时间与体力安排',
        body: '从啤酒花园走到亭子，含拍照建议留 60–90 分钟。电车站到公园、原路返回及参观博物馆的时间另算。',
      },
      {
        heading: '缩短版',
        list: [
          '只看桥群：从 Badeniho 进园，预留时间走最后的坡道。',
          '短线：在节拍器折返，避开通往亭子的陡坡。',
          '半日：加 Kostelní 街的国家技术博物馆与旋转木马',
        ],
      },
      {
        heading: '路面与天气',
        body: '主路有柏油和拼花铺石路面。雨后留意 Kostelní 上坡的湿滑石面，避开泥泞近路。下河边前先看路况。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园步行路线多长？',
        answer: '单程步道含停留预留 60–90 分钟。原路步行返回需要另加时间。',
      },
      {
        question: '莱特纳公园步行难吗？',
        answer: '中段较平缓。留意博物馆旁的上坡，以及从节拍器前往亭子时的陡坡。',
      },
      {
        question: '能推婴儿车走莱特纳吗？',
        answer: '从 Korunovační 走内政部楼后平缓的柏油路。选中部主步道的一段原路往返。',
      },
      {
        question: '临河步道从哪里开始？',
        answer: '先定位 Letenský zámeček，然后向西走，河在左侧。',
      },
      {
        question: '步道必须经过节拍器高台吗？',
        answer: '不用。从靠平原的基座后方绕行，再向西走。',
      },
      {
        question: '不走回头路，在哪里结束？',
        answer: '从亭子往 Badeniho 出园，查 Chotkovy sady 的电车。',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka', 'viewpoints'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  'from-old-town': {
    h1: '从老城步行到莱特纳公园',
    metaTitle: '老城广场到莱特纳公园｜捷克桥、上山台阶与电车',
    metaDescription: '从老城广场经 Pařížská 街和捷克桥上山，步行预留约 20–30 分钟。比较通往节拍器的阶梯和电车替代路线。',
    intro: '从老城广场直走节拍器的路线要过 Čechův most，再爬长阶。若想少爬坡，可乘公共交通到高地。',
    sections: [
      {
        heading: '步行路线',
        body: '从老城广场沿 Pařížská 步行，过 Čechův most。正前方长阶通往节拍器区域。到公园后向西去哈纳夫斯基亭，向东去啤酒花园。',
        list: [
          '起点：老城广场，沿 Pařížská 出发',
          '时间：正常步速 20–30 分钟，含停留更久',
          '爬升：从河面到台地约 40 米',
          '路面：城市街道与台阶——穿平底鞋，勿穿高跟',
        ],
      },
      {
        heading: '交通替代',
        body: '从 Staroměstská 或 Můstek 乘 A 线到 Hradčanská。用 PID 查往 Sparta、Korunovační 的电车，避开河边长阶。',
      },
      {
        heading: '步行时机',
        body: '尽量趁天亮走楼梯。日落前决定留在节拍器旁，还是继续向西去桥群观景处。',
      },
      {
        heading: '与城堡串联',
        body: '布拉格城堡与莱特纳在同一岸。从公园西侧经人行桥去 Chotkovy sady，无需再次过河。',
      },
    ],
    faq: [
      {
        question: '从老城广场步行要留多久？',
        answer: '从老城广场经 Čechův most 约留 20–30 分钟。爬楼梯较慢或沿途拍照需多留时间。',
      },
      {
        question: '从老城怎样搭地铁转电车？',
        answer: '乘 A 线到 Hradčanská，再换电车。走中部步道选 Korunovační，去博物馆选 Letenské náměstí。',
      },
      {
        question: '能从查理大桥走到莱特纳公园吗？',
        answer: '能。过查理大桥，穿小城区继续，向东北爬上高原——约 30 分钟。',
      },
      {
        question: '哪座桥通往长阶？',
        answer: '从 Pařížská 过 Čechův most 到节拍器下方。',
      },
      {
        question: '爬完楼梯怎么去看桥群？',
        answer: '向西走到哈纳夫斯基亭，观景处前有坡。',
      },
      {
        question: '回程可以不下长阶吗？',
        answer: '可以。从 Korunovační 查回市中心的电车接驳。',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: '布拉格市旅游局：Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/' },
      { label: '布拉格城市旅游——查理大桥', url: 'https://prague.eu/en/objevujte/charles-bridge-karluv-most/' },
    ],
    checked: '2026 年 12 月',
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
    h1: '莱特纳公园开放时间与门票',
    metaTitle: '莱特纳公园开放时间｜免费区域与收费项目',
    metaDescription: '莱特纳公园步道和观景处免费开放。旋转木马、博物馆和餐饮各有营业安排，查清开放时段与收费项目再出发。',
    intro: '莱特纳不是只有一个开放时间的单一场所，这是游览前最该理解的一点。公园本身从不关闭也从不收费；园内与周边的事物各有经营者、时间与票价。',
    sections: [
      {
        heading: '公园与观景点',
        body: 'Letenské sady 与 Letenská pláň 是公共市政绿地：每天 24 小时、全年开放，免费。台地、散步道与开阔地均无门、无闭园、无门票。',
      },
      {
        heading: '有时间与价格的部分',
        list: [
          'Letenský zámeček 旁的啤酒花园：消费用现金，户外营业情况请查运营方。',
          '莱特纳旋转木马——2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日运营；单次 120 捷克克朗，仅现场购票',
          '国家技术博物馆——收费，通常周一闭馆；当前时间查 ntm.cz',
          '国家农业博物馆——收费，查 nzm.cz',
          'Expo 58 ART 画廊，出发前先查公众展期',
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
        answer: '公共步道免费。啤酒花园按点单消费，旋转木马、博物馆和活动票价另查。',
      },
      {
        question: '莱特纳旋转木马什么时候开？',
        answer: '2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日；单次 120 克朗，仅现场购票。',
      },
      {
        question: '莱特纳晚上有什么开放吗？',
        answer: '可以，户外步道仍开放。查好回程班次，不要指望深夜仍有餐饮服务。',
      },
      {
        question: '啤酒花园能刷卡吗？',
        answer: '户外花园运营方注明只收现金。',
      },
      {
        question: '活动会影响通行吗？',
        answer: '会。遇到平原围挡请按现场标志绕行。',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček 啤酒花园', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'NTM——莱特纳旋转木马（时间与票价）', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM——开放时间', url: 'https://www.ntm.cz/' },
    ],
    checked: '2026 年 12 月',
  },

  facilities: {
    "h1": "莱特纳公园设施：厕所、饮水、游乐场与垃圾桶",
    "metaTitle": "莱特纳公园设施｜卫生间、饮水与游乐场",
    "metaDescription": "莱特纳公园周边的厕所、游乐场、餐饮点与垃圾桶位置，哪些是季节性开放，以及你该自带什么。",
    "intro": "莱特纳是城市公园而非受管理景区，因此设施有限且部分季节性。老实说：厕所与餐饮只有两三处，游乐场很好，其他别指望——请自带饮水并带走垃圾。",
    "sections": [
      {
        "heading": "厕所",
        "body": "Na Bašťe 餐饮点（圣托马斯棱堡附近）的公共厕所为部分无障碍（厕间宽约 157 厘米，有折叠与固定扶手）。啤酒花园与城堡餐厅有顾客设施。高原其他地方的厕所不要指望，冬季尤甚。"
      },
      {
        "heading": "饮水",
        "body": "自带饮用水。走上观景步道前如需补水，先问营业中的小卖部。"
      },
      {
        "heading": "游乐场",
        "body": "圣托马斯棱堡附近岔口、直沥青路沿线有一座大型创意游乐场，是无障碍路线上的亲子停靠点。莱特纳城堡周围啤酒花园旁还有一座较小游乐场。"
      },
      {
        "heading": "餐饮与垃圾桶",
        "list": [
          "Na Bašťe——圣托马斯棱堡附近带露天座的餐饮点",
          "公园东端啤酒花园与城堡餐厅",
          "主散步道上的售货亭，多为季节性",
          "热门点设桶；人少时请把垃圾带走"
        ]
      },
      {
        "heading": "该带什么",
        "body": "水、一件挡风外套（山脊风大）、一个小垃圾袋。冬季请带手电——林荫道照明中等，小径则真的黑。"
      }
    ],
    "faq": [
      {
        "question": "莱特纳公园有厕所吗？",
        "answer": "有——Na Bašťe（圣托马斯棱堡附近）的公共厕所为部分无障碍，啤酒花园与城堡餐厅有顾客设施。"
      },
      {
        "question": "莱特纳公园有直饮水吗？",
        "answer": "尤其夏天请自带水，如需补水可先问营业中的小卖部。"
      },
      {
        "question": "莱特纳公园有游乐场吗？",
        "answer": "有。圣托马斯棱堡附近一座大型游乐场，莱特纳城堡啤酒花园旁一座较小的。"
      },
      {
        "question": "Na Baště 的卫生间轮椅能进吗？",
        "answer": "隔间宽约 157 厘米，有扶手，入口路面不平。请提前确认轮椅转向空间和当天通行情况。"
      },
      {
        "question": "冬天园内能买到吃的吗？",
        "answer": "季节性摊位可能停业，可在 Letenské náměstí 附近先买好点心。"
      },
      {
        "question": "野餐垃圾怎么处理？",
        "answer": "投进还有空间的垃圾桶。桶满时把食物残渣和包装带走，避免动物翻食。"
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
        "label": "布拉格城市旅游——Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      }
    ],
    "checked": "2026 年 12 月"
  },

  'with-kids': {
    h1: '带孩子游莱特纳公园：游乐场、婴儿车与节奏',
    metaTitle: '带孩子游莱特纳公园｜游乐场与婴儿车路线',
    metaDescription: '带孩子游览莱特纳公园：两座游乐场、婴儿车友好路线、旋转木马、厕所，以及一个家庭下午的节奏安排。',
    intro: '亲子游可以选博物馆旁的旋转木马，或从 Korunovační 平缓进入中部步道。推车无需登节拍器高台。',
    sections: [
      {
        heading: '按游乐场选路线',
        body: '去旋转木马和城堡旁的游乐场可走 Ovenecká 与 Kostelní。推车可改从 Korunovační 入园，短走一段去 Na Baště 附近的游乐场。',
        list: [
          '需要赶回去午睡时，只选一个游乐场即可。',
          '铺石路不平和坡道处要多留时间。',
          '厕所：Na Bašťe（部分无障碍）与城堡餐厅',
        ],
      },
      {
        heading: '婴儿车友好与否',
        body: '从 Korunovační 走内政部楼后的平缓柏油路。Kostelní 博物馆入口有短陡坡。走节拍器基座后方可避开登台的楼梯和坡道。',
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
        answer: '适合。想顺便坐旋转木马可选城堡旁的游乐场，走中部步道可去 Na Baště 附近的游乐场。',
      },
      {
        question: '能推婴儿车上莱特纳观景台吗？',
        answer: '从 Korunovační 走中部主路，到通往亭子的陡坡前折返。无需登节拍器高台。',
      },
      {
        question: '莱特纳旋转木马什么时候开？',
        answer: '2026 年季 5 月 1 日至 9 月 28 日，周五、周六、周日与公共假日；单次 120 克朗，现场购票。',
      },
      {
        question: '哪个游乐场适合与旋转木马一起玩？',
        answer: '选东侧 Letenský zámeček 旁的游乐场。',
      },
      {
        question: '途中在哪里安排如厕？',
        answer: '先确认圣托马斯棱堡旁 Na Baště 的洗手间是否开放。',
      },
      {
        question: '孩子能在步道旁看滑板吗？',
        answer: '陪孩子站在边缘，避开助跑和落地区域。',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM——莱特纳旋转木马', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 12 月',
  },

  picnic: {
    "h1": "莱特纳公园野餐地点与注意事项",
    "metaTitle": "莱特纳公园野餐｜草坪、树荫与烧烤规定",
    "metaDescription": "在哪里铺野餐垫，热天哪里有树荫？了解 Letenské náměstí 周边补给和布拉格第七区对园内烧烤的规定。",
    "intro": "在草地上野餐正是莱特纳存在的意义——至少对布拉格人如此。温暖傍晚草坪上铺满毯子，没人介意，只要你遵守基本规矩。\n\n本页讲坐哪里、什么真的被允许，以及如何不当那个被人吐槽的人。",
    "sections": [
      {
        "heading": "在哪里铺开",
        "list": [
          "公园中部散步道沿线草坪——离观景墙最近",
          "莱特纳平原开阔草地——空间大、风大、工作日人少",
          "莱特纳城堡周围台地——靠近游乐场与啤酒花园",
          "避开运动场与节拍器下方滑板区"
        ]
      },
      {
        "heading": "规则与礼仪",
        "body": "莱特纳是市政绿地，适用普通公园规则：禁止烧烤与明火、按告示避免玻璃制品上草坪、犬只必要时系绳、不得损坏树木草坪。音乐请私人化——整座山都听得见。本地习惯是把每一件垃圾带走或投入最近垃圾桶。"
      },
      {
        "heading": "补给",
        "body": "可在 Letenské náměstí 附近采购，沿 Ovenecká 走向公园。即使打算光顾小卖部，也建议带水。"
      },
      {
        "heading": "时机",
        "body": "趁天亮看清地面再铺垫子。日落前留出收拾和回主路的时间。"
      }
    ],
    "faq": [
      {
        "question": "莱特纳公园可以野餐吗？",
        "answer": "可以——草坪野餐是公园主要用途之一。只是禁止烧烤与明火，并请带走垃圾。"
      },
      {
        "question": "莱特纳公园最佳野餐地点？",
        "answer": "想看景选中部散步道沿线草坪；想空间大、人少去莱特纳平原草地。"
      },
      {
        "question": "莱特纳公园附近有买野餐补给的地方吗？",
        "answer": "入园前可在 Letenské náměstí 附近采购，带足回程饮用水。"
      },
      {
        "question": "一次性烤炉可以用吗？",
        "answer": "布拉格第七区不允许在莱特纳公园烧烤，建议带能直接吃的冷食。"
      },
      {
        "question": "热天哪里有树荫？",
        "answer": "在林荫道旁的草地找阴凉处，开阔平原中午很少有遮挡。"
      },
      {
        "question": "需要带野餐垫吗？",
        "answer": "建议带。桌椅由大家共用，到场时可能已经坐满。"
      }
    ],
    "related": [
      "facilities",
      "with-kids",
      "viewpoints",
      "seasons",
      "letenska-plan"
    ],
    "checked": "2026 年 12 月",
    "sources": [
      {
        "label": "Praha 7 – Pořádání pikniků",
        "url": "https://www.praha7.cz/potrebuji-zaridit/poradani-akci/poradani-pikniku/"
      }
    ]
  },

  running: {
    h1: '莱特纳公园跑步：路线、路面与坡度',
    metaTitle: '莱特纳公园跑步｜路线、路面与坡度',
    metaDescription: '从 Korunovační 平缓入口起跑，沿中部步道跑步，按体力决定是否加上亭子附近的坡段。',
    intro: '轻松跑可从 Korunovační 出发走中部步道。想增加坡度可加上西侧哈纳夫斯基亭路段。在 Letenské náměstí 下电车，博物馆附近仍有上坡。',
    sections: [
      {
        heading: '选择折返点',
        body: '从 Korunovační 内政部楼后出发。沿中部步道跑向节拍器，从基座后方绕过。想轻松跑，可在亭子附近的坡道前折返。',
        list: [
          '短线：沿中部步道往返。',
          '坡段：路况允许时继续向哈纳夫斯基亭跑。',
          '长线：没有活动封路时，加跑 Sparta 旁的空地。',
        ],
      },
      {
        heading: '路面与坡度',
        body: '柏油和拼花铺石路交替。注意 Kostelní 附近的湿滑石面，以及节拍器以西通往亭子的陡坡。',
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
        answer: '可以。沿公园主路跑，在观景点与繁忙路口减速。',
      },
      {
        question: '莱特纳公园适合跑步吗？',
        answer: '适合轻松带景的跑——平坦山脊路、铺装路面与景观——而非结构化场地训练。',
      },
      {
        question: '跑步时水和包放哪？',
        answer: '没有储物柜。请轻装，或利用 Letenské náměstí 周边的商店与咖啡厅。',
      },
      {
        question: '哪里起跑比较平缓？',
        answer: '走 Korunovační 内政部楼后的柏油路。',
      },
      {
        question: '哪一段适合加练坡度？',
        answer: '从节拍器往亭子跑，靠近观景处坡度增大。',
      },
      {
        question: '哪些地方需要减速？',
        answer: '路口、滑板区和拥挤拍照点附近请减速。',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  cycling: {
    h1: '骑行前往与游览莱特纳公园',
    metaTitle: '骑行去莱特纳公园｜河岸上坡路线与园内规则',
    metaDescription: '从伏尔塔瓦河岸骑上莱特纳，了解哪些路段需下车推行，以及如何把骑行和桥群观景步道串起来。',
    intro: '骑车去莱特纳是最舒服的进山方式之一：沿河路径平坦连续，从河岸到高原的爬坡短但实在。公园内部骑行实际受限——散步道上请推车。',
    sections: [
      {
        heading: '骑车到达',
        body: '伏尔塔瓦河滨自行车道连接老城、Holešovice 与 Karlín 到莱特纳脚下，再爬约四十米到高原。共享单车随处可见，但请在上车前查清运营商对公园与山坡骑行的规定。',
      },
      {
        heading: '爬坡',
        body: '河边车道经过 Čechův most 楼梯下方。请用骑行地图另选上山路线。Kostelní 的铺石人行道有短陡坡。',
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
        answer: '河岸比高地步道低得多。Čechův most 正前方有台阶，Kostelní 博物馆旁的路局部较陡。',
      },
      {
        question: '莱特纳公园附近有共享单车吗？',
        answer: '有，共享单车遍布布拉格中心与沿河路线。结束骑行前请查运营商地图上 Letenské náměstí 附近的可停区域。',
      },
      {
        question: '能从 Čechův most 直骑上山吗？',
        answer: '前方是楼梯，先另选有标志的骑行路线。',
      },
      {
        question: '拍照时在哪里下车？',
        answer: '到拥挤观景处前下车，留出通行空间。',
      },
      {
        question: '博物馆旁是平缓坡道吗？',
        answer: '不是。旋转木马旁的人行道短而陡。',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka', 'accessibility'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  skateboarding: {
    h1: '莱特纳滑板：节拍器下方的场地',
    metaTitle: '莱特纳滑板场｜节拍器下方的位置与观看提示',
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
        body: '从 Letenská pláň 到基座后方，或从城堡沿步道向西走。请在滑板区边缘停留。登高台另有台阶或陡坡。',
      },
      {
        heading: '观看礼仪',
        body: '请靠场地边缘、避开滑行线路。不要站在坡道底部或坐在障碍物上。从外围拍摄没问题，但有人冲刺时请退后。这是共享公共空间，它之所以能运转，正因为访客不挡路。',
      },
    ],
    faq: [
      {
        question: '莱特纳滑板点在哪里？',
        answer: '在 Čechův most 上方的节拍器下方，东侧是啤酒花园，西侧是哈纳夫斯基亭。',
      },
      {
        question: '初学者能在莱特纳滑板吗？',
        answer: '该场地初学者与高手都用，但人多——学新招请挑工作日清早。',
      },
      {
        question: '游客能看滑板吗？',
        answer: '能，请从外围观看。远离坡道与滑行线路，尤其有人正在冲坡时。',
      },
      {
        question: '从平原怎样去滑板区？',
        answer: '走向节拍器基座后方，再到滑板区边缘。',
      },
      {
        question: '穿过公园要上高台吗？',
        answer: '不用。基座后方的路可绕过台阶和陡坡。',
      },
      {
        question: '哪里拍桥不挡滑板？',
        answer: '到正对 Čechův most 的步道，避开滑行路线。',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night', 'getting-here'],
    sources: [
      { label: '布拉格城市旅游——Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: '2026 年 12 月',
  },

  photography: {
    h1: '莱特纳公园摄影：机位、镜头与光线',
    metaTitle: '莱特纳公园摄影｜桥群机位、镜头与光线',
    metaDescription: '从哈纳夫斯基亭拍伏尔塔瓦河桥群，在节拍器旁正对 Čechův most。按步道视角选焦距、安排光线。',
    intro: '莱特纳是横向全景而非纵向：你是隔河拍一座城。这意味着实用器材是标准变焦加一支短长焦，实用技术是为手中的光线选对山脊段落。',
    sections: [
      {
        heading: '机位',
        list: [
          '东侧：从 Letenský zámeček 旁的树隙拍对岸屋顶。',
          '西侧：在哈纳夫斯基亭前的公共步道，把多座桥放进同一画面。',
          '节拍器旁：让 Čechův most 的中轴对准画面中心，避开滑板路线。',
          '啤酒花园：试着用长椅作前景，别挡住步道。',
          'Letenská pláň：体育场一侧天空开阔，离桥群观景处较远。',
        ],
      },
      {
        heading: '镜头与参数',
        body: '先用广角找到河道弯曲的位置。在亭子旁用较长焦距避开近处枝叶。手机拍摄时，先比较主摄与长焦镜头，再考虑数码变焦。',
      },
      {
        heading: '光线方向',
        body: '步道随河道转弯。先查当天日落方位再选机位。若逆光让桥群轮廓模糊，可沿步道换位置，或等天色暗下来拍桥灯。',
      },
      {
        heading: '无人机与礼仪',
        body: '不要占用步道和楼梯平台。若考虑航拍，请在捷克官方 DroneMap 查询具体地点和日期的限制，确认所需许可后再决定是否起飞。',
      },
    ],
    faq: [
      {
        question: '莱特纳公园最佳拍照点？',
        answer: '拍层叠桥群去哈纳夫斯基亭前的公共观景处，正对 Čechův most 则去节拍器旁。',
      },
      {
        question: '莱特纳公园能飞无人机吗？',
        answer: '公园开放不等于允许飞行。通过 DroneMap 查当下分区和条件，无法确认许可时请在地面拍摄。',
      },
      {
        question: '拍莱特纳用什么镜头？',
        answer: '标准变焦适合河湾全景。在亭前可用中长焦让桥群占满画面。',
      },
      {
        question: '不登节拍器高台能拍桥吗？',
        answer: '可以。从节拍器下方步道正对 Čechův most 拍，避开滑板区。',
      },
      {
        question: '手机怎么拍河湾？',
        answer: '在亭前用主摄先拍，移动到树枝不遮桥的位置再收紧构图。',
      },
      {
        question: '傍晚拍照从哪一端开始？',
        answer: '时间短直接去亭子拍桥。有余裕则先在啤酒花园拍屋顶，再向西走。',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion', 'walking-route'],
    sources: [
      { label: '布拉格日落时间与方向', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: '捷克空管局 DroneMap', url: 'https://aim.rlp.cz/index.php?lang=en&p=uas-drones' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  'at-night': {
    h1: '莱特纳公园夜间：照明路线、出口与返程',
    metaTitle: '莱特纳公园夜游｜步道照明、出口与返程电车',
    metaDescription: '了解主路与支路夜间照明的差别，安排节拍器附近的夜景停留，提前选好离园出口和返程电车。',
    intro: '莱特纳是布拉格少数真正可在天黑后使用的观景点——免费、开放、满是本地人。代价是林荫道照明只是中等，一离开主散步道公园就真的黑了。',
    sections: [
      {
        heading: '夜景什么样',
        body: '入夜后可在节拍器附近沿 Čechův most 取景。即使摆锤没动或没亮灯，桥身仍是清晰的拍摄主体。',
      },
      {
        heading: '哪些路线有灯',
        list: [
          '从城堡沿铺石坡道下到 Kostelní，经 Ovenecká 回 Letenské náměstí。',
          '通往节拍器的山脊路——照明中等、人更少',
          '小径与未铺装捷径——黑暗，夜间请避开',
          '莱特纳平原——开阔暴露，几乎无照明',
        ],
      },
      {
        heading: '回家',
        body: '西侧观景点可在 PID 查 Chotkovy sady，中部步道可查 Korunovační。离园前核对当晚班次和站台。',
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
        answer: '在 PID 输入返程时间和方向。啤酒花园附近查 Letenské náměstí，亭子附近查 Chotkovy sady。',
      },
      {
        question: '西侧出口靠近哪站？',
        answer: '从 Badeniho 出园，查 Chotkovy sady。',
      },
      {
        question: '拍夜景必须登高台吗？',
        answer: '不必。可在节拍器下方沿桥身取景。',
      },
      {
        question: '夜里花园还供应饮品吗？',
        answer: '晚到请单独核对户外售卖处时间。',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID——出行信息', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'letensky-chateau': {
    h1: '莱特纳城堡与别墅周边',
    metaTitle: '莱特纳城堡 Letenský zámeček｜别墅与餐厅',
    metaDescription: '从旋转木马附近辨认莱特纳城堡的塔楼，分清别墅内的餐厅、户外啤酒花园和河岸上方的公共步道。',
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
          '户外啤酒花园：带好现金，单独确认营业情况。',
          '台地旁儿童游乐场',
          '建筑本身也是婚礼与私人活动热门场地',
        ],
      },
      {
        heading: '参观',
        body: '从 Letenské náměstí 沿 Ovenecká 到博物馆，穿过 Kostelní，经旋转木马旁上坡到 Letenské sady 341。想走缓坡，可从 Korunovační 经中部步道前往。',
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
      {
        question: '下电车后沿哪条街走？',
        answer: '从 Letenské náměstí 沿 Ovenecká 到 Kostelní 和旋转木马。',
      },
      {
        question: '游乐场在哪里？',
        answer: '在公园东侧花园旁。',
      },
      {
        question: '怎么去节拍器？',
        answer: '沿步道向西，河在左边。',
      },
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček 啤酒花园', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček——经营方官网', url: 'https://www.letenskyzamecek.cz/' },
      { label: '布拉格城市旅游——Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: '2026 年 12 月',
  },

  'letna-carousel': {
    h1: '布拉格莱特纳旋转木马',
    metaTitle: '莱特纳旋转木马｜运营季、票价与木亭位置',
    metaDescription: '在 Kostelní 街附近寻找木亭，了解 2026 年公布的运营季和票价。计划乘坐前请核对国家技术博物馆最新公告。',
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
        body: '从 Letenské náměstí 沿 Ovenecká 到博物馆。旋转木马就在国家技术博物馆对面、穿过 Kostelní 后入园的铺石短陡坡旁。',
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
      {
        question: '旋转木马旁步道正对哪家博物馆？',
        answer: 'Kostelní 街的国家技术博物馆。',
      },
      {
        question: '从博物馆过来有坡吗？',
        answer: '有，木马旁有铺石短陡坡。',
      },
      {
        question: '木马停运时带孩子去哪？',
        answer: '继续到 Letenský zámeček 旁的游乐场。',
      },
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM——莱特纳旋转木马（季节、运营日、票价）', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: '布拉格城市旅游——The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: '2026 年 12 月',
  },

  'expo-58': {
    "h1": "Expo 58 ART 与世博会餐厅旧址",
    "metaTitle": "布拉格 Expo 58 ART 建筑、展览与参观路线",
    "metaDescription": "在莱特纳公园寻找布鲁塞尔世博会捷克斯洛伐克餐厅旧址，了解弧形玻璃外墙的观赏位置及画廊开放安排。",
    "intro": "伏尔塔瓦河上方这座弧形玻璃建筑，曾接待布鲁塞尔世博会的食客。今天沿莱特纳公园东侧找 Expo 58 ART 即可。",
    "sections": [
      {
        "heading": "世博会上的餐厅",
        "body": "František Cubr、Josef Hrubý 和 Zdeněk Pokorný 为 1958 年布鲁塞尔世博会设计了捷克斯洛伐克展区。迁到莱特纳的是其中的餐厅。"
      },
      {
        "heading": "从布鲁塞尔到莱特纳",
        "body": "世博会后餐厅被拆运到布拉格，在河岸高处重建。沿公共步道走，能看到玻璃幕墙如何顺着山坡转弯。"
      },
      {
        "heading": "现在的用途",
        "body": "Expo 58 ART 举办展览和拍卖预展。若想看某件作品，请核对预展日期和最后一个公众参观日。"
      },
      {
        "heading": "参观",
        "body": "从旋转木马和莱特纳城堡一带沿园内高处步道向东，目的地是 Letenské sady 1500/80。"
      }
    ],
    "faq": [
      {
        "question": "整座世博展馆都迁到了这里吗？",
        "answer": "莱特纳重建的是捷克斯洛伐克展区的餐厅部分。"
      },
      {
        "question": "现在还能来这里吃午餐吗？",
        "answer": "“布鲁塞尔餐厅”是历史名称。想吃饭可查附近莱特纳城堡餐厅的营业时间。"
      },
      {
        "question": "两场展览之间能进楼吗？",
        "answer": "若画廊当天没有公布公众开放时段，请按只看外观安排。"
      },
      {
        "question": "哪里适合拍玻璃幕墙？",
        "answer": "在公共步道上退开几步，沿弧面斜拍，给画廊门口留出通道。"
      },
      {
        "question": "导航填什么地址？",
        "answer": "填 Letenské sady 1500/80, Praha 7。已经在山上就沿公园步道走。"
      },
      {
        "question": "看完外观还能顺路去哪？",
        "answer": "往旋转木马方向折返，可接着去 Kostelní 街的两座博物馆。先确认开馆时间。"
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
    "checked": "2026 年 12 月"
  },

  'national-technical-museum': {
    h1: '布拉格国家技术博物馆',
    metaTitle: '布拉格国家技术博物馆｜展览、开放日与交通',
    metaDescription: '布拉格国家技术博物馆位于 Kostelní 街 42 号。了解馆内看点、开放日和交通，参观后可顺路去对面看旋转木马。',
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
        body: '穿过 Kostelní 走向旋转木马，沿铺石短坡上行可到 Letenský zámeček。若需更平缓的入口，可考虑 Korunovační 内政部楼后的道路。',
      },
      {
        heading: '一个可行的半天',
        list: [
          '地铁 A 线到 Hradčanská 或电车到 Letenské náměstí 到达',
          '先看博物馆（约 2 小时）',
          '沿旋转木马旁的坡道上行至啤酒花园。',
          '沿步道向西走到节拍器。',
          '时间和天色允许时，继续去哈纳夫斯基亭看桥群。',
        ],
      },
    ],
    faq: [
      {
        question: '国家技术博物馆离莱特纳公园近吗？',
        answer: '很近。穿过 Kostelní 就是旋转木马旁的公园入口，铺石路很短但较陡。',
      },
      {
        question: '国家技术博物馆周一闭馆吗？',
        answer: '主馆周一闭馆。当前开放时间与票价请查 ntm.cz。',
      },
      {
        question: '博物馆和莱特纳公园能一天逛完吗？',
        answer: '轻松可以——馆内两小时加山脊步行与日落就是自然的半日。',
      },
      {
        question: '去博物馆选哪站？',
        answer: '从 Letenské náměstí 沿 Ovenecká 到 Kostelní。',
      },
      {
        question: '进公园的上坡平缓吗？',
        answer: '旋转木马旁有较陡的铺石路段。',
      },
      {
        question: '参观后时间不多，去哪里看景？',
        answer: '先到城堡旁看河景。亭子还要向西走过节拍器。',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM——官网', url: 'https://www.ntm.cz/' },
      { label: '布拉格城市旅游——National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: '2026 年 12 月',
  },

  'national-agricultural-museum': {
    "h1": "布拉格国家农业博物馆",
    "metaTitle": "布拉格国家农业博物馆｜屋顶露台与无障碍入口",
    "metaDescription": "在 Kostelní 街 44 号看农机和食物主题展览。查找农业博物馆入口、电梯和屋顶露台开放安排，避免与隔壁技术博物馆混淆。",
    "intro": "农业博物馆在 Kostelní 街 44 号，可看农机和食物主题展览。屋顶露台开放时还能俯瞰布拉格。",
    "sections": [
      {
        "heading": "建筑与藏品",
        "body": "博物馆占用的功能主义建筑建于 1930 年代后半，由建筑师 Milan Babuška 设计——与对面的技术馆同一建筑师。展览涵盖捷克土地的农业、林业、食品与乡村生活，农机藏品扎实，对乡村议题感兴趣者还有实用的支馆网络。"
      },
      {
        "heading": "屋顶露台",
        "body": "电梯可到部分铺有草坪的屋顶。天气不好时尤其要先问前台露台是否开放。"
      },
      {
        "heading": "无障碍",
        "body": "入口楼梯配四段坡道，建筑后侧还有第二适应入口带垂直升降台。两部电梯连接地下室与屋顶露台，并设适应厕所——这是布拉格较无障碍的博物馆建筑之一。"
      },
      {
        "heading": "与莱特纳串联",
        "body": "从 Letenské náměstí 沿 Ovenecká 到 Kostelní。博物馆对面进公园的路较陡，想走缓一些的入园路线可从 Korunovační 出发。"
      }
    ],
    "faq": [
      {
        "question": "国家农业博物馆有什么？",
        "answer": "农业、林业、食品与捷克乡村生活展览，位于 Kostelní 街 1930 年代功能主义建筑内，紧邻国家技术博物馆。"
      },
      {
        "question": "农业博物馆有观景台吗？",
        "answer": "屋顶露台可以俯瞰布拉格，搭电梯前先问前台当天是否开放。"
      },
      {
        "question": "国家农业博物馆无障碍吗？",
        "answer": "基本可以：坡道入口、后侧带升降台的第二适应入口、通往屋顶露台的电梯与适应厕所。"
      },
      {
        "question": "怎样避免进错馆？",
        "answer": "农业博物馆是 44 号，隔壁 42 号是技术博物馆，两馆分别售票。"
      },
      {
        "question": "周一能参观吗？",
        "answer": "通常周二至周日 09:00–17:00 开放，节假日请查布拉格分馆公告。"
      },
      {
        "question": "带孩子时间有限先看什么？",
        "answer": "可优先看农机展。若还想上屋顶，闭馆前留出等电梯下楼的时间。"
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
        "label": "布拉格城市旅游——National Museum of Agriculture",
        "url": "https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/"
      },
      {
        "label": "布拉格城市旅游——Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "NZM Praha",
        "url": "https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague"
      }
    ],
    "checked": "2026 年 12 月"
  },

  'to-stromovka': {
    "h1": "从莱特纳公园步行到斯特罗莫夫卡公园",
    "metaTitle": "莱特纳到斯特罗莫夫卡公园｜步行与电车路线",
    "metaDescription": "从 Kostelní 经 Ovenecká 到斯特罗莫夫卡上方入口，或从 Výstaviště 前往池塘和天文馆。",
    "intro": "先选目的地。从莱特纳的博物馆一侧走去公园高处较顺路，去天文馆和低处步道则从 Výstaviště 更近。",
    "sections": [
      {
        "heading": "路线",
        "body": "从 Kostelní 沿 Ovenecká 向北，在 Letenské náměstí 走人行横道过电车轨道，继续沿 Ovenecká 到 Místodržitelský letohrádek 一带的公园入口，再循指示下坡去池塘。"
      },
      {
        "heading": "Stromovka 有何不同",
        "body": "Stromovka 是谷地公园——平坦、多树、夹在河与铁路之间；莱特纳是有景的山脊。Stromovka 更适合长距离荫下散步、天文馆与水族馆；莱特纳更适合全景与日落。两者互补而非替代。"
      },
      {
        "heading": "实务提示",
        "body": "想从低处进园，可用 PID 查到 Výstaviště 的电车，再沿园路向天文馆走，绕开活动围栏。"
      }
    ],
    "faq": [
      {
        "question": "要预留多久？",
        "answer": "从博物馆慢走到公园上方边缘可预留约半小时，下坡去池塘另算。"
      },
      {
        "question": "要过铁路吗？",
        "answer": "沿 Ovenecká 从南侧入园，无需跨过铁路。"
      },
      {
        "question": "推婴儿车去池塘怎么走省力？",
        "answer": "从 Výstaviště 一侧进园可避开高处下来的长坡，注意现场绕行标志。"
      },
      {
        "question": "需要买展览场门票吗？",
        "answer": "公共园路免费。若展览场设闸，沿 Stromovka 指示牌走。"
      },
      {
        "question": "想看日落在哪结束？",
        "answer": "想看河景就把莱特纳放在最后。从池塘返回时要预留爬坡时间。"
      },
      {
        "question": "能顺道去水族馆吗？",
        "answer": "海洋世界在展览场内。离开公园前先查水族馆的最晚入场时间和票价。"
      }
    ],
    "related": [
      "walking-route",
      "cycling",
      "running",
      "prague-parks-comparison",
      "map"
    ],
    "checked": "2026 年 12 月",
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
    h1: '从莱特纳公园步行到布拉格城堡',
    metaTitle: '莱特纳公园到布拉格城堡｜经 Chotkovy sady 步行',
    metaDescription: '从莱特纳向西经人行桥到 Chotkovy sady，再到布拉格城堡。出发前查花园开放情况及电车接驳。',
    intro: '布拉格城堡与莱特纳在伏尔塔瓦河同一岸。从公园西侧可沿高地前行，不必下到河边或过查理大桥。',
    sections: [
      {
        heading: '步行路线',
        body: '从啤酒花园向西走过节拍器，到 Badeniho 一侧，经人行桥进入 Chotkovy sady。往 Královský letohrádek 方向走，确认当天开放的城堡入口。',
        list: [
          '第一处定位：Chotkovy sady',
          '下一处定位：Královský letohrádek',
          '花园通行取决于季节与开放时段。',
          '若花园关门，查从 Pražský hrad 站一侧进入的路线。',
        ],
      },
      {
        heading: '路线选项',
        list: [
          '想拍桥群，可在人行桥前绕去哈纳夫斯基亭，途中有坡。',
          '想少走一点，可从莱特纳西侧 Badeniho 附近出发。',
          '若还想游查理大桥，可参观城堡后经小城区前往。',
        ],
      },
      {
        heading: '休息点与节奏',
        body: '在观景点久留前，先查想参观建筑的最后入场时间。城堡园区与各建筑的开放时间不同。',
      },
      {
        heading: '交通替代',
        body: '用 PID 查到 Pražský hrad 站的班次，下车后按指示前往第二庭院。',
      },
    ],
    faq: [
      {
        question: '怎样估算步行到城堡的时间？',
        answer: '用实际起点经 Chotkovy sady 导航到当天开放的入口。从啤酒花园出发比从 Badeniho 出发多了一段横穿公园的路。',
      },
      {
        question: '能从莱特纳公园走到布拉格城堡吗？',
        answer: '可以。走通往 Chotkovy sady 的人行桥，全程留在伏尔塔瓦河同一岸。',
      },
      {
        question: '莱特纳到城堡的步行难吗？',
        answer: '高地路线避开了下到河边的路。Badeniho 附近路面不平，绕去亭子还有陡坡。',
      },
      {
        question: '该找哪座人行桥？',
        answer: '找连接 Letenské sady 和 Chotkovy sady、横跨道路的人行桥。',
      },
      {
        question: '皇家花园关门怎么办？',
        answer: '查 Pražský hrad 站到第二庭院的入口。',
      },
      {
        question: '途中值得绕去亭子吗？',
        answer: '想看桥群可去。若城堡预约时间紧，可跳过这段坡道。',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here', 'map'],
    sources: [
      { label: '布拉格市旅游局：Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: '布拉格城堡入口', url: 'https://www.hrad.cz/en/prague-castle-for-visitors/how-to-get-to-castle' },
      { label: '布拉格城堡——官方网站', url: 'https://www.hrad.cz/en' },
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'from-prague-airport': {
    h1: '从布拉格机场到莱特纳公园',
    metaTitle: '布拉格机场到莱特纳公园｜59 路无轨电车与地铁 A 线',
    metaDescription: '从机场乘 59 路无轨电车到 Nádraží Veleslavín，换地铁 A 线至 Hradčanská，再按公园入口选电车。带行李时预留换乘时间。',
    intro: '把路线分为无轨电车、地铁和到目标入口的有轨电车三段。为行李和最后的步行留出时间。',
    sections: [
      {
        heading: '公共交通',
        body: '乘 59 路无轨电车到 Nádraží Veleslavín，转地铁 A 线到 Hradčanská。找往 Sparta 方向的电车，上车前核对是否停靠 Korunovační 或 Letenské náměstí。',
        list: [
          '在 PID 输入抵达航站楼和最终的电车站。',
          '换乘站：Nádraží Veleslavín 和 Hradčanská',
          '去博物馆选 Letenské náměstí，下车后沿 Ovenecká 走。',
        ],
      },
      {
        heading: '带行李',
        body: '拉行李箱从 Korunovační 进园，可避开旋转木马旁的铺石陡坡。先查地铁电梯和所乘方向的站台通道。',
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
        answer: '乘 59 路无轨电车到 Nádraží Veleslavín，转地铁 A 线到 Hradčanská，再换电车到所选入口。',
      },
      {
        question: '机场到莱特纳公园多久？',
        answer: '按航班抵达时间查 PID，另加提取行李和末站到观景处的步行时间。',
      },
      {
        question: '能带行李去莱特纳公园吗？',
        answer: '拖箱子可从 Korunovační 走内政部楼后的柏油路，避开河边楼梯。',
      },
      {
        question: '从机场去啤酒花园查哪个终点？',
        answer: '查 Letenské náměstí，下车沿 Ovenecká 到博物馆与旋转木马旁。',
      },
      {
        question: '航站楼能直接坐 A 线吗？',
        answer: '不能。先乘 59 路无轨电车到 Nádraží Veleslavín 换地铁。',
      },
      {
        question: '晚班机到达后要查什么？',
        answer: '在 PID 输入取完行李后的实际时间，并查好离园末班车。',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID 机场与火车站交通', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID——出行信息', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'from-main-station': {
    h1: '从布拉格中央火车站到莱特纳公园',
    metaTitle: '布拉格中央火车站到莱特纳公园｜地铁与电车接驳',
    metaDescription: '从布拉格中央火车站出发，比较 PID 实时班次与经 Muzeum 换乘地铁的走法。按入园方向选择电车站，带行李时留出步行时间。',
    intro: '从布拉格中央车站出发，在 PID 比较下一班车与经 Muzeum 的地铁路线。目的地填所选入口旁的车站。',
    sections: [
      {
        heading: '地铁接电车',
        body: '乘地铁 C 线到 Muzeum，转 A 线到 Hradčanská，换往 Sparta 方向的电车，查看站牌确认下车站。',
        list: [
          '换乘站：Muzeum 和 Hradčanská',
          '去博物馆：从 Letenské náměstí 沿 Ovenecká 步行',
          '适合：乘城际列车抵达、只带轻便日用包',
        ],
      },
      {
        heading: '带行李怎么走',
        body: 'Korunovační 内政部楼后有平缓柏油路。从 Letenské náměstí 经博物馆入园，需要走一段铺石陡坡。',
      },
      {
        heading: '步行',
        body: '步行约 3 公里、35–45 分钟：向西北穿过中心、过河、再上爬。有时间且无行李时是愉快路线，并经过多数中心景点。',
      },
      {
        heading: '带行李',
        body: '大件行李可先查车站寄存条件。拉箱子请避开 Čechův most 河边长阶。',
      },
    ],
    faq: [
      {
        question: 'Hlavní nádraží 怎么去莱特纳公园？',
        answer: '乘 C 线到 Muzeum，转 A 线到 Hradčanská。换电车到 Korunovační 走中部步道，或到 Letenské náměstí 去博物馆。',
      },
      {
        question: '中央火车站有电车到莱特纳公园吗？',
        answer: '在 PID 输入 Hlavní nádraží 和目的站。核对该班是否直达，以及从哪个出口去上车点。',
      },
      {
        question: '中央火车站步行到莱特纳公园多远？',
        answer: '约 3 公里，35–45 分钟，含上高原的爬坡。',
      },
      {
        question: '在哪换地铁线？',
        answer: '在 Muzeum 从 C 转 A，坐到 Hradčanská 再换电车。',
      },
      {
        question: '拖箱子在哪站下车更方便？',
        answer: '可选 Korunovační 旁平缓的柏油路，上车前确认站台通道。',
      },
      {
        question: '换火车的空档够散步吗？',
        answer: '在 PID 查往返，另留找站台的时间。时间紧只选一个观景处。',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map'],
    sources: [
      { label: 'PID 机场与火车站交通', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'lesser-town-walk': {
    h1: '从小城区步行上莱特纳公园',
    metaTitle: '布拉格小城区到莱特纳公园｜上坡步行与电车路线',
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
        body: '从 Malostranská 乘地铁 A 线到 Hradčanská，查往 Korunovační 的电车。内政部楼后的柏油路可避开河边爬坡。',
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
        answer: '可以。查到 Korunovační 的班次，从中部进入。改走 Letenské náměstí 则在博物馆附近有坡。',
      },
      {
        question: '从小城区过来要过河吗？',
        answer: '不用，两地都在左岸。',
      },
      {
        question: '从西侧起步选哪站？',
        answer: '查 Chotkovy sady，从 Badeniho 入园。',
      },
      {
        question: '亭子附近是平路吗？',
        answer: '不是。较缓的一侧临近观景点仍有坡。',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'Přes bariéry 公园通行调查', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID——换乘查询', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'half-day-itinerary': {
    h1: '莱特纳公园半日游：博物馆、啤酒花园与日落',
    metaTitle: '莱特纳公园半日游｜从博物馆走到日落观景处',
    metaDescription: '从 Kostelní 街的博物馆出发，经啤酒花园、节拍器走到西侧观景处。按当天日落时间倒推参观博物馆和休息的时间。',
    intro: '按当天日落时间倒推。先给观景步道与拍照留出 60–90 分钟，再根据开放时段选博物馆或旋转木马。',
    sections: [
      {
        heading: '行程',
        list: [
          '乘电车到 Letenské náměstí，沿 Ovenecká 走到博物馆。',
          '选一家博物馆，或先确认旋转木马是否运营。',
          '从 Kostelní 上坡到 Letenský zámeček 旁的啤酒花园。',
          '沿步道向西，到节拍器旁看 Čechův most。',
          '若能应付坡度，继续到哈纳夫斯基亭看桥群。',
          '趁天亮选好傍晚观景处。',
          '查 Chotkovy sady 回程电车，或原路返回。',
        ],
      },
      {
        heading: '变体',
        body: '下雨可多留时间在室内。推车从 Korunovační 进园，走中部步道。拍照则先决定最后停在节拍器还是亭子旁。',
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
      {
        question: '冬季下午时间短，怎么取舍？',
        answer: '选一处室内景点和一处观景点，天黑前先到户外认路。',
      },
      {
        question: '带孩子在哪折返？',
        answer: '到节拍器后向东返回城堡旁的游乐场。',
      },
      {
        question: '拍完桥群从哪里离开？',
        answer: '从亭子经 Badeniho 到 Chotkovy sady，在 PID 查电车。',
      },
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    sources: [
      { label: '布拉格日落时间与方向', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  history: {
    "h1": "莱特纳公园历史：从葡萄园到城市阳台",
    "metaTitle": "莱特纳公园历史｜从葡萄园到节拍器",
    "metaDescription": "从 1891 年纪念展、斯大林纪念碑到 1989 年平原集会和 1991 年节拍器落成，沿现存地标了解莱特纳的变迁。",
    "intro": "沿莱特纳散步，可以串起十九世纪的公园、纪念碑旧址和 1989 年示威者聚集的平原。",
    "sections": [
      {
        "heading": "葡萄园与城墙",
        "body": "成为公园之前，莱特纳高原是城墙外的葡萄园与开阔地。位置——高出伏尔塔瓦河约四十米的崖顶，隔河望老城——才是它的价值所在，并最终使其公共化。"
      },
      {
        "heading": "19 世纪公园与 1891 年博览会",
        "body": "莱特纳在 19 世纪被辟为公共绿地，按散步功能布局：沿山脊的林荫道、草坪，以及顺崖壁而上的铺装台地。1891 年布拉格领地百年博览会带来了铸铁的哈纳夫斯基亭阁——由 Komárov 铁厂建造，是布拉格历史上第一座铸铁与混凝土建筑。至今仍在 Letenské sady 运转的木制旋转木马也属同一时代。"
      },
      {
        "heading": "斯大林纪念碑及其拆除",
        "body": "高原上建造过的最宏大构筑物是斯大林纪念碑：一座 15.5 米花岗岩雕像，由 Otakar Švec 创作，1955 年 5 月 1 日揭幕，历时五年余，是当时世界最大的斯大林形象。它于 1962 年底被拆除，只留下巨大的混凝土基座。"
      },
      {
        "heading": "节拍器与现代公园",
        "body": "1989 年 11 月 25 日和 26 日，人们在莱特纳平原集会。1991 年 5 月，Vratislav Karel Novák 设计的节拍器在临河的原纪念碑基座上开始摆动。"
      },
      {
        "heading": "出处与延伸",
        "body": "布拉格市旅游局介绍了公园的发展沿革。捷克广播电台国际台则回顾了人群从市中心转往平原集会的那个周末。"
      }
    ],
    "faq": [
      {
        "question": "莱特纳公园是什么时候建的？",
        "answer": "高原在 19 世纪被辟为公共绿地，此前为城墙外的葡萄园。"
      },
      {
        "question": "节拍器位置上原来是什么？",
        "answer": "斯大林纪念碑——一座 15.5 米花岗岩雕像，1955 年 5 月 1 日揭幕、1962 年底拆除，仅存混凝土基座。"
      },
      {
        "question": "1989 年莱特纳发生了什么？",
        "answer": "高原承办了导致天鹅绒革命的 1989 年示威中的大型集会，详见专题页。"
      },
      {
        "question": "哪座建筑来自 1891 年的展览？",
        "answer": "哈纳夫斯基亭最初为纪念展而建，后来移到公园西侧。"
      },
      {
        "question": "旋转木马一直在这里吗？",
        "answer": "它于 1894 年从维诺赫拉迪迁来，就在莱特纳城堡附近。"
      },
      {
        "question": "怎样一次走完这些地标？",
        "answer": "从旋转木马沿山脊向西，经过节拍器再到哈纳夫斯基亭。想去平原则往远离河岸的方向走。"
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
        "label": "布拉格城市旅游——Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "布拉格城市旅游——Hanavský Pavilion",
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
    "checked": "2026 年 12 月"
  },

  'stalin-monument': {
    "h1": "莱特纳的斯大林纪念碑旧址",
    "metaTitle": "布拉格斯大林纪念碑旧址｜拆除经过与现存基座",
    "metaDescription": "斯大林纪念碑于 1955 年落成、1962 年拆除。了解拆除经过，寻找节拍器下方的基座，也可从捷克桥远眺旧址。",
    "intro": "莱特纳上建造过最大的东西不是公园。有七年，这座高原扛着世界最大的斯大林形象——而这个旧址今天依然可读，只要你知道该看什么。",
    "sections": [
      {
        "heading": "建造了什么",
        "body": "斯大林纪念碑是雕塑家 Otakar Švec 创作的 15.5 米花岗岩雕像，1955 年 5 月 1 日揭幕，历时五年余。它是当时世界最大的斯大林形象，立于巨大的混凝土基座上——这个基座今天仍在莱特纳公园。"
      },
      {
        "heading": "拆除",
        "body": "1962 年去斯大林化期间，工人用爆破方式拆除了群雕，河岸上方宽阔的基座保留至今。"
      },
      {
        "heading": "今天还剩什么",
        "list": [
          "巨大的混凝土基座，如今是节拍器的平台",
          "场地尺度：仅基座就解释了为何选这座高原",
          "下方的滑板区，把基座坡道当实用场地使用"
        ]
      },
      {
        "heading": "节拍器作为替代",
        "body": "Vratislav Karel Novák 设计的节拍器于 1991 年 5 月 15 日首次摆动。从捷克桥能看到河岸上方的阶梯、基座和雕塑全景。"
      }
    ],
    "faq": [
      {
        "question": "布拉格斯大林纪念碑什么时候拆除？",
        "answer": "1962 年底，距 1955 年 5 月 1 日揭幕七年。"
      },
      {
        "question": "莱特纳的斯大林纪念碑有多大？",
        "answer": "花岗岩雕像高 15.5 米，是当时世界最大的斯大林形象。"
      },
      {
        "question": "现在纪念碑旧址上是什么？",
        "answer": "节拍器——1991 年安装于遗存混凝土基座上的动能雕塑。"
      },
      {
        "question": "地图搜什么？",
        "answer": "搜 Pražský metronom。原群雕已拆除，搜 Letenská pláň 会定位到离河更远的平原。"
      },
      {
        "question": "不爬河边台阶能看基座吗？",
        "answer": "可以从捷克桥仰望，也可从公园高处接近。基座顶部有台阶和陡坡，通行受限。"
      },
      {
        "question": "在哪里停下拍照比较安全？",
        "answer": "站在步道边缘，避开滑板行进路线，给楼梯平台留出通道。"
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
        "label": "布拉格城市旅游——Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "Prague City Tourism – Metronom",
        "url": "https://prague.eu/en/objevujte/metronome/"
      }
    ],
    "checked": "2026 年 12 月"
  },

  'velvet-revolution': {
    "h1": "1989 年天鹅绒革命与莱特纳平原",
    "metaTitle": "天鹅绒革命中的莱特纳平原｜1989 年 11 月集会",
    "metaDescription": "1989 年 11 月 25 日和 26 日的集会发生在体育场对面的平原。了解如何从 Sparta 站前往现场，以及它与后来安装节拍器的地点有何不同。",
    "intro": "1989 年 11 月 25 日和 26 日，示威人群聚集在莱特纳平原。走到体育场对面的开阔地，更容易体会当时的集会规模。",
    "sections": [
      {
        "heading": "为什么用这片平原",
        "body": "莱特纳平原是城边一大片平坦开阔地，且有多个交通approach——正是大规模集会所需。1989 年 11 月示威期间，它成为挤满布拉格中心的人群的集会地之一。"
      },
      {
        "heading": "有据可查的部分",
        "body": "瓦茨拉夫广场难以容纳不断增加的人群，周末集会转到莱特纳。随后在 11 月 27 日星期一举行了全国总罢工。"
      },
      {
        "heading": "今天如何读这个旧址",
        "body": "平原和节拍器是两处地点。往河边走可见 1962 年拆除的斯大林纪念碑留下的基座。节拍器于 1991 年才安装。"
      },
      {
        "heading": "延伸阅读",
        "body": "捷克广播电台国际台记录了集会从瓦茨拉夫广场转至莱特纳的经过。走向河岸前，可以对照当年的照片看看今天的平原。"
      }
    ],
    "faq": [
      {
        "question": "1989 年莱特纳发生了什么？",
        "answer": "莱特纳平原是 1989 年 11 月示威的集会地之一，那场示威导致天鹅绒革命与共产主义统治终结。"
      },
      {
        "question": "1989 年集会时已经有节拍器了吗？",
        "answer": "没有。节拍器于 1991 年安装，集会地点在开阔的平原上。"
      },
      {
        "question": "查历史照片应搜哪两天？",
        "answer": "搜 1989 年 11 月 25 日和 26 日的莱特纳集会。27 日的总罢工是另一场活动。"
      },
      {
        "question": "坐电车到哪站看平原？",
        "answer": "在 Sparta 下车，沿人行横道过 Milady Horákové 街往平原走。"
      },
      {
        "question": "可以避开河边的台阶吗？",
        "answer": "可从体育场一侧进入，平原就在高处，无需从捷克桥爬楼梯。"
      },
      {
        "question": "节庆时能穿过平原吗？",
        "answer": "部分区域可能围起，请走外围开放步道，并查看主办方出入口示意图。"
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
    "checked": "2026 年 12 月"
  },

  events: {
    h1: '莱特纳平原活动查询与交通安排',
    metaTitle: '莱特纳平原活动｜节目查询、封路与电车接驳',
    metaDescription: '到主办方页面确认莱特纳平原活动日期和入口，按场地选电车站，提前查临时封路和散场返程安排。',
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
        body: '体育场对面的空地和哈纳夫斯基亭旁的节庆场地走法不同。选电车站前先看票面入口。',
      },
      {
        heading: '活动日对公园的影响',
        body: '部分平原封闭、电车双向拥挤、噪声传遍全山——包括几百米外的观景点。公园本身通常开放，但若你为安静台地而来，出行前请查活动情况。',
      },
      {
        heading: '票务与规划',
        body: '演出前按主办方入口图规划返程。在 PID 查散场时附近站点有无调整。',
      },
    ],
    faq: [
      {
        question: '怎么查莱特纳平原有什么活动？',
        answer: '查布拉格城市旅游 prague.eu 活动列表、Google 地图中 Letenská pláň 地点页，或具体主办方网站。',
      },
      {
        question: '莱特纳节庆区在哪里？',
        answer: '先看场地名称。Letenská pláň 可查 Sparta 站。Letní Letná 请看主办方最新的哈纳夫斯基亭附近入口图。',
      },
      {
        question: '活动期间还能逛莱特纳公园吗？',
        answer: '通常可以——公园本身开放——但部分平原封闭、电车拥挤、噪声传遍全山。',
      },
      {
        question: '去平原活动在哪里集合？',
        answer: '约在 Sparta，说明体育场侧或公园侧。',
      },
      {
        question: '电车照常行驶吗？',
        answer: '出发前在 PID 查活动当天的改线。',
      },
      {
        question: '怎样避开散场人流？',
        answer: '先确认指定出口，再选围挡外的回程站。',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution', 'map'],
    sources: [
      { label: 'Letní Letná——实用信息（场地与站点）', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: '布拉格城市旅游', url: 'https://prague.eu/en' },
      { label: 'PID——出行信息', url: 'https://pid.cz/en/' },
    ],
    checked: '2026 年 12 月',
  },

  'letni-letna': {
    h1: 'Letní Letná：莱特纳的夏日马戏与戏剧节',
    metaTitle: 'Letní Letná 马戏与戏剧节｜节目、购票与场地',
    metaDescription: '在哈纳夫斯基亭附近找 Letní Letná 节庆场地。查阅当届演出节目、门票与入口，安排看完演出后的返程电车。',
    intro: 'Letní Letná（夏日莱特纳）是每年 8 月在 Letenské sady 举办的国际当代马戏与戏剧节，场地位于克拉马尔别墅与哈纳夫斯基亭阁之间。二十多年来，它一直定义着捷克新马戏的风向。',
    sections: [
      {
        heading: '节庆',
        body: 'Letní Letná 呈现国际当代马戏，兼有捷克新马戏、儿童戏剧与周边节目，表演在节庆区的帐篷与露天舞台进行。节庆于 8 月举办，为期约两周。',
      },
      {
        heading: '场地与交通',
        body: '场地在克拉马日别墅和哈纳夫斯基亭之间。先看主办方入口图，再用 PID 查到 Chotkovy sady 或 Hradčanská 的班次。',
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
        answer: '按演出日期在 PID 比较 Chotkovy sady 和 Hradčanská，下车后按节庆标志去票面入口。',
      },
      {
        question: '都在 Sparta 下车吗？',
        answer: '不是。场地在亭子附近，请对照节庆地图找入口。',
      },
      {
        question: '演出前能顺便拍桥吗？',
        answer: '排队前要为亭子附近的坡道与临时绕行留时间。',
      },
      {
        question: '夜间散场怎么回去？',
        answer: '在 PID 输入预计结束时间，核对靠近车站的出口。',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here', 'map'],
    sources: [
      { label: 'Letní Letná——官网', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná——实用信息', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: '2026 年 12 月',
  },

  seasons: {
    h1: '莱特纳公园最佳游览时间：按季节说明',
    metaTitle: '莱特纳公园几月去好｜四季天气与设施开放',
    metaDescription: '比较莱特纳公园春秋散步、夏季傍晚和冬季游览的差别，按日照、天气与季节性设施开放情况安排出行。',
    intro: '莱特纳四季皆可，但四季体验不同。公园从不关闭，所以问题不是「能不能来」，而是「会得到什么」：光线、人群，以及哪些设施真的开着。',
    sections: [
      {
        heading: '春季（3–5 月）',
        body: '春分前后日落大致朝西，请按日期查方位。早春出行要分别确认旋转木马和啤酒花园的运营情况。',
      },
      {
        heading: '夏季（6–8 月）',
        body: '夏季日落偏西北。想拍暮色桥群，从哈纳夫斯基亭顺河道取景。八月留意节庆绕行。',
      },
      {
        heading: '秋季（9–10 月）',
        body: '秋季白昼逐渐变短。加排博物馆前先查日落时间，趁天亮走完坡道。',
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
          '想拍到太阳：按日期和机位确认日落方向。',
        ],
      },
    ],
    faq: [
      {
        question: '莱特纳公园最佳月份？',
        answer: '想在温和天气散步，可选五月或九月。想要较长的傍晚，可选六月并查当天日落时间。',
      },
      {
        question: '冬天值得去莱特纳公园吗？',
        answer: '值得，为空旷台地与清透光线。设施多关且天黑早，请安排日间行程。',
      },
      {
        question: '莱特纳啤酒花园什么时候开？',
        answer: '按日期向 Letenský zámeček 核对户外售卖时间，花园和室内餐厅时段可能不同。',
      },
      {
        question: '秋天太阳一定落在城堡背后吗？',
        answer: '取决于日期和机位，先查日落方位。',
      },
      {
        question: '雨后走哪里？',
        answer: '可选中部柏油路，留意博物馆附近湿滑的铺石路。',
      },
      {
        question: '八月活动期间怎么安排？',
        answer: '去亭子前先查节庆入口和电车改线。',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček 啤酒花园', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: '布拉格日落时间与方向', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  'prague-parks-comparison': {
    h1: '莱特纳、Stromovka 还是佩特任？布拉格公园怎么选',
    metaTitle: '布拉格公园怎么选｜莱特纳、斯特罗莫夫卡与佩特任',
    metaDescription: '对比布拉格三座中央公园——莱特纳、Stromovka 与佩特任——的交通、坡度、景观、人群与家庭、摄影适配度。',
    intro: '布拉格有三座被反复问起的中央绿地，而它们不可互换。莱特纳是带全景的山脊，Stromovka 是散步的谷地公园，佩特任是带塔的山。以下是真正决定一次游览的维度对比。',
    sections: [
      {
        heading: '并排看',
        list: [
          '莱特纳：免费河景，Korunovační 入口平缓',
          'Stromovka——平坦谷地公园；长荫下散步、天文馆、无天际线',
          '佩特任——树林山加索道；真爬坡、塔楼收费、有花园',
        ],
      },
      {
        heading: '交通与坡度',
        body: '在莱特纳想平缓入园可选 Korunovační。从 Letenské náměstí 过来在博物馆旁有上坡。Stromovka 有较长的谷地步道，Petřín 则在山坡上。',
      },
      {
        heading: '景观',
        body: '莱特纳从免费公共台地给出经典桥群与老城大全景。佩特任给更高、更多树的视野加收费塔台。Stromovka 给树与河，而非天际线。',
      },
      {
        heading: '按游客选',
        list: [
          '首访要明信片视野：莱特纳',
          '推婴儿车：从 Korunovační 走莱特纳中部步道，或走 Stromovka 谷地步道',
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
      {
        question: '推车逛莱特纳从哪里开始？',
        answer: '选 Korunovační 内政部楼后的平缓入口。',
      },
      {
        question: '在哪个公园能看到层叠桥群？',
        answer: '莱特纳的哈纳夫斯基亭旁公共步道。',
      },
      {
        question: '哪个公园适合步行串联布拉格城堡？',
        answer: '从莱特纳西侧过人行桥到 Chotkovy sady，再核对城堡入口。',
      },
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    sources: [
      { label: '布拉格市旅游局：Chotkovy sady', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },

  'where-to-stay': {
    h1: '莱特纳公园周边住宿区域怎么选',
    metaTitle: '莱特纳公园周边住宿｜街区、坡度与交通对比',
    metaDescription: '比较莱特纳、霍莱绍维采、小城区和老城的电车接驳、上坡路段与夜间噪声，了解何时适合住在地铁 A 线附近。',
    intro: '本指南不推荐具体酒店——我们是独立站点，无法核实当前经营者。这里给出适合「以莱特纳为主」行程的四个区域及其真实取舍。',
    sections: [
      {
        heading: 'Letná 与 Holešovice（布拉格七区）',
        body: '住宅街距公园几分钟，有咖啡馆与 Letenské náměstí 电车。若莱特纳是主要目的最适合：可走上看日落再走下来。代价是中心其余景点需 20–30 分钟步行或短电车。',
        list: [
          '到公园步行：5–15 分钟',
          '想走平缓入口，可选 Korunovační。',
          '适合：回访客、摄影师、长住',
        ],
      },
      {
        heading: '小城区（Malá Strana）',
        body: '在高原下方、城堡approach旁——安静、有氛围，且近城堡与上莱特纳的步行路。到公园需 15–20 分钟上坡，第一次浪漫，天天走就烦。',
      },
      {
        heading: '老城（Staré Město）',
        body: '从老城可经 Čechův most 爬楼梯，想避开长阶可查到高地入口的电车。',
      },
      {
        heading: 'A 线沿线',
        body: '住在地铁 A 线沿线，可在 Hradčanská 换往 Sparta 的电车。走平缓入口选 Korunovační，去博物馆选 Letenské náměstí。',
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
      {
        question: '清晨拍照查哪一站？',
        answer: '拍桥群查 Chotkovy sady 与 Badeniho 入口。',
      },
      {
        question: '拖箱子怎么避开河边楼梯？',
        answer: '可查高地 Korunovační 附近住宿，另行确认建筑入口。',
      },
      {
        question: '订体育场附近住宿前查什么？',
        answer: '查活动日期、晚间电车和房间朝向。',
      },
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    sources: [
      { label: '布拉格市旅游局公园路线', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: '2026 年 12 月',
  },
};
