import type { TopicContentMap } from './topics-types';

// English topic guides. Facts are aligned with the sources listed in each entry
// (Prague City Tourism / prague.eu, NTM, NZM, Letenský zámeček, Letní Letná).
export const topicsEn: TopicContentMap = {
  viewpoints: {
    h1: 'Letná Park viewpoints: four places to stand',
    metaTitle: 'Letná Park Viewpoints: 4 Places to Stand & What You See',
    metaDescription: 'Compare the four viewpoints on Letná Park — beer garden terrace, Metronome platform, Hanavský Pavilion terrace and the edge of Letenská pláň — with what you see and how to reach each.',
    intro: 'Letná is a ridge, not a single terrace, and the panorama changes as you move along it. Four spots give noticeably different photographs and different crowds. All of them are free, outdoors and reachable on foot from each other within about fifteen minutes.\n\nThe order below runs from the quietest, eastern end of Letenské sady towards the Metronome at the south-western corner — the reverse of the usual sunset walk, which is deliberate: it gets the busy terrace out of the way first.',
    sections: [
      {
        heading: '1. Beer garden terrace (around Letná Château)',
        body: 'The large beer garden wraps around the Neo-Renaissance Letná Château (Letenské sady 341) at the eastern end of the park. Its terrace sits a little back from the cliff edge, so you look across the Vltava to the Old Town bridge group with Petřín Hill behind it. Roughly five minutes on flat ground from the Letenské náměstí tram stop.',
        list: [
          'Best for: seated panoramas, groups, an evening drink',
          'Crowds: high on warm weekend afternoons',
          'Surface: mosaic paving, asphalt and compacted grit',
        ],
      },
      {
        heading: '2. Hanavský Pavilion terrace',
        body: 'The cast-iron pavilion of 1891 stands on an outcrop at the south-western corner of the park. The small terrace in front of it is described by Prague City Tourism as one of the most beautiful viewing points from the Letná side, looking over the Old Town and part of Malá Strana. Trees frame the shot, which makes it the best of the four for compressed telephoto work. Reached from the Metronome by a paved walkway with roughly twice the gradient of the museum approach, or by steps to the pavilion itself.',
        list: [
          'Best for: framed, compressed views of the Old Town',
          'Crowds: low — most visitors stop at the wall',
          'Watch out: steps lead up to the pavilion itself',
        ],
      },
      {
        heading: '3. Metronome platform',
        body: 'The Metronome stands on the plinth of the demolished Stalin Monument at the western end of the ridge. You look south-west along the river bend, with the Prague Castle silhouette at the far side. Steps or very steep ramps lead up to the platform from every direction, so it is the one viewpoint that is genuinely hard to reach with a pushchair. In blue hour the moving arm is lit, which adds motion to long exposures.',
        list: [
          'Best for: wide river bend, castle silhouette, blue hour',
          'Crowds: moderate, plus skateboarders below',
          'Watch out: steps or steep ramps on all approaches',
        ],
      },
      {
        heading: '4. Edge of Letenská pláň',
        body: 'The flat open ground of Letenská pláň stretches west of the park proper. Its southern edge gives the widest, emptiest horizon on the plateau, over the stadium roof towards the castle district. On concert or market days the view is still there but the walking is not: assume crowds and closures instead.',
        list: [
          'Best for: empty skyline compositions, sunset with space',
          'Crowds: low on weekday evenings, very high at events',
          'Walk: about ten minutes up from Hradčanská metro',
        ],
      },
      {
        heading: 'How to choose',
        body: 'For the classic postcard frame, take the wall next to the beer garden first. For space and sky, walk west to Letenská pláň. For something quieter, continue to the pavilion terrace. For sunset, decide by season: in spring and autumn the sun sets towards Prague Castle and the whole ridge works; in high summer it goes down behind you, to the north-west, so face the city lights instead of the sun.',
      },
    ],
    faq: [
      {
        question: 'Which Letná Park viewpoint is the best?',
        answer: 'The paved terrace above the retaining wall next to the beer garden is the classic panorama of the bridges. The Hanavský Pavilion terrace is quieter and framed by trees, and the edge of Letenská pláň has the widest open horizon.',
      },
      {
        question: 'Can you see Prague Castle from Letná Park?',
        answer: 'Yes. The castle silhouette sits at the southern edge of the view, best seen from the Metronome platform and from the edge of Letenská pláň rather than from the main wall.',
      },
      {
        question: 'Are the viewpoints free?',
        answer: 'All four are outdoors and free at any hour. You only pay if you sit down at the beer garden or a kiosk and order something.',
      },
      {
        question: 'How long does it take to walk between the viewpoints?',
        answer: 'About fifteen minutes end to end at a normal pace: five minutes from Letenské náměstí to the beer garden, ten more west to the Metronome, and a few minutes on to the pavilion terrace.',
      },
    ],
    related: ['sunset', 'photography', 'at-night', 'hanavsky-pavilion', 'beer-garden', 'letenska-plan'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers (route and viewpoints)', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Google Maps — Letná Park', url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA' },
    ],
    checked: 'October 2026',
  },

  sunset: {
    h1: 'Sunset at Letná Park: when to come and where to stand',
    metaTitle: 'Letná Park Sunset: Best Spots, Season & Timing Guide',
    metaDescription: 'When and where to watch sunset at Letná Park: how the sun moves through the year, which terrace to choose, what to bring and how to get back down after dark.',
    intro: 'Letná is one of the few free viewpoints in central Prague that stays open after dark, which makes it the default sunset spot for the city. The catch is that the view faces south-east, so the sun itself is only in front of you for part of the year.\n\nEverything below is about matching the season to the right part of the ridge.',
    sections: [
      {
        heading: 'Which way the sun goes',
        body: 'In spring and autumn the sun sets roughly south-west, close to the Prague Castle silhouette, so you get the sun dropping behind the castle while the city in front of you turns golden. In high summer it sets in the north-west — behind the viewpoint — so there is no sun in the frame at all, but the city lights come on much later and the terrace stays warm into the evening. In winter the sun sets early and to the south, and the terrace empties quickly once it is gone.',
        list: [
          'Spring/autumn: sun sets towards the castle — best overall',
          'Summer: sun behind you; come for the long light and late city lights',
          'Winter: early sunset, cold wind on the ridge, very few people',
        ],
      },
      {
        heading: 'Timing your arrival',
        body: 'The wall next to the beer garden fills up roughly 30–45 minutes before sunset on clear weekends. If you want space, arrive an hour before, or take the western edge of Letenská pláň instead, where the horizon is long enough that late arrivals still find room. In winter, arrive earlier than you think: the light on the bridges is gone within twenty minutes of the sun touching the horizon.',
      },
      {
        heading: 'Where to stand by season',
        list: [
          'Spring and autumn: main wall or the pavilion terrace for sun plus city',
          'Summer: edge of Letenská pláň, facing the city lights after the sun drops',
          'Winter: Metronome platform for the earliest colours on the castle side',
          'Cloudy evenings: skip the wall and go straight for the bridge lights',
        ],
      },
      {
        heading: 'Getting back after dark',
        body: 'The park paths are open all night, but lighting along the allées is moderate rather than bright. Walk back to Letenské náměstí on the main promenade rather than side paths, and take a torch if you leave late in winter. Trams from Letenské náměstí run into the night; check current times on the PID journey planner before you set off, especially at weekends.',
      },
    ],
    faq: [
      {
        question: 'What time is sunset at Letná Park?',
        answer: 'It shifts by about four hours across the year in Prague, from around 16:20 in late December to around 20:20 in late June. Check the time for your date and arrive 45–60 minutes earlier.',
      },
      {
        question: 'Can you watch the sunset at Letná Park in summer?',
        answer: 'Yes, but the sun sets behind the viewpoint in summer. Come for the long evening light and the city turning on rather than for the sun itself.',
      },
      {
        question: 'Is Letná Park safe at night?',
        answer: 'The main promenades and the terrace are used after dark and are generally considered fine. Stick to lit paths, avoid the unpaved shortcuts, and use normal big-city caution with phones and cameras on the wall.',
      },
      {
        question: 'Do I need a ticket for sunset at Letná?',
        answer: 'No. The park, the paths and all viewpoints are free at any hour.',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here'],
    checked: 'October 2026',
  },

  map: {
    h1: 'Letná Park map: entrances, landmarks and steps',
    metaTitle: 'Letná Park Map: Entrances, Landmarks, Steps & Toilets',
    metaDescription: 'A plain-language map of Letná Park: the entrances from Letenské náměstí, Hradčanská and Chotkovy Sady, where the landmarks sit, which approaches have steps and where the toilets are.',
    intro: 'Letná is small enough to cover on foot, but the difference between a flat ten-minute walk and a sweaty climb is entirely about which entrance you pick. This page describes the plateau in words so you can plan before you arrive; use the embedded Google map below for live navigation.',
    sections: [
      {
        heading: 'The three entrances that matter',
        list: [
          'Letenské náměstí (trams 1, 8, 12, 25, 26) — flat, step-free to the terrace, the best arrival with a pushchair or wheelchair',
          'Hradčanská (metro A) — about ten minutes uphill through the park; good if you are already on line A',
          'Chotkovy Sady (trams 2, 12, 18, 20, 97) — the northern edge of Letenská pláň, closest to the festival area and the Kramář Villa side',
        ],
      },
      {
        heading: 'What is where',
        body: 'Letenské sady — the terraced park most visitors mean by "Letná Park" — runs roughly east to west along the cliff. At the eastern end sit Letná Château with its beer garden and playground. The Hanavský Pavilion stands on an outcrop at the south-western corner of the park, and the Metronome on the old Stalin plinth a few minutes further west. Letenská pláň, the large flat open ground, lies to the west and north-west.',
        list: [
          'East: Letná Château, beer garden, playground, Letenské náměstí',
          'Middle: promenades, lawns, the main viewpoint wall',
          'South-west: Hanavský Pavilion terrace, then the Metronome',
          'West/north-west: Letenská pláň, skate area, festival ground',
          'South of the park: National Technical Museum and National Museum of Agriculture on Kostelní street',
        ],
      },
      {
        heading: 'Steps and gradients',
        body: 'Only two gradients really matter on the designated walking route: the roughly twenty-metre, six-per-cent rise from Kostelní street (opposite the National Technical Museum) up into Letenské sady, and the path below the Metronome, where steps or a very steep ramp lead up from every side. The pavilion terrace itself is reached by steps from the Metronome direction, while the longer walkway from the museum side climbs at about six per cent.',
      },
      {
        heading: 'Toilets and water',
        body: 'The public toilet at the Na Baště refreshment house, near the bastion of St Thomas, is partially accessible. Expect seasonal and limited facilities elsewhere on the plateau — take water with you in summer, as drinking fountains are not something to count on.',
      },
    ],
    faq: [
      {
        question: 'Where is the best entrance to Letná Park?',
        answer: 'Letenské náměstí. Trams 1, 8, 12, 25 and 26 stop there and the walk to the viewpoint is flat and about four minutes.',
      },
      {
        question: 'Which metro station is closest to Letná Park?',
        answer: 'Hradčanská on line A, about ten minutes uphill. Malostranská on the same line works if you prefer a shorter but steeper climb.',
      },
      {
        question: 'Is Letná Park step-free?',
        answer: 'From Letenské náměstí the route to the terrace is step-free and mostly level. The Metronome platform and the pavilion itself involve steps or steep ramps.',
      },
    ],
    related: ['getting-here', 'accessibility', 'parking', 'walking-route', 'facilities'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'PID — Prague public transport journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'getting-here': {
    h1: 'How to get to Letná Park: tram, metro, bus, bike or on foot',
    metaTitle: 'How to Get to Letná Park: Tram, Metro, Bus & Walking',
    metaDescription: 'Every practical way to reach Letná Park in Prague 7: trams to Letenské náměstí, metro A to Hradčanská, buses, cycling, and which airport or station connection to use.',
    intro: 'The single most useful fact about reaching Letná is this: arrive by tram at Letenské náměstí and you avoid every hill on the plateau. Everything else — metro, bus, bike, walking — is a trade-off between connections and climbing.',
    sections: [
      {
        heading: 'By tram (recommended)',
        body: 'Trams 1, 8, 12, 25 and 26 stop at Letenské náměstí, on the eastern edge of the park. From the stop it is about four minutes on flat ground to the viewpoint terrace. Buy and validate a Prague public transport ticket before boarding — travelling without a valid ticket is fined.',
      },
      {
        heading: 'By metro',
        body: 'Line A to Hradčanská is the standard metro approach: about ten minutes uphill through Letenské sady to the viewpoint. Malostranská, on the same line, is closer to the river but means a shorter and steeper climb. Neither metro station is step-free to the plateau on the direct path.',
      },
      {
        heading: 'By bus and by bike',
        body: 'Bus 131 to Sparta serves the stadium side of the plateau from Holešovice. Cycling works well along the river, and shared bikes are common, but the climb from the riverbank up to Letná is steep in places — plan to walk the bike on the worst gradients.',
      },
      {
        heading: 'On foot',
        body: 'From the Old Town, allow 20–30 minutes across the river and up. From Malá Strana it is a 15–20 minute climb. From Holešovice station, walk west along the embankment and up through the museum quarter on Kostelní street — a six-per-cent rise for roughly twenty metres, then flat.',
      },
      {
        heading: 'Plan the trip in real time',
        body: 'Prague runs an official journey planner and live disruption feed through PID. Use it on the day of travel: tram routes and stops around Letná are occasionally changed for construction and events, and a five-minute check saves a wrong turn at Hradčanská.',
      },
    ],
    faq: [
      {
        question: 'Which tram goes to Letná Park?',
        answer: 'Trams 1, 8, 12, 25 and 26 stop at Letenské náměstí, the flattest approach to the park.',
      },
      {
        question: 'Can I reach Letná Park directly by metro?',
        answer: 'No metro station is at the park. Take line A to Hradčanská or Malostranská and walk up, or take a tram to Letenské náměstí instead.',
      },
      {
        question: 'Do I need a public transport ticket for Letná Park?',
        answer: 'The park is free, but Prague trams, metro and buses need a validated ticket. Buy one before boarding — inspectors are frequent on tourist routes.',
      },
    ],
    related: ['from-old-town', 'from-prague-airport', 'from-main-station', 'lesser-town-walk', 'parking', 'map'],
    sources: [
      { label: 'PID — travel information and journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Prague City Tourism — Letná', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  parking: {
    h1: 'Parking near Letná Park: zones, car parks and park-and-ride',
    metaTitle: 'Parking near Letná Park: Zones, Car Parks & Park+Ride',
    metaDescription: 'Where to park near Letná Park in Prague: resident blue zones, the paid car parks that fill first, park-and-ride options, event-day closures and how to check current tariffs officially.',
    intro: 'Parking is the most common practical question about Letná, and the honest answer is short: do not rely on street parking here. Most streets across Letná and Holešovice are resident-priority blue zones with weekday enforcement, and visitor bays are few.\n\nUse this page to pick a strategy before you drive, not to find a free space on arrival.',
    sections: [
      {
        heading: 'Street parking: what the zones mean',
        body: 'Blue zones (modré zóny) across Letná and Holešovice are primarily for residents and are enforced on weekdays. Visitors can use marked bays with a valid parking disc or payment, but capacity is limited and spaces go early. Tariffs, time limits and zone boundaries are set by the city and change during the year — always read the on-site signs rather than any guide, including this one.',
      },
      {
        heading: 'Paid car parks',
        list: [
          'Paid car parks near the stadium and Letenské náměstí are the closest option, but they fill quickly on sunny weekends',
          'On concert, match or festival days, expect them to be full long before the event starts',
          'Assume no parking within walking distance on the biggest event days',
        ],
      },
      {
        heading: 'Park-and-ride: usually faster overall',
        body: 'Leave the car at P+R Nádraží Veleslavín or P+R Nádraží Holešovice and finish by metro line A or tram. Both sites are designed for all-day parking and connect directly to the lines that serve Letná. For most visitors this is the least stressful option, especially with luggage or children.',
      },
      {
        heading: 'How to check tariffs officially',
        body: 'Prague publishes its parking zone map and current tariffs through the city’s transport authority; the on-street signage is always the final word. Check both before you leave, and prefer a P+R site if you are unsure — a blue-zone fine costs far more than a day of park-and-ride.',
      },
      {
        heading: 'Event days',
        body: 'Large events on Letenská pláň bring temporary closures and traffic controls around the plateau. On those days treat parking as unavailable nearby, use park-and-ride, and expect trams to be crowded in both directions.',
      },
    ],
    faq: [
      {
        question: 'Is there free parking at Letná Park?',
        answer: 'Not reliably. Most nearby streets are resident blue zones enforced on weekdays, and the free bays that exist fill early. Park-and-ride is usually the practical answer.',
      },
      {
        question: 'What does parking cost near Letná Park?',
        answer: 'Tariffs for paid car parks and visitor bays are set by the city and change several times a year. Check the current price on the official Prague parking information or on the on-site signage before you park.',
      },
      {
        question: 'Where is the best park-and-ride for Letná Park?',
        answer: 'P+R Nádraží Veleslavín or P+R Nádraží Holešovice. Both connect to metro line A or trams that reach Letenské náměstí and Hradčanská.',
      },
      {
        question: 'Can I park at Letná Park for a concert?',
        answer: 'Plan as if you cannot. Event days bring closures around Letenská pláň, and the nearest car parks fill hours in advance.',
      },
    ],
    related: ['getting-here', 'map', 'events', 'letenska-plan', 'accessibility'],
    sources: [
      { label: 'PID — travel information', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Google Maps — Letná Park', url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA' },
    ],
    checked: 'October 2026',
  },

  'letenska-plan': {
    h1: 'Letenská pláň: what the flat plain next to Letná Park is used for',
    metaTitle: 'Letenská pláň Explained: Letná Park vs the Open Plain',
    metaDescription: 'What Letenská pláň is and how it differs from Letenské sady: the flat open ground used for sport, markets and open-air concerts, and how the two areas connect on foot.',
    intro: 'Search for "letenská pláň" and you will find the same hill as Letná Park — but not the same place. Letenské sady is the terraced park along the cliff; Letenská pláň is the large, flat open ground immediately west of it.\n\nMost visitors experience the two as one continuous Letná area, which is exactly why the names get mixed up.',
    sections: [
      {
        heading: 'The difference in one line',
        body: 'Letenské sady = the park with the viewpoint wall, the promenades and the pavilion. Letenská pláň = the open plain used for sport, markets, skateboarding and open-air concerts. The park is where you go for the view; the plain is where Prague holds its big outdoor events.',
      },
      {
        heading: 'What happens on the plain',
        list: [
          'Open-air concerts and festivals, mostly in summer',
          'Seasonal markets and funfair-style events',
          'Sport fields and the skate area below the Metronome',
          'Everyday use: dog walking, kites, running, informal football',
        ],
      },
      {
        heading: 'How the two connect',
        body: 'From the viewpoint wall, walk west along the left-hand promenade and the plain opens up on your right. The ground is flat and the surface is asphalt or grass, so the transition is easy in both directions. The nearest tram stop to the northern edge of the plain is Chotkovy Sady (trams 2, 12, 18, 20, 97); Hradčanská metro is about a twelve-minute walk from the festival area.',
      },
      {
        heading: 'What to expect on event days',
        body: 'Sections of the plain close, trams run crowded, and noise carries across the whole hill. If you have come for the quiet viewpoint, check the events situation before travelling — the park itself usually stays open, but the atmosphere does not.',
      },
    ],
    faq: [
      {
        question: 'Is Letenská pláň the same as Letná Park?',
        answer: 'No. Letenská pláň is the flat open ground west of Letenské sady. They sit next to each other on the same hill and are usually visited together, but they are separate areas with different uses.',
      },
      {
        question: 'Why is Letenská pláň famous?',
        answer: 'It is Prague’s main outdoor event ground — open-air concerts, festivals and markets — and it hosted the Stalin Monument before the Metronome was installed on the surviving plinth.',
      },
      {
        question: 'Where exactly is Letenská pláň?',
        answer: 'Immediately west of Letenské sady, on the Letná plateau in Prague 7, between the park and the Strahov side of the hill.',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná — practical information (festival area and stops)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'October 2026',
  },

  'beer-garden': {
    h1: 'Letná Beer Garden: the terrace with the Prague panorama',
    metaTitle: 'Letná Beer Garden: Terrace, Season & What to Expect',
    metaDescription: 'What to expect at the beer garden on Letná: where it sits, the view, seasonal opening, ordering at the kiosk, and honest alternatives if it is closed or full.',
    intro: 'The beer garden on Letná is the reason many people come up here in the evening: a large open-air terrace around Letná Château, at the eastern end of Letenské sady, sharing the same south-east panorama as the viewpoint wall.',
    sections: [
      {
        heading: 'Where it is and what you get',
        body: 'The garden wraps around the Neo-Renaissance Letná Château (Letenské sady 341), which also houses a restaurant on the ground floor. Seating is on long benches under the trees; the view runs across the Vltava to the Old Town bridges. There is no admission charge — you pay for what you order at the counter.',
        list: [
          'About five minutes on flat ground from Letenské náměstí',
          'Ground floor of the château is partially accessible; upper floors by stairs only',
          'Children’s playground next to the terrace',
        ],
      },
      {
        heading: 'Opening and season',
        body: 'Operation is seasonal and weather-dependent — broadly spring into early autumn, with reduced hours or closure in winter. Exact opening times are set by the operator and change during the season, so treat any published list as indicative and check the operator’s own site or the signs on the day.',
      },
      {
        heading: 'Practical tips',
        list: [
          'Seats with the best view go first on warm weekends — arrive before sunset',
          'Card and cash are both common, but keep some cash for kiosks',
          'Tables are shared on busy evenings; it is a beer garden, not a restaurant',
          'Take your rubbish to the bins provided — the lawns are the local living room',
        ],
      },
      {
        heading: 'Alternatives nearby',
        body: 'If the garden is closed or full, the Na Baště refreshment house near the bastion of St Thomas has an outdoor terrace further along the park, and the kiosks along the promenade cover coffee and snacks. The viewpoint wall itself is free for anyone who just wants to sit on the grass with their own drink.',
      },
    ],
    faq: [
      {
        question: 'Where is the Letná Park beer garden?',
        answer: 'Around Letná Château (Letenské sady 341) at the eastern end of Letenské sady, about five minutes from the Letenské náměstí tram stop.',
      },
      {
        question: 'Is the Letná beer garden open in winter?',
        answer: 'Usually not, or with very limited hours. The terrace is seasonal; check with the operator before travelling in the cold months.',
      },
      {
        question: 'Does the Letná beer garden cost anything to enter?',
        answer: 'No. Entry is free and you pay only for what you order at the counter.',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities'],
    sources: [
      { label: 'Letenský zámeček — operator site', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  metronome: {
    h1: 'The Prague Metronome on Letná: history and what it is now',
    metaTitle: 'Prague Metronome (Letná): History, Size & How to Visit',
    metaDescription: 'The Metronome on Letná Park: the 1991 kinetic sculpture standing on the Stalin Monument plinth, its measurements, the skate area below, and how to reach the platform.',
    intro: 'The Metronome is the largest structure ever built on the Letná ridge — and it was built to replace an even larger one. It stands on the concrete plinth of the Stalin Monument, demolished in 1962, and it is now one of Prague’s most recognisable free viewpoints and skate spots.',
    sections: [
      {
        heading: 'What it is',
        body: 'The Metronome is a kinetic sculpture by Vratislav Karel Novák, installed in 1991. Including its pendulum it is about 25 metres high and weighs around seven tonnes; the pendulum swings through a sixty-degree arc and is counterbalanced by a rocker arm with a two-tonne weight. The driving mechanism sits inside the pyramidal base. It is sometimes called the Time Machine.',
      },
      {
        heading: 'Why it stands there',
        body: 'The plinth is what remains of the Stalin Monument — a 15.5-metre granite statue unveiled on 1 May 1955 and demolished in late 1962. Rather than remove the base or rebuild something monumental, the city placed an impermanent, moving object on it. The joke is part of the meaning: a metronome keeps time, which is a quiet comment on a regime that claimed history had finished.',
      },
      {
        heading: 'Visiting the platform',
        list: [
          'Steps or very steep ramps lead up from every side — the platform is not step-free',
          'The area below is a working skate spot, so expect boards, bikes and spectators',
          'The view runs south-west along the river bend to the Prague Castle silhouette',
          'Blue hour is the best light, when the moving arm is lit',
        ],
      },
      {
        heading: 'Skate culture below',
        body: 'The flat space under the Metronome is one of central Europe’s best-known skate areas and has been for decades. It is a shared public space: skaters have priority on the ramps, but walking through is normal. In summer the area below also hosts alternative programmes and small events.',
      },
    ],
    faq: [
      {
        question: 'What is the Metronome in Letná Park?',
        answer: 'A kinetic sculpture by Vratislav Karel Novák from 1991, standing on the plinth of the demolished Stalin Monument. It is about 25 metres tall with its pendulum.',
      },
      {
        question: 'Is the Metronome the Stalin Monument?',
        answer: 'No. It replaced the Stalin Monument, which was unveiled in 1955 and demolished in 1962. Only the concrete plinth survives from the monument.',
      },
      {
        question: 'Can you go up to the Metronome platform?',
        answer: 'Yes, but steps or very steep ramps lead up from all sides, so it is not suitable for wheelchairs or pushchairs. The viewpoint below it is freely accessible.',
      },
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism — Letná (overview)', url: 'https://prague.eu/en' },
    ],
    checked: 'October 2026',
  },

  'hanavsky-pavilion': {
    h1: 'Hanavský Pavilion: the cast-iron lookout on Letná',
    metaTitle: 'Hanavský Pavilion Letná: History, Terrace & Access',
    metaDescription: 'The Hanavský Pavilion on Letná Park: an 1891 cast-iron exhibition hall, the terrace in front of it, how steep the approaches are, and what access to expect.',
    intro: 'The Hanavský Pavilion is the only significant historic building inside Letenské sady — a cast-iron and concrete exhibition hall from 1891, standing on an outcrop at the south-western corner of the park with a small terrace that Prague City Tourism counts among the best views from the Letná side.',
    sections: [
      {
        heading: 'The building',
        body: 'The pavilion was created as an exhibition and promotional pavilion by the Komárov Ironworks for the Prague Jubilee Territorial Exhibition of 1891. It was historically the first Prague structure built of cast iron and concrete, and its ornate Neo-Baroque shapes are deliberately exotic for an industrial product. It stands on an outcrop on the Letná Plain, a little apart from the main promenade.',
      },
      {
        heading: 'The terrace',
        body: 'The small terrace in front of the pavilion looks over the Old Town and part of Malá Strana. Trees frame the view on both sides, which makes it the best spot on the plateau for compressed telephoto shots of the city — and one of the quietest, since most visitors stop at the main wall.',
      },
      {
        heading: 'Getting there and gradients',
        list: [
          'From the Metronome direction: a paved walkway with roughly double the gradient of the museum approach',
          'From the museum side: a paved walkway of about a hundred metres climbing at roughly six per cent',
          'Steps lead up to the pavilion itself; the terrace in front can be reached from the walkway',
        ],
      },
      {
        heading: 'Access and current use',
        body: 'The pavilion is a protected historic structure and its interior is used for cultural and commercial purposes that change over time. Do not assume you can go inside — treat the terrace as the viewpoint and check on site whether anything is open.',
      },
    ],
    faq: [
      {
        question: 'What is the Hanavský Pavilion?',
        answer: 'A cast-iron and concrete exhibition pavilion built for the Prague Jubilee Territorial Exhibition of 1891 by the Komárov Ironworks — historically the first such structure in Prague.',
      },
      {
        question: 'Is the Hanavský Pavilion viewpoint free?',
        answer: 'Yes. The terrace outside is public and free at any hour; only entering the building itself would depend on its current use.',
      },
      {
        question: 'Is the Hanavský Pavilion wheelchair accessible?',
        answer: 'The long walkway from the museum side climbs at about six per cent and is paved, but steps lead up to the pavilion itself. The Metronome-side approach is roughly twice as steep.',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism — Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: 'October 2026',
  },

  'walking-route': {
    h1: 'Letná Park walking route: one loop, 3 km, 60–90 minutes',
    metaTitle: 'Letná Park Walking Route: 3 km Loop with Distances',
    metaDescription: 'A complete walking route around Letná Park: start at Letenské náměstí, the viewpoint wall, Metronome, Hanavský Pavilion and beer garden, with distances, gradients and a short version.',
    intro: 'This is the loop that works for almost everyone: arrive by tram, cross the park to the viewpoint, walk the ridge to the Metronome, come back past the pavilion and finish at the beer garden. It is roughly three kilometres on park paths and takes 60–90 minutes at a walking pace.\n\nThe route is mostly level. The only real climb is if you start from Hradčanská metro instead of the tram.',
    sections: [
      {
        heading: 'The route, step by step',
        list: [
          'Start: Letenské náměstí tram stop — enter through the main alley (0 min)',
          'Cross Letenské sady to the viewpoint terrace above the retaining wall (5 min, flat)',
          'Follow the ridge west and down towards the Metronome platform (10 min)',
          'Return along the lower path past the Hanavský Pavilion and its terrace (5 min)',
          'Stop at the beer garden terrace around Letná Château (10 min)',
          'Cross onto Letenská pláň for the wide open horizon (5 min)',
          'Take the last half hour before sunset back on the viewpoint wall',
          'Finish: walk downhill to Malá Strana, or return to your tram',
        ],
      },
      {
        heading: 'Distances, time and effort',
        body: 'About three kilometres of park paths, almost all paved, with a cumulative climb of under fifty metres if you arrive by tram. Allow 60 minutes if you keep moving, 90 if you stop for a drink, and a half evening if you wait for sunset. The ridge is exposed and windy — bring a layer even in summer.',
      },
      {
        heading: 'Shortened versions',
        list: [
          '30 minutes: tram to Letenské náměstí, straight to the viewpoint wall and back',
          '60 minutes: the loop above without the Letenská pláň extension',
          'Half day: add the National Technical Museum on Kostelní street and the carousel',
        ],
      },
      {
        heading: 'Surfaces and weather',
        body: 'The main promenades are asphalt or mosaic paving; some side paths are unpaved and turn muddy after rain. The whole route stays usable in winter, but the exposed sections are cold and the light goes early — plan to be off the ridge by sunset.',
      },
    ],
    faq: [
      {
        question: 'How long is the Letná Park walking route?',
        answer: 'About three kilometres on park paths, taking 60–90 minutes including stops.',
      },
      {
        question: 'Is the Letná Park walk difficult?',
        answer: 'No. The loop is mostly flat and paved if you arrive by tram at Letenské náměstí. Only the Metronome platform and the pavilion involve steps or steep ramps.',
      },
      {
        question: 'Can I do Letná Park with a pushchair?',
        answer: 'Yes, on the main promenade from Letenské náměstí. The Metronome platform and some side paths are unsuitable — take the lower route back.',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka'],
    checked: 'October 2026',
  },

  'from-old-town': {
    h1: 'From the Old Town to Letná Park on foot',
    metaTitle: 'Old Town to Letná Park: Walking Route & Transport Options',
    metaDescription: 'How to get from Prague’s Old Town to Letná Park: the walking route across the river and up, how long it takes, and the faster tram and metro alternatives.',
    intro: 'Letná sits on the left bank, north of the Old Town, so getting there means crossing the Vltava and climbing about forty metres. On foot that is a genuinely pleasant 20–30 minute walk with river views the whole way — and it is the only approach that shows you why the park is where it is.',
    sections: [
      {
        heading: 'The walking route',
        body: 'Leave the Old Town towards the river and cross on one of the central bridges — Charles Bridge is the obvious choice if you are already near it. On the far side, continue through Malá Strana towards the castle side, then climb north-east up to the plateau. The final climb through the streets below Letná is steady rather than steep, and you emerge near the beer garden at the eastern end of the park.',
        list: [
          'Distance: roughly 2.5 km',
          'Time: 20–30 minutes at a normal pace, more with stops',
          'Climb: about 40 m from the river to the terrace',
          'Surface: city streets and steps — comfortable shoes, not heels',
        ],
      },
      {
        heading: 'Transport alternatives',
        body: 'If you would rather not walk, take metro line A from Staroměstská or Můstek to Hradčanská or Malostranská and walk up, or ride a tram to Letenské náměstí. Check the current routing on the PID journey planner on the day — Old Town tram stops are frequently reshuffled for construction.',
      },
      {
        heading: 'Timing the walk',
        body: 'The best version of this walk is late afternoon: cross the bridge while the light is still good, climb in the shade of the streets, and arrive on the terrace for the last hour before sunset. In winter start earlier, because the light goes while you are still climbing.',
      },
      {
        heading: 'Combining it with the castle',
        body: 'Walking up through Malá Strana puts you on the castle side of the hill, so it is easy to add Prague Castle or the castle gardens on the same afternoon. See the separate guide for the Letná-to-castle connection if you want to walk that direction afterwards.',
      },
    ],
    faq: [
      {
        question: 'How far is it from the Old Town to Letná Park?',
        answer: 'About 2.5 kilometres — a 20–30 minute walk across the river and up the plateau.',
      },
      {
        question: 'What is the fastest way from the Old Town to Letná Park?',
        answer: 'Metro line A from Staroměstská or Můstek to Hradčanská, then a ten-minute walk uphill; or a tram to Letenské náměstí.',
      },
      {
        question: 'Can I walk from Charles Bridge to Letná Park?',
        answer: 'Yes. Cross Charles Bridge, continue through Malá Strana and climb north-east to the plateau — allow about 30 minutes.',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: 'PID — journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
      { label: 'Prague City Tourism — Charles Bridge', url: 'https://prague.eu/en/objevujte/charles-bridge-karluv-most/' },
    ],
    checked: 'October 2026',
  },

  accessibility: {
    h1: 'Letná Park without barriers: the step-free guide',
    metaTitle: 'Letná Park Wheelchair Access: Step-Free Route & Gradients',
    metaDescription: 'A practical accessibility guide to Letná Park based on Prague City Tourism’s barrier-free route: surfaces, the two gradients, transport stops, toilets and what is not step-free.',
    intro: 'Letná is a hill above the Vltava, but the official barrier-free route published by Prague City Tourism shows that the plateau itself is practically flat. The designated route is 2.9 km and rated easy to moderate, with only two gradients that matter.\n\nThis page summarises that route and adds the practical details that matter for wheelchairs, pushchairs and anyone who avoids steps.',
    sections: [
      {
        heading: 'The barrier-free route',
        body: 'The route runs from Letenské náměstí along Ovencká street to the two museums, up into Letenské sady, along the promenade past Letná Château and the beer garden, beneath the Metronome, on to the Hanavský Pavilion area, then back along the Marian fortification walls to Letenské náměstí. Total 2.9 km, easy to moderate.',
        list: [
          'Surfaces on the wide walkways: asphalt or mosaic paving',
          'Only two gradients: the roughly 20 m, 6% rise from Kostelní street into the park, and the path below the Metronome',
          'Letenské náměstí tram stop is partially accessible in both directions',
        ],
      },
      {
        heading: 'The two gradients in detail',
        body: 'The climb from Kostelní street (opposite the National Technical Museum) rises to the park in a roughly twenty-metre section at about six per cent — assistance can be useful on some wheelchairs. The path below the Metronome is the harder one: steps or a very steep ramp lead up to the platform itself from all sides, so plan to view the Metronome from below rather than climbing to it.',
      },
      {
        heading: 'Transport and arrival',
        body: 'Arrive by tram at Letenské náměstí: from there the route to the viewpoint terrace is step-free and mostly level. The metro approaches at Hradčanská and Malostranská both involve a climb that is not step-free on the direct path. On the tram, the historic Viennese-style shelter at Letenské náměstí is partially accessible in both directions.',
      },
      {
        heading: 'Toilets and facilities',
        body: 'The public toilet at Na Baště, near the bastion of St Thomas, is partially accessible: flat stone walkway with significant gaps, a cabin 157 cm wide, and folding and fixed grab rails. The restaurant at Letná Château has a partially accessible ground floor and an accessible garden, but the upper floors are reached only by stairs.',
      },
      {
        heading: 'What is not accessible',
        list: [
          'The Metronome platform — steps or very steep ramps from every side',
          'The Hanavský Pavilion itself — a system of stairs leads up to the building',
          'Some unpaved side paths, which are also muddy after rain',
          'Upper floors of Letná Château — stairs only',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Letná Park wheelchair accessible?',
        answer: 'Largely yes, if you arrive by tram at Letenské náměstí. The official barrier-free route is 2.9 km, mostly flat, with two gradients: near the museums and below the Metronome.',
      },
      {
        question: 'Which part of Letná Park is not step-free?',
        answer: 'The Metronome platform (steps or very steep ramps from all sides), the Hanavský Pavilion building itself, and the upper floors of Letná Château.',
      },
      {
        question: 'Is there an accessible toilet at Letná Park?',
        answer: 'The public toilet at Na Baště near the bastion of St Thomas is partially accessible, with a 157 cm wide cabin and grab rails.',
      },
    ],
    related: ['map', 'getting-here', 'with-kids', 'facilities', 'walking-route'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'PID — travel information', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'opening-hours-fees': {
    h1: 'Letná Park opening hours and fees, separated by facility',
    metaTitle: 'Letná Park Opening Hours & Entrance Fees (2026)',
    metaDescription: 'What is free at Letná Park and what is not: the park and viewpoints are open 24 hours free of charge, while the beer garden, carousel and museums each have their own hours and tickets.',
    intro: 'Letná is not one venue with one opening time, and that is the single most useful thing to understand before you visit. The park itself never closes and never charges; the things on and around it each have their own operator, hours and tariffs.',
    sections: [
      {
        heading: 'The park and the viewpoints',
        body: 'Letenské sady and Letenská pláň are public municipal green space: open 24 hours a day, every day, year-round, free of charge. There is no gate, no closing time and no admission fee for the terrace, the promenades or the open plain.',
      },
      {
        heading: 'Things that do have hours and prices',
        list: [
          'Letná Beer Garden — seasonal terrace, no entry fee, you pay for what you order',
          'Letná Carousel — operates in season (2026: 1 May to 28 September) on Fridays, Saturdays, Sundays and public holidays; one ride 120 CZK, tickets on the spot only',
          'National Technical Museum — ticketed, typically closed Mondays; check ntm.cz for current hours',
          'National Museum of Agriculture — ticketed, check nzm.cz',
          'Restaurace Praha (Expo 58 pavilion) — restaurant and gallery with their own opening times',
        ],
      },
      {
        heading: 'Temporary events',
        body: 'Concerts, festivals and markets on Letenská pláň run to their own schedules and may close sections of the plateau. Event hours are set by the organisers, not the city park, so always check the specific event listing.',
      },
      {
        heading: 'What this means in practice',
        body: 'You can visit Letná at any hour for free, including sunrise and after dark. If you want the beer garden, the carousel or the museums, build the visit around their opening times instead — and confirm on the day, because seasonal operators change hours without much notice.',
      },
    ],
    faq: [
      {
        question: 'What time does Letná Park open and close?',
        answer: 'It does not close. The park and the viewpoint terrace are open 24 hours, year-round, free of charge.',
      },
      {
        question: 'Is Letná Park free?',
        answer: 'Entering the park is free. You pay only for things you consume — the beer garden, the carousel, the museums and events are separate paid facilities.',
      },
      {
        question: 'When is the Letná Carousel open?',
        answer: 'In the 2026 season, from 1 May to 28 September, on Fridays, Saturdays, Sundays and public holidays. One ride costs 120 CZK, bought on the spot.',
      },
      {
        question: 'Is anything at Letná open at night?',
        answer: 'The park itself is, and the terrace is a popular after-dark spot. The beer garden, carousel and museums are daytime facilities.',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events'],
    sources: [
      { label: 'NTM — The Letná Carousel (hours and tickets)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM — opening hours', url: 'https://www.ntm.cz/' },
    ],
    checked: 'October 2026',
  },

  facilities: {
    h1: 'Letná Park facilities: toilets, water, playgrounds and bins',
    metaTitle: 'Letná Park Facilities: Toilets, Water, Playgrounds & Bins',
    metaDescription: 'Where the toilets, playgrounds, refreshment points and bins are around Letná Park, what is seasonal, and what to bring with you.',
    intro: 'Letná is a city park, not a managed attraction, so facilities are limited and partly seasonal. The honest summary: there are toilets and refreshment at a couple of points, a good playground, and not much else — plan to carry water and take your rubbish with you.',
    sections: [
      {
        heading: 'Toilets',
        body: 'The public toilet at the Na Baště refreshment house, near the bastion of St Thomas, is partially accessible (cabin about 157 cm wide, with folding and fixed grab rails). The beer garden and château restaurant have their own customer facilities. Do not count on toilets elsewhere on the plateau, especially in winter.',
      },
      {
        heading: 'Drinking water',
        body: 'There is no reliable network of drinking fountains across the park. Bring water with you in summer, particularly if you are walking the full loop or visiting with children, and refill at the museum café area or back in the city.',
      },
      {
        heading: 'Playgrounds',
        body: 'There is a large, imaginative playground near the crossroads by the bastion of St Thomas, along the straight asphalt roadway — a welcome stop for families walking the barrier-free route. A smaller playground sits next to the beer garden around Letná Château.',
      },
      {
        heading: 'Refreshment and bins',
        list: [
          'Na Baště — refreshment house with an outdoor terrace near the St Thomas bastion',
          'Beer garden and château restaurant at the eastern end of the park',
          'Kiosks along the main promenade, mostly seasonal',
          'Bins are provided at the busy points; at quiet times, carry your rubbish out',
        ],
      },
      {
        heading: 'What to bring',
        body: 'Water, a layer for the wind on the ridge, and a small bag for rubbish. In winter, a torch — lighting along the allées is moderate rather than bright, and the park is genuinely dark in the side paths.',
      },
    ],
    faq: [
      {
        question: 'Are there toilets at Letná Park?',
        answer: 'Yes — the public toilet at Na Baště near the bastion of St Thomas is partially accessible, and the beer garden and château restaurant have customer facilities.',
      },
      {
        question: 'Is there drinking water at Letná Park?',
        answer: 'Not reliably. Bring water with you, especially in summer, and refill at the museum area or back in the city.',
      },
      {
        question: 'Is there a playground at Letná Park?',
        answer: 'Yes. A large playground sits near the bastion of St Thomas, and a smaller one next to the beer garden around Letná Château.',
      },
    ],
    related: ['accessibility', 'with-kids', 'picnic', 'map', 'opening-hours-fees'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  'with-kids': {
    h1: 'Letná Park with kids: playgrounds, pushchairs and pacing',
    metaTitle: 'Letná Park with Kids: Playgrounds, Pushchairs & Tips',
    metaDescription: 'Visiting Letná Park with children: the two playgrounds, the pushchair-friendly route, the carousel, toilets, and how to pace a family afternoon.',
    intro: 'Letná works well with children because it is open, flat in the right places and free. The trick is to use the eastern end of the park — the playgrounds, the beer garden terrace and the carousel — and to skip the Metronome platform with a pushchair.',
    sections: [
      {
        heading: 'The family loop',
        body: 'Arrive by tram at Letenské náměstí, walk to the playground by the bastion of St Thomas for the first energy burn, continue to the beer garden around Letná Château for a drink and a second playground, then walk out to the open grass of Letenská pláň for running around. Everything on this loop is flat and paved.',
        list: [
          'Distance: about 2 km if you do the full loop',
          'Surface: asphalt and mosaic paving, no steps on this route',
          'Toilets: at Na Baště (partially accessible) and the château restaurant',
        ],
      },
      {
        heading: 'Pushchair-friendly and not',
        body: 'The promenade from Letenské náměstí to the viewpoint wall is step-free and level, so pushchairs and wheelchair users are fine there. The Metronome platform involves steps or a very steep ramp from every side, and some side paths are unpaved and muddy after rain. Take the lower route back if you are pushing.',
      },
      {
        heading: 'The carousel',
        body: 'The Letná Carousel, a wooden carousel from 1892 in its original twelve-sided pavilion, runs in season (2026: 1 May to 28 September) on Fridays, Saturdays, Sundays and public holidays. Rides cost 120 CZK each, bought on the spot. It stands in Letenské sady opposite the National Technical Museum.',
      },
      {
        heading: 'Pacing and practicalities',
        list: [
          'Allow two hours for the family loop with a stop',
          'The ridge is windy — bring layers even in summer',
          'No reliable drinking fountains; carry water',
          'Keep children off the retaining wall at the viewpoint',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Letná Park good for children?',
        answer: 'Yes. There are two playgrounds, open grass for running, a seasonal carousel and a flat, paved route from the Letenské náměstí tram stop.',
      },
      {
        question: 'Can I take a pushchair to the Letná viewpoint?',
        answer: 'Yes, from Letenské náměstí the route is step-free. Avoid the Metronome platform, which is reached by steps or steep ramps.',
      },
      {
        question: 'When is the Letná Carousel open?',
        answer: 'In the 2026 season from 1 May to 28 September, on Fridays, Saturdays, Sundays and public holidays; 120 CZK per ride, paid on the spot.',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'NTM — The Letná Carousel', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  picnic: {
    h1: 'Picnic at Letná Park: where to spread out and what to know',
    metaTitle: 'Picnic at Letná Park: Best Lawns, Rules & Supplies',
    metaDescription: 'How to picnic at Letná Park: the lawns that work best, the local rules on barbecues and alcohol, rubbish, and where to buy supplies nearby.',
    intro: 'Picnicking on the grass is what Letná is for, at least as far as Praguers are concerned. On a warm evening the lawns fill with blankets, and nobody minds as long as you follow the basic rules.\n\nThis page covers where to sit, what is actually allowed, and how to do it without becoming the person everyone complains about.',
    sections: [
      {
        heading: 'Where to spread out',
        list: [
          'The lawns around the promenade in the middle of the park — closest to the viewpoint wall',
          'The open grass of Letenská pláň — more space, more wind, fewer people on weekdays',
          'The terraced area around Letná Château — near the playground and the beer garden',
          'Avoid the sports fields and the skate area below the Metronome',
        ],
      },
      {
        heading: 'Rules and etiquette',
        body: 'Letná is municipal green space, so normal park rules apply: no barbecues or open fire, no glass on the lawns where signs ask otherwise, dogs on leads where required, and no damage to the trees and lawns. Keep music personal — the whole hill can hear you. The local habit is to take every piece of rubbish home or to the nearest bin.',
      },
      {
        heading: 'Supplies',
        body: 'There is no supermarket on the plateau. Buy food and drink before you come up — the shops around Letenské náměstí and in Holešovice are the practical options — and carry water, because fountains on the park are not reliable. The kiosks and the beer garden cover the essentials if you forget.',
      },
      {
        heading: 'Timing',
        body: 'Late afternoon is the sweet spot: the day-trippers have gone, the light is good, and you can stay for sunset. On warm weekends the best spots near the wall go early, so arrive before 17:00 or head out to Letenská pláň for space.',
      },
    ],
    faq: [
      {
        question: 'Can you have a picnic at Letná Park?',
        answer: 'Yes — picnicking on the lawns is one of the main uses of the park. Just no barbecues or open fire, and take your rubbish with you.',
      },
      {
        question: 'Where is the best picnic spot at Letná?',
        answer: 'The lawns along the middle promenade for the view, or the open grass of Letenská pláň if you want more space and fewer people.',
      },
      {
        question: 'Are there shops near Letná Park for picnic supplies?',
        answer: 'Not on the plateau itself. Shop around Letenské náměstí or in Holešovice before climbing up, and carry water with you.',
      },
    ],
    related: ['facilities', 'with-kids', 'viewpoints', 'seasons', 'letenska-plan'],
    checked: 'October 2026',
  },

  running: {
    h1: 'Running at Letná Park: routes, surfaces and gradients',
    metaTitle: 'Running at Letná Park: Loop Distances & Surface Guide',
    metaDescription: 'Where to run around Letná Park: the flat ridge loop, distances and surfaces, the climb from Hradčanská, and how to share the paths with walkers and skaters.',
    intro: 'Letná is a working running venue for Praguers rather than a marked running park: the flat paths along the ridge, the promenades and the open plain give you a compact loop with a view, and the gradients are gentle if you arrive by tram.',
    sections: [
      {
        heading: 'The standard loop',
        body: 'From Letenské náměstí, cross the park to the viewpoint wall, run west along the ridge to the Metronome, and return on the lower path. That is roughly 3 km, mostly paved, with a cumulative climb under 50 m. Add the Letenská pláň extension for a longer, emptier lap.',
        list: [
          'Short version: 2 km — viewpoint wall and back',
          'Standard loop: 3 km — ridge, Metronome, pavilion, return',
          'Long version: 5 km+ — add Letenská pláň and the museum quarter streets',
        ],
      },
      {
        heading: 'Surfaces and gradients',
        body: 'The main promenades are asphalt or mosaic paving and suit road shoes. Side paths are unpaved in places and muddy after rain. The only steep sections are the climb up from Hradčanská metro if you use it as a start, and the ramps below the Metronome.',
      },
      {
        heading: 'Sharing the space',
        body: 'The ridge is busy with walkers at sunset, and the flat area below the Metronome is a skate spot with blind spots. Give way on the narrow paths, slow down through the skate area, and expect crowds on the wall in the evening.',
      },
      {
        heading: 'Practical notes',
        list: [
          'No reliable drinking water — carry a bottle',
          'The ridge is windy: a windproof layer matters in winter',
          'Lighting is moderate, so use lit routes after dark',
          'Trams at Letenské náměstí make an easy start and finish',
        ],
      },
    ],
    faq: [
      {
        question: 'Can you run at Letná Park?',
        answer: 'Yes. The ridge paths and promenades are public and open 24 hours; the standard loop is about 3 km and mostly paved.',
      },
      {
        question: 'Is Letná Park good for running?',
        answer: 'It is good for easy, scenic running — flat ridge paths, paved surfaces and a view — rather than for structured track sessions.',
      },
      {
        question: 'Where can I store water or bags while running at Letná?',
        answer: 'There are no lockers. Travel light, or use the shops and cafés around Letenské náměstí before and after.',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here'],
    checked: 'October 2026',
  },

  cycling: {
    h1: 'Cycling to and around Letná Park',
    metaTitle: 'Cycling to Letná Park: River Routes & Riding Rules',
    metaDescription: 'How to cycle to Letná Park from the river and the city, what the climb is like, where cycling is restricted in the park, and how to combine it with the viewpoint walk.',
    intro: 'Cycling to Letná is one of the nicest approaches: the riverside paths are flat and continuous, and the climb from the riverbank to the plateau is short but honest. Inside the park itself, cycling is restricted in practice — plan to walk the bike on the promenades.',
    sections: [
      {
        heading: 'Getting there by bike',
        body: 'The embankment cycle routes along the Vltava connect the Old Town, Holešovice and Karlín to the foot of Letná. From there you climb roughly forty metres to the plateau. Shared bikes are widely available, but check the operator’s rules for riding in parks and on the hill before you set off.',
      },
      {
        heading: 'The climb',
        body: 'The rise from the river to the terrace is steep in places, and the paved walkway from Kostelní street (opposite the National Technical Museum) climbs at about six per cent for roughly twenty metres. Most people walk the bike on the worst gradients, especially with traffic around.',
      },
      {
        heading: 'Cycling in the park',
        body: 'Letenské sady is a pedestrian-priority park: the promenades are full of walkers, dogs and children, so ride only where cycling is explicitly permitted and otherwise walk the bike. The open plain of Letenská pláň is used informally by cyclists, but it is shared with walkers and event infrastructure.',
      },
      {
        heading: 'Combining bike and walk',
        body: 'The practical combination for most visitors is to cycle along the river, lock the bike near Letenské náměstí or Holešovice, and walk up to the viewpoint. Check the current shared-bike parking rules and zones before leaving the bike — removals from restricted areas are common.',
      },
    ],
    faq: [
      {
        question: 'Can you cycle in Letná Park?',
        answer: 'The park is pedestrian-priority, so plan to walk the bike on the promenades. Cycle on the riverside routes to get there and lock up before climbing.',
      },
      {
        question: 'How steep is the cycle up to Letná?',
        answer: 'About forty metres from the river, steep in places; the paved walkway from Kostelní street climbs at roughly six per cent for twenty metres.',
      },
      {
        question: 'Are there shared bikes near Letná Park?',
        answer: 'Yes, shared bikes operate across central Prague and the riverside routes. Check the operator’s map for permitted parking near Letenské náměstí before finishing your ride.',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka'],
    checked: 'October 2026',
  },

  skateboarding: {
    h1: 'Skateboarding at Letná: the spot below the Metronome',
    metaTitle: 'Skateboarding at Letná: The Metronome Skate Spot',
    metaDescription: 'The skate area below the Metronome on Letná: what the spot is, who uses it, how to get there, and how visitors can watch without getting in the way.',
    intro: 'The flat space under the Metronome is one of the best-known skate spots in central Europe, and it has been for decades. Prague City Tourism describes it as almost a cult venue where beginners and professionals share the same ground.\n\nFor visitors it is a spectacle; for skaters it is a working park.',
    sections: [
      {
        heading: 'The spot',
        body: 'The area sits directly below the Metronome platform, on the plinth approach of the former Stalin Monument. The surface is a mix of paved plaza and purpose-built ramps, and the open side makes it good for watching. In summer the space below also hosts alternative programmes and small events.',
      },
      {
        heading: 'Who uses it',
        list: [
          'Local skaters of all levels, mostly late afternoon and evening',
          'BMX and scooter riders share parts of the space',
          'Spectators sit on the surrounding ledges',
          'Filming is frequent — bring a long lens if you are photographing',
        ],
      },
      {
        heading: 'Getting there',
        body: 'Walk west along the ridge from the viewpoint wall, or approach from Letenská pláň. Steps or a very steep ramp lead up to the Metronome platform from every side, but the skate area itself is at ground level and reachable on the flat path beneath it.',
      },
      {
        heading: 'Watching etiquette',
        body: 'Keep to the edges of the space and out of the lines riders take. Do not stand at the bottom of ramps or sit on obstacles. Photography is fine from the perimeter; step back when a run comes through. The spot is a shared public space, and it works because visitors stay out of the way.',
      },
    ],
    faq: [
      {
        question: 'Where is the Letná skate spot?',
        answer: 'Directly below the Metronome, on the old Stalin Monument plinth approach at the western end of Letenské sady.',
      },
      {
        question: 'Can beginners skate at Letná?',
        answer: 'The spot is used by both beginners and professionals, but it is busy — go early on weekdays if you are learning.',
      },
      {
        question: 'Can visitors watch the skaters at Letná?',
        answer: 'Yes, from the perimeter. Stay off the ramps and out of the riding lines, especially when a run is in progress.',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  photography: {
    h1: 'Photography at Letná Park: positions, lenses and light',
    metaTitle: 'Letná Park Photography: Spots, Lenses & Best Light',
    metaDescription: 'Where to photograph Letná Park: the wall, the pavilion terrace, the Metronome and the plain, with lens choices, light direction and honest notes on drones and crowds.',
    intro: 'Letná is a wide panorama rather than a vertical one: you are shooting across a river at a city. That means the useful kit is a standard zoom and a short telephoto, and the useful skill is choosing the right part of the ridge for the light you have.',
    sections: [
      {
        heading: 'The positions',
        list: [
          'Main viewpoint wall — the classic frame: Vltava bridges and Old Town towers with the castle further south',
          'Hanavský Pavilion terrace — trees frame the shot; best for compressed telephoto work',
          'Metronome platform — kinetic sculpture against the skyline; motion blur after dark',
          'Beer garden terrace — foreground tables, useful when the main wall is busy',
          'Edge of Letenská pláň — wide, empty horizon above the stadium roof',
        ],
      },
      {
        heading: 'Lenses and settings',
        body: 'A 24–70 mm covers the bridge group; a short telephoto (70–135 mm) isolates the castle and compresses the river bend. For the Metronome after dark, a shutter speed of a second or more turns the arm into a moving arc — take a tripod-compatible stance or brace on the railing. Sunrise gives the cleanest air and the fewest people.',
      },
      {
        heading: 'Light direction',
        body: 'The terraces face south-east, so the city lights up in the morning and the bridges are backlit at sunset. In spring and autumn the sun sets towards the castle; in high summer it goes down behind you. Haze builds on hot afternoons, which softens the distant castle — early morning is the sharpest time of day.',
      },
      {
        heading: 'Drones and etiquette',
        body: 'The park sits inside controlled airspace for the city centre, so do not fly drones here. When photographing people, keep a respectful distance — the lawns are where locals spend their evenings, not a film set.',
      },
    ],
    faq: [
      {
        question: 'What is the best photo spot at Letná Park?',
        answer: 'The main viewpoint wall for the classic panorama, and the Hanavský Pavilion terrace for a quieter, tree-framed version of the same view.',
      },
      {
        question: 'Can you fly a drone at Letná Park?',
        answer: 'No. The park is inside controlled airspace for Prague’s city centre, and drone flying is not permitted.',
      },
      {
        question: 'What lens is best for Letná Park?',
        answer: 'A standard zoom (24–70 mm) for the panorama and a short telephoto (70–135 mm) to isolate the castle and compress the river bend.',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion'],
    checked: 'October 2026',
  },

  'at-night': {
    h1: 'Letná Park at night: lit routes, exits and getting home',
    metaTitle: 'Letná Park at Night: Lit Routes, Safety & Transport',
    metaDescription: 'Visiting Letná Park after dark: which routes are lit, what the Metronome and skyline look like at night, how to get back to the tram, and sensible precautions.',
    intro: 'Letná is one of the few central Prague viewpoints that is genuinely usable after dark — free, open, and full of locals. The trade-off is that lighting along the allées is moderate rather than bright, and the park gets dark quickly once you leave the main promenade.',
    sections: [
      {
        heading: 'What it looks like',
        body: 'After sunset the city lights come on across the river and the bridges become the subject rather than the frame. The Metronome is lit in blue hour, when the moving arm reads as a streak in long exposures. Later, the skyline over Pankrác on the horizon is visible from the left-hand promenade.',
      },
      {
        heading: 'Which routes are lit',
        list: [
          'The main promenade from Letenské náměstí to the viewpoint wall — lit, busy, the route to use',
          'The ridge path towards the Metronome — moderate lighting, fewer people',
          'Side paths and the unpaved shortcuts — dark; avoid them at night',
          'Letenská pláň — open and exposed, almost no lighting',
        ],
      },
      {
        heading: 'Getting home',
        body: 'Walk back to Letenské náměstí on the main promenade and take a tram. Night services run, but frequencies drop — check the PID journey planner for the last useful connection before you rely on it, and have a walking route back to the city centre as a fallback (20–30 minutes).',
      },
      {
        heading: 'Sensible precautions',
        body: 'The terrace and promenade are used after dark and feel safe in company, but this is still a city park at night: stay on lit paths, keep phones and cameras out of sight on the wall, and avoid the empty sections of Letenská pláň late at night. Take a torch in winter.',
      },
    ],
    faq: [
      {
        question: 'Is Letná Park open at night?',
        answer: 'Yes — the park is open 24 hours and the viewpoint is a popular after-dark spot.',
      },
      {
        question: 'Is Letná Park safe at night?',
        answer: 'The main promenade and terrace are used after dark and are generally fine. Stick to lit paths, avoid side paths and the open plain, and take normal city precautions.',
      },
      {
        question: 'How do I get back from Letná Park at night?',
        answer: 'Walk to Letenské náměstí and take a tram (lines 1, 8, 12, 25, 26). Night frequencies drop, so check the PID planner for the last connection.',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID — travel information', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'letensky-chateau': {
    h1: 'Letná Château (Letenský zámeček): the villa with the beer garden',
    metaTitle: 'Letná Château (Letenský zámeček): Villa, Beer Garden',
    metaDescription: 'Letná Château on Letná: a Neo-Renaissance villa with a two-storey tower, the restaurant and large beer garden around it, the playground, and how to visit.',
    intro: 'Letná Château is the building most visitors photograph without knowing its name: a Neo-Renaissance villa with a two-storey tower, standing at the eastern end of Letenské sady with a large beer garden and a playground around it.\n\nIt is also the social heart of the park — the place locals actually go, rather than look at.',
    sections: [
      {
        heading: 'The building',
        body: 'The château is a Neo-Renaissance villa with a two-storey tower, and the area around it is the liveliest zone of the park: a partially accessible restaurant on the ground floor, a large beer garden and a children’s playground on flat paved ground. The upper floors are reached only by stairs.',
      },
      {
        heading: 'What is there today',
        list: [
          'Ground-floor restaurant — partially accessible, with an accessible garden',
          'Large beer garden — seasonal, no entry fee, pay for what you order',
          'Children’s playground next to the terrace',
          'The building is also a popular venue for weddings and private events',
        ],
      },
      {
        heading: 'Visiting',
        body: 'The château stands at Letenské sady 341, about five minutes on flat ground from the Letenské náměstí tram stop. The grounds are public and free; only entering the restaurant or attending an event involves the operator. Check the operator’s own site for current opening times, which change with the season and with private bookings.',
      },
      {
        heading: 'Why it matters to the park',
        body: 'Without the château, Letná would be a viewpoint with grass. With it, the park has a working social life: an evening drink with the panorama, a playground for the neighbourhood, and the anchor for the eastern end of the promenade. It is also the reference point for the barrier-free route published by Prague City Tourism.',
      },
    ],
    faq: [
      {
        question: 'What is Letná Château?',
        answer: 'A Neo-Renaissance villa with a two-storey tower at the eastern end of Letenské sady (Letenské sady 341), with a restaurant, a large beer garden and a playground around it.',
      },
      {
        question: 'Can you go inside Letná Château?',
        answer: 'The ground-floor restaurant is open to visitors; the upper floors are reached only by stairs and are used for private events. Check with the operator for current access.',
      },
      {
        question: 'Is the beer garden at Letná Château?',
        answer: 'The large panoramic beer garden on Letná is the one around Letná Château, at the eastern end of the park.',
      },
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček — operator site', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism — Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: 'October 2026',
  },

  'letna-carousel': {
    h1: 'The Letná Carousel (Letenský kolotoč): Europe’s oldest preserved carousel',
    metaTitle: 'Letná Carousel (Letenský kolotoč): 1892 Wooden Carousel',
    metaDescription: 'The Letná Carousel in Letenské sady: a wooden carousel from 1892 in its original twelve-sided pavilion, operated by the National Technical Museum — 2026 season, days and ticket price.',
    intro: 'Few visitors notice the wooden pavilion with the twelve-sided ground plan beside the path up from Kostelní street. It is the oldest preserved carousel in Europe: a wooden machine built by master carpenter Matěj Bílek of Vinohrady in the 1890s, at Letná since 1894, still running in season.',
    sections: [
      {
        heading: 'The carousel',
        body: 'The carousel dates from 1892 and stood first in Královské Vinohrady before moving to Letná two years later, where it has remained ever since. It is a floor carousel with horses and cars, housed in its original Neo-Renaissance wooden pavilion built to a twelve-sided polygon ground plan with a pyramidal roof. Prague City Tourism describes it as quite possibly the oldest preserved carousel in Europe.',
      },
      {
        heading: 'Season and tickets',
        list: [
          '2026 season: 1 May to 28 September',
          'Open Fridays, Saturdays, Sundays and public holidays',
          'One ride: 120 CZK, all age categories',
          'Tickets can only be bought on the spot',
        ],
      },
      {
        heading: 'Who runs it',
        body: 'The carousel is operated by the National Technical Museum, whose main building stands directly opposite on Kostelní street. That is why a ride here is the most child-friendly introduction to the museum quarter on Letná.',
      },
      {
        heading: 'Finding it',
        body: 'It stands in Letenské sady on the left side of the paved walkway that climbs from Kostelní street opposite the museum — a rise of roughly twenty metres at about six per cent. If you arrive by tram at Letenské náměstí instead, walk south past the viewpoint and around through the park.',
      },
    ],
    faq: [
      {
        question: 'When does the Letná Carousel run?',
        answer: 'In the 2026 season, from 1 May to 28 September, on Fridays, Saturdays, Sundays and public holidays.',
      },
      {
        question: 'How much is a ride on the Letná Carousel?',
        answer: '120 CZK for a single ride, for all age categories. Tickets are sold on the spot only.',
      },
      {
        question: 'How old is the Letná Carousel?',
        answer: 'The wooden carousel dates from 1892 and has been at Letná since 1894; it is considered the oldest preserved carousel in Europe.',
      },
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'NTM — The Letná Carousel (season, days, price)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism — The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: 'October 2026',
  },

  'expo-58': {
    h1: 'Expo 58 in Letná: the Czechoslovak pavilion that stayed',
    metaTitle: 'Expo 58 Pavilion Letná: Brussels Glass & Steel Building',
    metaDescription: 'The Expo 58 Czechoslovak pavilion on Letná: the glass-and-steel Brussels prize-winner of 1958, dismantled and rebuilt in Prague in 1959, now a restaurant and gallery.',
    intro: 'On the Letná side of the river stands one of the most important pieces of 1950s Czech architecture: the Czechoslovak pavilion from the 1958 Brussels World’s Fair, winner of the fair’s main prize, taken apart after the exhibition and rebuilt here.',
    sections: [
      {
        heading: 'What won in Brussels',
        body: 'At Expo 58 in Brussels — the first World’s Fair after the Second World War — the Czechoslovak pavilion was the eye-catcher. Designed by František Cubr, Josef Hrubý and Zdeněk Pokorný, its glass-and-steel restaurant won the grand prix (the Gold Star) plus more than a dozen further awards, and with some six million visitors it was among the most visited pavilions of the fair. It became a symbol of Czechoslovak architecture rejoining international modernism.',
      },
      {
        heading: 'From Brussels to Letná',
        body: 'The pavilion was designed to be disassembled. After the fair it was moved to Prague and rebuilt on Letná, where it still stands — a neo-functionalist glass and steel structure on two levels, with transparent walls that open views towards the river and the city. Below it, renovation work uncovered a sixteenth-century Renaissance cellar, part of which is now accessible.',
      },
      {
        heading: 'What it is used for now',
        body: 'The building and its surroundings today house a restaurant and gallery — Restaurace Praha Expo 58 — hosting rotating exhibitions by Czech and international artists, alongside other uses in the pavilion complex. Interior access varies with the restaurant and exhibition programme, so check the venue’s own listing before travelling specifically for the gallery.',
      },
      {
        heading: 'Visiting',
        body: 'The pavilion stands at Letenské sady 80, on the Letná side below the park proper — an easy walk from the viewpoint if you are already on the plateau, or from the Holešovice riverbank. It combines naturally with the National Technical Museum and the museum quarter on Kostelní street.',
      },
    ],
    faq: [
      {
        question: 'What is the Expo 58 building in Prague?',
        answer: 'The Czechoslovak pavilion from the 1958 Brussels World’s Fair — a glass-and-steel structure that won the fair’s main prize and was rebuilt on Letná after the exhibition.',
      },
      {
        question: 'Can you visit the Expo 58 pavilion?',
        answer: 'The building houses a restaurant and gallery (Restaurace Praha Expo 58). Interior access depends on the current restaurant and exhibition programme — check the venue before travelling.',
      },
      {
        question: 'Where is the Expo 58 pavilion?',
        answer: 'At Letenské sady 80, on the Letná side of the river, a short walk from Letná Park and the museum quarter.',
      },
    ],
    related: ['history', 'national-technical-museum', 'letna-carousel', 'walking-route', 'getting-here'],
    sources: [
      { label: 'VisitCzechia — Expo 1958 Pavilion', url: 'https://www.visitczechia.com/en-us/things-to-do/places/landmarks/urban-architecture/c-prague-expo58-pavilion' },
      { label: 'Mapa památek — Pavilon Expo 58', url: 'https://mapamatky.cz/en/seznam-mapamatek/pavilon-expo-58-2/' },
    ],
    checked: 'October 2026',
  },

  'national-technical-museum': {
    h1: 'National Technical Museum and Letná Park: a half-day combination',
    metaTitle: 'National Technical Museum & Letná Park: Half-Day Guide',
    metaDescription: 'Combining the National Technical Museum (Kostelní 42, Prague 7) with Letná Park: what to see, opening days, the carousel next door, and a workable half-day plan.',
    intro: 'The National Technical Museum sits directly in front of Letná Park on Kostelní street — the largest technical museum in the Czech Republic, with 26 permanent exhibitions across three buildings. The park and the museum are a natural half-day pair: indoor hours in the afternoon, ridge light in the evening.',
    sections: [
      {
        heading: 'What is worth your time',
        list: [
          'The Transportation exhibition — the museum’s most famous permanent display, from cars and motorcycles to railway and aviation',
          'Photography, printing and astronomy galleries — strong on the history of the image',
          'Single-subject galleries spread across the complex; you cannot see everything in one visit',
          'The Letná Carousel opposite the building — a 120 CZK ride in season',
        ],
      },
      {
        heading: 'Opening and tickets',
        body: 'The main building is closed on Mondays; other days it typically runs daytime hours (recently until 18:00). Tickets are sold for single admission and are not valid after leaving the building. Check the museum’s own site for current hours, prices and any temporary closures before travelling.',
      },
      {
        heading: 'The walk between museum and park',
        body: 'From Kostelní street opposite the museum, a paved walkway climbs into Letenské sady in a roughly twenty-metre section at about six per cent — the same rise used by the city’s barrier-free route. From the top, it is a few minutes to the viewpoint wall, and about ten to fifteen minutes west to the Metronome.',
      },
      {
        heading: 'A workable half day',
        list: [
          'Arrive by metro line A at Hradčanská or by tram to Letenské náměstí',
          'Museum first, in the early afternoon (allow 2 hours)',
          'Climb into the park, walk the ridge to the Metronome',
          'Beer garden or picnic while the light is good',
          'Stay for sunset on the viewpoint wall',
        ],
      },
    ],
    faq: [
      {
        question: 'Is the National Technical Museum close to Letná Park?',
        answer: 'Yes — it stands directly in front of the park on Kostelní street, connected by a paved walkway that climbs about twenty metres into Letenské sady.',
      },
      {
        question: 'Is the National Technical Museum closed on Mondays?',
        answer: 'The main building is closed on Mondays. Check ntm.cz for current opening hours and ticket prices.',
      },
      {
        question: 'Can you do the museum and Letná Park in one day?',
        answer: 'Easily. Two hours in the museum plus an afternoon and sunset on the ridge makes a comfortable half day.',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'NTM — official site', url: 'https://www.ntm.cz/' },
      { label: 'Prague City Tourism — National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: 'October 2026',
  },

  'national-agricultural-museum': {
    h1: 'National Museum of Agriculture next to Letná Park',
    metaTitle: 'National Museum of Agriculture (Letná): Visit Guide',
    metaDescription: 'The National Museum of Agriculture on Kostelní street, next to the National Technical Museum and Letná Park: the functionalist building, the roof terrace and how to visit.',
    intro: 'The National Museum of Agriculture is the quieter twin of the National Technical Museum next door: the same 1930s functionalist architect, the same Letná address, a fraction of the visitors — and a roof terrace with one of the best views in the district.',
    sections: [
      {
        heading: 'The building and the collection',
        body: 'The museum occupies a functionalist building from the second half of the 1930s designed by architect Milan Babuška — the same architect as its technical twin opposite. The exhibitions cover farming, forestry, food and rural life in the Czech lands, with a strong collection of machinery and a genuinely good branch museum network for anyone interested in the countryside.',
      },
      {
        heading: 'The roof terrace',
        body: 'Unlike its technical twin, the agriculture museum has no café — but it has something better: a spacious, partially grassy roof terrace with impressive views over the city, reached by lift. It is one of the least crowded viewpoints on the whole Letná slope, and it is accessible.',
      },
      {
        heading: 'Access',
        body: 'An access staircase with a four-section ramp leads to the main entrance, and a second adapted entrance at the back of the building has a vertical platform lift. Two lifts connect the basement to the roof terrace, and adapted toilets are available — this is one of the more accessible museum buildings in Prague.',
      },
      {
        heading: 'Combining with Letná',
        body: 'The museum stands on Kostelní street, a few steps along from the National Technical Museum and directly below the paved walkway that climbs into Letenské sady. An hour here plus the ridge loop makes a good, unhurried half day.',
      },
    ],
    faq: [
      {
        question: 'What is in the National Museum of Agriculture?',
        answer: 'Exhibitions on farming, forestry, food and rural life in the Czech lands, in a 1930s functionalist building by Milan Babuška on Kostelní street, next to the National Technical Museum.',
      },
      {
        question: 'Does the agriculture museum have a viewpoint?',
        answer: 'Yes — a spacious, partially grassy roof terrace with wide city views, reached by lift. It is among the least crowded viewpoints on the Letná slope.',
      },
      {
        question: 'Is the National Museum of Agriculture accessible?',
        answer: 'Largely yes: ramped access, a second adapted entrance with a platform lift, lifts to the roof terrace and adapted toilets.',
      },
    ],
    related: ['national-technical-museum', 'accessibility', 'half-day-itinerary', 'expo-58', 'map'],
    sources: [
      { label: 'Prague City Tourism — National Museum of Agriculture', url: 'https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  'to-stromovka': {
    h1: 'Walking from Letná Park to Stromovka',
    metaTitle: 'Letná Park to Stromovka: Walking Route & What to See',
    metaDescription: 'How to walk from Letná Park to Stromovka (Královská obora): the route through Holešovice and the exhibition grounds, distance, time and how the two parks differ.',
    intro: 'Stromovka — the Royal Game Reserve — is Prague’s other big central park, and it is closer to Letná than most visitors realise. The walk between them crosses the Holešovice side of the hill and takes you past the exhibition grounds and the Industrial Palace.',
    sections: [
      {
        heading: 'The route',
        body: 'From Letná, head north and east down towards Holešovice, cross the railway and tram corridor near the exhibition grounds (Výstaviště), and continue into Stromovka. The distance is roughly 2 km and the walk takes 20–25 minutes at an easy pace, mostly flat with a short descent from the Letná plateau.',
        list: [
          'Start: viewpoint wall or Letenské náměstí',
          'Pass: the exhibition grounds and the Industrial Palace (Průmyslový palác)',
          'Finish: Stromovka’s lawns and the planetarium end of the park',
          'Time: 20–25 minutes; 2 km',
        ],
      },
      {
        heading: 'What is different about Stromovka',
        body: 'Stromovka is a valley park — flat, wooded, bounded by the river and the railway — while Letná is a ridge with a view. Stromovka is better for a long shaded walk, the planetarium and the aquarium; Letná is better for the panorama and sunset. They are complements, not substitutes.',
      },
      {
        heading: 'Practical notes',
        body: 'The corridor between the two parks is crossed by busy roads and tram tracks, so use the marked crossings. The exhibition grounds are fenced during trade fairs, which pushes the walking route around the outside. Check the PID planner if you would rather take a tram for part of the way.',
      },
    ],
    faq: [
      {
        question: 'How far is Stromovka from Letná Park?',
        answer: 'About 2 kilometres — a 20–25 minute walk through the Holešovice side of the hill.',
      },
      {
        question: 'Which is better, Letná or Stromovka?',
        answer: 'Letná for the viewpoint and sunset; Stromovka for a long shaded walk, the planetarium and a woodland atmosphere. They pair well in one day.',
      },
      {
        question: 'Can I walk from Letná to Stromovka with a pushchair?',
        answer: 'Mostly yes on the flat sections, but the corridor between the parks involves busy crossings and some unpaved paths — take the tram if you want an easier option.',
      },
    ],
    related: ['walking-route', 'cycling', 'running', 'prague-parks-comparison', 'map'],
    checked: 'October 2026',
  },

  'to-prague-castle': {
    h1: 'Walking from Letná Park to Prague Castle',
    metaTitle: 'Letná Park to Prague Castle: Walking Route & Time',
    metaDescription: 'How to walk from Letná Park to Prague Castle: route options, distance and time, the two climbs, rest points, and how to time the visit with castle entry.',
    intro: 'Letná and Prague Castle sit on the same bank of the Vltava, separated by the Malá Strana slope — so the walk between them is one long question of gradients. There is no bridge directly below Letná, and that shapes every route option.\n\nOn foot it is roughly 2.5–3 km and 40–55 minutes, with two climbs worth planning around.',
    sections: [
      {
        heading: 'The walking route',
        body: 'From the viewpoint, walk west along the ridge through Letenské sady and Letenská pláň, then descend towards the river on the Malá Strana side. Cross the Vltava at one of the central bridges, then climb through Malá Strana to the castle. The descent from the Letná plateau is about forty metres; the climb from the river through Malá Strana to the castle courtyard is a further hundred metres or so.',
        list: [
          'Distance: roughly 2.5–3 km',
          'Time: 40–55 minutes at a walking pace',
          'Descent: about 40 m from the terrace to the river',
          'Climb: roughly 100 m through Malá Strana to the castle',
        ],
      },
      {
        heading: 'Route options',
        list: [
          'Via Charles Bridge: the classic, busiest version — cross, then climb through Malá Strana',
          'Via the western bridges: quieter crossing, longer approach to the castle',
          'Via the ridge west: stay on the Letná side longer and descend towards Strahov',
        ],
      },
      {
        heading: 'Rest points and pacing',
        body: 'The beer garden and the terrace make a good first stop before you leave Letná; Malá Strana’s cafés and the castle gardens make good second ones. Walk the ridge in the late afternoon and time your arrival at the castle for the last admission hour — then the city lights come on while you are up there.',
      },
      {
        heading: 'Transport alternative',
        body: 'If you would rather not walk the whole way, metro line A from Hradčanská or Malostranská drops you below the castle, and trams from Letenské náměstí connect to both stations. The PID journey planner gives current connections and any construction diversions.',
      },
    ],
    faq: [
      {
        question: 'How far is it from Letná Park to Prague Castle?',
        answer: 'Roughly 2.5–3 kilometres on foot, taking 40–55 minutes including the climb through Malá Strana.',
      },
      {
        question: 'Can you walk from Letná Park to Prague Castle?',
        answer: 'Yes — they are on the same bank of the Vltava. Walk west along the ridge, descend to the river, cross a central bridge and climb through Malá Strana.',
      },
      {
        question: 'Is the walk from Letná to Prague Castle difficult?',
        answer: 'It is moderate: a 40 m descent from the plateau and a roughly 100 m climb up to the castle, on city streets and steps rather than mountain paths.',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here'],
    sources: [
      { label: 'Prague Castle — official site', url: 'https://www.hrad.cz/en' },
      { label: 'PID — journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'from-prague-airport': {
    h1: 'From Prague Airport to Letná Park',
    metaTitle: 'Prague Airport to Letná Park: Transport Guide',
    metaDescription: 'How to get from Václav Havel Airport Prague to Letná Park: trolleybus and metro connections, journey time, luggage notes, and the last stretch on foot.',
    intro: 'The airport sits well west of the city, but the connection to Letná is simple because both end up on metro line A. Budget about 45–60 minutes door to terrace, depending on traffic and how much uphill walking you want to do.',
    sections: [
      {
        heading: 'By public transport',
        body: 'From Václav Havel Airport take trolleybus 59 (or bus 119) to Nádraží Veleslavín, change to metro line A, ride to Hradčanská, then walk up through the park — about ten minutes to the viewpoint. Alternatively ride one stop further to Malostranská for a shorter but steeper climb.',
        list: [
          'Journey time: about 45–55 minutes',
          'Changes: one (bus to metro)',
          'Final walk: ten minutes uphill from Hradčanská',
        ],
      },
      {
        heading: 'With luggage',
        body: 'The climb from Hradčanská is the weak point with bags: it is uphill on park paths for about ten minutes, and some side paths are unpaved. If you have heavy luggage, take the tram from Nádraží Veleslavín to Letenské náměstí instead — that approach is flat and about four minutes from the terrace — or drop bags at your accommodation first.',
      },
      {
        heading: 'Taxi and rideshare',
        body: 'A taxi or rideshare from the airport takes 30–45 minutes depending on traffic and drops you at the top of the plateau. Agree or check the fare mechanism before departure, and expect the approaches to Letná to be slow at rush hour.',
      },
      {
        heading: 'On the day',
        body: 'Airport connections occasionally change with construction. Check the PID journey planner or the airport’s transport page for the current routing on your travel date, and buy your ticket before boarding.',
      },
    ],
    faq: [
      {
        question: 'How do I get from Prague Airport to Letná Park?',
        answer: 'Trolleybus 59 or bus 119 to Nádraží Veleslavín, then metro line A to Hradčanská and a ten-minute walk uphill through the park.',
      },
      {
        question: 'How long does it take from the airport to Letná Park?',
        answer: 'About 45–55 minutes by public transport, or 30–45 minutes by taxi depending on traffic.',
      },
      {
        question: 'Can I take luggage to Letná Park from the airport?',
        answer: 'You can, but the climb from Hradčanská is uphill. With heavy bags, use the tram to Letenské náměstí for a flat approach, or store luggage first.',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID — travel information', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'from-main-station': {
    h1: 'From Prague’s main station to Letná Park',
    metaTitle: 'Prague Main Station to Letná Park: Transport Guide',
    metaDescription: 'How to get from Praha hlavní nádraží to Letná Park: metro and tram options, the walking route, journey times and what to do about the climb at the end.',
    intro: 'Praha hlavní nádraží sits on the east side of the centre, so the trip to Letná is a short metro ride plus a decision: walk up from the metro, or take a tram that lands you at the park entrance.',
    sections: [
      {
        heading: 'The quickest option',
        body: 'Take metro line C from Hlavní nádraží to Muzeum, change to line A, and ride to Hradčanská. From there it is about ten minutes uphill through Letenské sady to the viewpoint. Total journey: about 25–30 minutes.',
        list: [
          'Changes: one (line C to line A)',
          'Final walk: ten minutes uphill',
          'Good for: arriving by intercity train with light day bags',
        ],
      },
      {
        heading: 'The flat option',
        body: 'If you want to avoid the climb, take a tram from the embankment stops near the station towards Letenské náměstí, which puts you about four flat minutes from the terrace. Routes and stops in this part of the centre change with construction, so check the PID journey planner for the current tram line and stop on your travel date.',
      },
      {
        heading: 'Walking',
        body: 'On foot it is roughly 3 km and 35–45 minutes: head north and west across the centre, cross the river, and climb. It is a pleasant route if you have the time and no luggage, and it passes most of the central sights.',
      },
      {
        heading: 'With luggage',
        body: 'Hlavní nádraží has left-luggage facilities if you arrive before check-in. For the trip itself, the flat tram option to Letenské náměstí is the friendliest with bags; the metro plus uphill walk is workable but tiring.',
      },
    ],
    faq: [
      {
        question: 'How do I get from Hlavní nádraží to Letná Park?',
        answer: 'Metro line C to Muzeum, change to line A to Hradčanská, then walk about ten minutes uphill through the park — about 25–30 minutes in total.',
      },
      {
        question: 'Is there a tram from the main station to Letná Park?',
        answer: 'Trams from the embankment stops connect towards Letenské náměstí, but routes change with construction — check the PID planner for the current line and stop.',
      },
      {
        question: 'How far is the walk from the main station to Letná Park?',
        answer: 'About 3 kilometres, 35–45 minutes, including a climb to the plateau.',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map', 'getting-here'],
    sources: [
      { label: 'PID — journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'lesser-town-walk': {
    h1: 'From Malá Strana to Letná Park: the uphill walk',
    metaTitle: 'Malá Strana to Letná Park: Walking Route & Time',
    metaDescription: 'How to walk from Malá Strana (Lesser Town) up to Letná Park: the climb, distance and time, where the steps are, and the tram and metro alternatives.',
    intro: 'Malá Strana sits directly below the Letná plateau on the same bank of the river, which makes the walk short — and steep. It is the most direct walking approach to the park and the one most visitors use after a morning at the castle.',
    sections: [
      {
        heading: 'The walk',
        body: 'From Malá Strana, head north-east towards the river and then climb the streets below Letná up to the plateau. It is a steady 15–20 minute climb rather than a mountain path, on city streets and steps, and you emerge near the eastern end of Letenské sady by the beer garden.',
        list: [
          'Time: 15–20 minutes uphill',
          'Climb: about 40 m from the river level',
          'Surface: streets and steps — not for heels or unstable wheels',
        ],
      },
      {
        heading: 'Choosing your line',
        body: 'There are several streets climbing from Malá Strana towards Letná; the practical difference is shade and steps. Take the widest one you can find, rest where the view opens up, and aim for the château and beer garden rather than the main wall — it saves a double-back along the ridge.',
      },
      {
        heading: 'Combining with the castle',
        body: 'This is the natural second half of a castle morning: come down from Prague Castle through Malá Strana, then climb to Letná for the late-afternoon panorama. The castle-to-Letná version of this walk is covered in more detail in the separate castle route guide.',
      },
      {
        heading: 'If you would rather not climb',
        body: 'Metro line A from Malostranská to Hradčanská and a ten-minute walk, or a tram to Letenské náměstí, both avoid the climb entirely. Check current connections on the PID journey planner.',
      },
    ],
    faq: [
      {
        question: 'How long is the walk from Malá Strana to Letná Park?',
        answer: 'About 15–20 minutes uphill on city streets and steps.',
      },
      {
        question: 'Is the walk from Malá Strana to Letná steep?',
        answer: 'Yes — roughly 40 metres of climbing on streets and steps. Take the widest route and rest where the view opens up.',
      },
      {
        question: 'Can I avoid the climb from Malá Strana to Letná?',
        answer: 'Yes: metro line A from Malostranská to Hradčanská, or a tram to Letenské náměstí.',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'PID — journey planner', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'half-day-itinerary': {
    h1: 'Letná in half a day: a workable itinerary',
    metaTitle: 'Letná Park Half-Day Itinerary: Museum, Ridge & Sunset',
    metaDescription: 'A half-day itinerary for Letná Park: museum or carousel in the afternoon, the ridge walk, the beer garden and sunset on the viewpoint wall, with timings.',
    intro: 'Letná rewards a half day more than an hour: enough time to do one indoor thing, walk the ridge properly, and stay for the evening light. This itinerary assumes you arrive in the early afternoon and leave after sunset.',
    sections: [
      {
        heading: 'The itinerary',
        list: [
          '14:00 — Arrive by tram at Letenské náměstí or metro at Hradčanská',
          '14:15 — National Technical Museum (about 2 hours), or the carousel and the museum quarter if you are with children',
          '16:30 — Climb into Letenské sady and walk the ridge west to the Metronome',
          '17:30 — Hanavský Pavilion terrace, then back along the lower path',
          '18:00 — Beer garden or picnic near Letná Château',
          '19:00–20:00 — Sunset from the viewpoint wall',
          'After — Walk down to Malá Strana or back to the tram',
        ],
      },
      {
        heading: 'Variations',
        body: 'Rainy day: swap the ridge for the two museums and the Expo 58 pavilion, then a short visit to the terrace between showers. With children: start at the playground by the St Thomas bastion, add the carousel (in season) and finish on the grass. Photographers: arrive at 16:00, walk the ridge twice — once for planning, once for the light.',
      },
      {
        heading: 'What to book or check',
        body: 'Museum tickets are bought on arrival; carousel rides are on the spot only. Check the museum’s current hours (closed Mondays for the main building) and the events situation on Letenská pláň before travelling. Nothing else needs booking.',
      },
    ],
    faq: [
      {
        question: 'How long do you need at Letná Park?',
        answer: 'An hour covers the viewpoint; a half day lets you add a museum, the carousel, the ridge walk and sunset.',
      },
      {
        question: 'What is the best time of day to visit Letná Park?',
        answer: 'Late afternoon into sunset — the light is best, the day-trippers have gone, and the terrace is at its busiest and best at the same time.',
      },
      {
        question: 'Can I visit Letná Park and the National Technical Museum in one day?',
        answer: 'Yes, comfortably — two hours in the museum plus the ridge walk and sunset makes a natural half day.',
      },
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    checked: 'October 2026',
  },

  history: {
    h1: 'The history of Letná Park: from vineyards to the city’s balcony',
    metaTitle: 'History of Letná Park: Vineyards, Stalin & the Metronome',
    metaDescription: 'A sourced timeline of Letná Park: vineyards outside the walls, the 1891 Jubilee Exhibition, the Stalin Monument of 1955, its demolition in 1962, the Metronome of 1991 and the 1989 demonstrations.',
    intro: 'Letná is a manufactured landscape with an unusually compact history: within a hundred years the plateau went from vineyards and scrub outside the city walls to an exhibition ground, a Stalinist monument site, and finally the park Praguers treat as their own balcony.',
    sections: [
      {
        heading: 'Vineyards and city walls',
        body: 'Before it was a park, the Letná plateau was vineyards and open land outside the city walls. The position — a clifftop roughly forty metres above the Vltava, looking across to the Old Town — is what made it valuable, and eventually public.',
      },
      {
        heading: 'The 19th-century park and the 1891 exhibition',
        body: 'Letná was planted as public green space in the 19th century, laid out for promenading: tree-lined allées along the ridge, lawns, and a paved terrace following the retaining wall above the river. The Prague Jubilee Territorial Exhibition of 1891 brought the cast-iron Hanavský Pavilion, built by the Komárov Ironworks and historically the first Prague structure of cast iron and concrete. The wooden carousel that still runs in Letenské sady dates from the same era.',
      },
      {
        heading: 'The Stalin Monument and its demolition',
        body: 'The largest structure ever built on the plateau was the Stalin Monument: a 15.5-metre granite statue by Otakar Švec, unveiled on 1 May 1955 after more than five years of work and then the world’s largest representation of Stalin. It was demolished in late 1962, leaving only the huge concrete plinth.',
      },
      {
        heading: 'The Metronome and the modern park',
        body: 'In 1991 the Metronome by Vratislav Karel Novák was installed on the surviving plinth — a moving, impermanent object deliberately covering the site. Since then the plateau has hosted the biggest open-air concerts in Prague, the skate culture below the Metronome, and the everyday park life of picnics, running and dog walking that defines it today.',
      },
      {
        heading: 'Sources and further reading',
        body: 'The main primary references for this timeline are the Prague City Tourism pages on the individual landmarks, the National Technical Museum (which operates the carousel), and standard reference works on the Stalin Monument. Where dates are contested — for example the exact sequence of the 1891 exhibition buildings — this guide follows the account published by Prague City Tourism.',
      },
    ],
    faq: [
      {
        question: 'When was Letná Park created?',
        answer: 'The plateau was planted as public green space in the 19th century, on land that had previously been vineyards outside the city walls.',
      },
      {
        question: 'What stood on the Metronome site before?',
        answer: 'The Stalin Monument — a 15.5-metre granite statue unveiled on 1 May 1955 and demolished in late 1962. Only its concrete plinth remains.',
      },
      {
        question: 'What happened at Letná in 1989?',
        answer: 'The plateau hosted large demonstrations during the 1989 protests that led to the Velvet Revolution; see the dedicated guide for the detail.',
      },
    ],
    related: ['stalin-monument', 'velvet-revolution', 'metronome', 'hanavsky-pavilion', 'letna-carousel', 'expo-58'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism — Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilion/' },
    ],
    checked: 'October 2026',
  },

  'stalin-monument': {
    h1: 'The Stalin Monument site on Letná',
    metaTitle: 'Stalin Monument Prague: Letná Site, 1955–1962',
    metaDescription: 'The Stalin Monument on Letná: the 15.5-metre granite statue unveiled in 1955, its demolition in 1962, what survives on the plinth today and how the Metronome replaced it.',
    intro: 'The biggest thing ever built on Letná was not the park. For seven years the plateau carried the world’s largest representation of Stalin — and the site is still readable today, if you know what to look for.',
    sections: [
      {
        heading: 'What was built',
        body: 'The Stalin Monument was a 15.5-metre granite statue by the sculptor Otakar Švec, unveiled on 1 May 1955 after more than five years of work. At the time it was the largest representation of Stalin anywhere in the world, and it stood on a huge concrete pedestal — the base that still exists in Letná Park today.',
      },
      {
        heading: 'Demolition',
        body: 'The statue was demolished in late 1962, in the wave of de-Stalinisation that followed Khrushchev’s secret speech. The demolition was carried out by controlled explosions, and the plinth was left in place — too large and too useful as a platform to remove.',
      },
      {
        heading: 'What survives',
        list: [
          'The huge concrete plinth, now the platform for the Metronome',
          'The scale of the site: the plinth alone explains why the plateau was chosen',
          'The skate area below, which uses the plinth approach as a working spot',
        ],
      },
      {
        heading: 'The Metronome as replacement',
        body: 'In 1991 the Metronome by Vratislav Karel Novák was installed on the plinth — about 25 metres tall with its pendulum, weighing around seven tonnes. Where the monument claimed permanence, the Metronome is explicitly temporary: it keeps time. That contrast is the point of the work, and it is why the site reads as a memorial rather than a leftover.',
      },
    ],
    faq: [
      {
        question: 'When was the Stalin Monument in Prague demolished?',
        answer: 'In late 1962, seven years after its unveiling on 1 May 1955.',
      },
      {
        question: 'How big was the Stalin Monument on Letná?',
        answer: 'The granite statue was 15.5 metres high and was then the world’s largest representation of Stalin.',
      },
      {
        question: 'What is on the Stalin Monument site now?',
        answer: 'The Metronome, a kinetic sculpture installed in 1991 on the surviving concrete plinth.',
      },
    ],
    related: ['metronome', 'history', 'velvet-revolution', 'skateboarding', 'viewpoints'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'October 2026',
  },

  'velvet-revolution': {
    h1: 'Letná and the Velvet Revolution of 1989',
    metaTitle: 'Letná Park & the Velvet Revolution: 1989 Demonstrations',
    metaDescription: 'What happened on Letenská pláň during the 1989 demonstrations that led to the Velvet Revolution, and how the site relates to the events that changed Czechoslovakia.',
    intro: 'The open ground of Letenská pláň was one of the natural assembly points for the mass demonstrations of 1989, the protests that brought down the communist government in Czechoslovakia within a few weeks.\n\nThis page summarises what is documented and points to authoritative sources, rather than repeating the mythology.',
    sections: [
      {
        heading: 'Why the plain was used',
        body: 'Letenská pláň is a large, flat, open area on the edge of the city centre with several transport approaches — exactly what a mass assembly needs. During the November 1989 demonstrations it became one of the gathering points for the crowds that filled central Prague.',
      },
      {
        heading: 'What is well documented',
        list: [
          'Mass demonstrations in Prague through November 1989 led to the end of one-party rule',
          'Letenská pláň was among the open grounds used for assemblies during those weeks',
          'The general strike and the crowds on Letná are part of the standard account of the revolution',
        ],
      },
      {
        heading: 'How to read the site today',
        body: 'There is no single monument on the plain to the 1989 events; the landscape itself is the record. The nearby Metronome, installed in 1991 on the Stalin plinth, is the most direct physical commentary on the period — installed two years after the revolution, deliberately impermanent where the old regime claimed eternity.',
      },
      {
        heading: 'Where to read more',
        body: 'For a serious account, start with the Czech National Museum and the Institute for the Study of Totalitarian Regimes, both of which hold documentation on the 1989 protests. Prague City Tourism’s pages on Letná give the standard short version of the plateau’s modern history.',
      },
    ],
    faq: [
      {
        question: 'What happened at Letná in 1989?',
        answer: 'Letenská pláň was used for assemblies during the November 1989 demonstrations that led to the Velvet Revolution and the end of communist rule.',
      },
      {
        question: 'Is there a monument to the Velvet Revolution at Letná?',
        answer: 'No single monument on the plain marks the 1989 events; the Metronome, installed in 1991 on the Stalin plinth, is the closest physical reference to that period.',
      },
    ],
    related: ['history', 'stalin-monument', 'metronome', 'letenska-plan', 'events'],
    sources: [
      { label: 'Prague City Tourism — Letná (overview)', url: 'https://prague.eu/en' },
    ],
    checked: 'October 2026',
  },

  events: {
    h1: 'Events on Letenská pláň: how to check what is on',
    metaTitle: 'Events on Letenská pláň: How to Check What Is On',
    metaDescription: 'A long-term guide to checking events on Letenská pláň: official listings, the festival area between the Kramář Villa and Hanavský Pavilion, nearest stops and transport impact.',
    intro: 'Letenská pláň is Prague’s main outdoor event ground, and line-ups change weekly. This page is deliberately a long-term query guide rather than a live calendar: it tells you where to check, where the festival area is, and what an event day does to the park.',
    sections: [
      {
        heading: 'Where to check officially',
        list: [
          'Prague City Tourism (prague.eu) — the city’s official events listings',
          'Google Maps — search "Letenská pláň" for the place page and recent updates',
          'The organiser’s own site for any specific festival or concert',
          'PID for transport changes and crowding on event days',
        ],
      },
      {
        heading: 'Where the festival area is',
        body: 'Large events take place on Letenská pláň, the flat open ground adjoining the park. For the main summer festival the fenced area runs between the Kramář Villa and the Hanavský Pavilion. The nearest public transport stops are Chotkovy Sady (trams 2, 12, 18, 20 and 97, about a five-minute walk) and Hradčanská (metro line A, about twelve minutes).',
      },
      {
        heading: 'What an event day does to the park',
        body: 'Sections of the plain close, trams run crowded in both directions, and noise carries across the whole hill — including to the viewpoint, several hundred metres away. The park itself usually stays open, but if you have come for the quiet terrace, check the events situation before travelling.',
      },
      {
        heading: 'Tickets and planning',
        body: 'Most large events are ticketed in advance, and popular festivals sell out months ahead. Buy from the official organiser only, and plan your transport home before the event ends: the tram stops at Letenské náměstí and Chotkovy Sady are the practical exits, and they are busy.',
      },
    ],
    faq: [
      {
        question: 'How do I find out what is on at Letenská pláň?',
        answer: 'Check the Prague City Tourism events listing on prague.eu, the Letenská pláň place page in Google Maps, or the specific organiser’s website.',
      },
      {
        question: 'Where is the festival area on Letná?',
        answer: 'On Letenská pláň, the flat open ground adjoining the park; for the main summer festival the fenced area runs between the Kramář Villa and the Hanavský Pavilion.',
      },
      {
        question: 'Can I still visit Letná Park during an event?',
        answer: 'Usually yes — the park itself stays open — but sections of the plain close, trams are crowded and noise carries across the hill.',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution'],
    sources: [
      { label: 'Letní Letná — practical information (area and stops)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: 'Prague City Tourism', url: 'https://prague.eu/en' },
      { label: 'PID — travel information', url: 'https://pid.cz/en/travel-information/pid-mobile-app/' },
    ],
    checked: 'October 2026',
  },

  'letni-letna': {
    h1: 'Letní Letná: the summer circus and theatre festival on Letná',
    metaTitle: 'Letní Letná Festival Guide: Dates, Venue & Tickets',
    metaDescription: 'A guide to Letní Letná, the international festival of contemporary circus and theatre held each August in Letenské sady: venue, programme, tickets and how to get there.',
    intro: 'Letní Letná ("Summer Letná") is an international festival of contemporary circus and theatre held every August in Letenské sady, between the Kramář Villa and the Hanavský Pavilion. It has been setting the tone for new circus in the Czech Republic for more than two decades.',
    sections: [
      {
        heading: 'The festival',
        body: 'Letní Letná presents international contemporary circus alongside Czech new circus, theatre for children and an accompanying programme, with performances in tents and on open stages across the festival area. The festival runs for about two weeks in August.',
      },
      {
        heading: 'Venue and getting there',
        body: 'The festival takes place in Letenské sady between the Kramář Villa and the Hanavský Pavilion, with the nearest streets Gogolova and Na Baště Sv. Tomáše. The closest stops are Chotkovy Sady (trams 2, 12, 18, 20 and 97 — about a five-minute walk) and Hradčanská (metro line A, about twelve minutes).',
      },
      {
        heading: 'Tickets and planning',
        list: [
          'Tickets for popular performances sell out well in advance — book early',
          'Buy from the official festival site only',
          'Expect crowds, closures and full trams during the festival',
          'Parking is effectively unavailable nearby; use park-and-ride',
        ],
      },
      {
        heading: 'Visiting around the festival',
        body: 'The rest of Letná Park stays open during the festival, and the viewpoint is still walkable — but the atmosphere on the hill is festival atmosphere. If you want the quiet park, come earlier in the day or choose dates outside the festival fortnight.',
      },
    ],
    faq: [
      {
        question: 'When is Letní Letná?',
        answer: 'Every August, for about two weeks. Check the official festival site for the current year’s dates and programme.',
      },
      {
        question: 'Where does Letní Letná take place?',
        answer: 'In Letenské sady, between the Kramář Villa and the Hanavský Pavilion — the festival area on the Letná plateau.',
      },
      {
        question: 'How do I get to Letní Letná?',
        answer: 'Tram to Chotkovy Sady (lines 2, 12, 18, 20, 97) for a five-minute walk, or metro line A to Hradčanská for about twelve minutes.',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here'],
    sources: [
      { label: 'Letní Letná — official site', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná — practical information', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'October 2026',
  },

  seasons: {
    h1: 'Best time to visit Letná Park: a season-by-season guide',
    metaTitle: 'Best Time to Visit Letná Park: Seasons Compared',
    metaDescription: 'When to visit Letná Park: spring and autumn for clear views, summer for long evenings and the beer garden, winter for empty terraces — with weather, light and facility differences.',
    intro: 'Letná works in every season, but it works differently. The park never closes, so the question is not whether you can visit but what you will get: light, crowds, and which facilities are actually open.',
    sections: [
      {
        heading: 'Spring (March–May)',
        body: 'The clearest views of the year and comfortable walking temperatures. The sun sets towards the castle, so the whole ridge works at sunset. The beer garden and carousel open through May — the carousel’s 2026 season starts on 1 May. Expect blossom on the lawns and busy weekend evenings.',
      },
      {
        heading: 'Summer (June–August)',
        body: 'Long evenings and the full beer garden experience, but haze builds on hot afternoons and the sun sets behind the viewpoint. Come late: the terrace is best after 18:00, and the light on the bridges lasts well past 20:00. The Letní Letná festival takes over part of the hill in August.',
      },
      {
        heading: 'Autumn (September–October)',
        body: 'The sweet spot: clear air, golden light, the sun back towards the castle at sunset, and thinner crowds after the summer holidays. The carousel season ends in late September and the beer garden winds down, so check facilities if that matters to you.',
      },
      {
        heading: 'Winter (November–February)',
        body: 'The emptiest terrace in Prague and the best light on crisp days, in exchange for cold wind on the ridge, early sunsets and mostly closed facilities. The park is fully walkable — paths are cleared, though unpaved side paths can be icy. Bring a torch if you stay past dusk.',
      },
      {
        heading: 'Quick comparison',
        list: [
          'Clearest views: spring and autumn',
          'Longest evenings: June and July',
          'Fewest people: winter weekday mornings',
          'Most facilities open: May to September',
          'Best sunset with sun in frame: spring and autumn',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the best month to visit Letná Park?',
        answer: 'May, September or early October — clear air, comfortable temperatures and the sun setting towards the castle.',
      },
      {
        question: 'Is Letná Park worth visiting in winter?',
        answer: 'Yes, for empty terraces and crisp light. Facilities are mostly closed and it gets dark early, so plan a daytime visit.',
      },
      {
        question: 'When is the beer garden at Letná open?',
        answer: 'Broadly spring into early autumn, weather permitting. Check the operator’s site or the signs on the day for exact times.',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography'],
    checked: 'October 2026',
  },

  'prague-parks-comparison': {
    h1: 'Letná, Stromovka or Petřín? Choosing a Prague park',
    metaTitle: 'Letná vs Stromovka vs Petřín: Prague Parks Compared',
    metaDescription: 'Compare Prague’s three central parks — Letná, Stromovka and Petřín — on transport, gradients, views, crowds and suitability for families and photographers.',
    intro: 'Prague has three central green spaces that visitors ask about constantly, and they are not interchangeable. Letná is a ridge with a panorama, Stromovka is a valley park for walking, Petřín is a hill with a tower. Here is how they differ on the dimensions that actually decide a visit.',
    sections: [
      {
        heading: 'Side by side',
        list: [
          'Letná — ridge above the Vltava; free panorama, flat from the tram stop, busiest at sunset',
          'Stromovka — flat valley park; long shaded walks, planetarium, no skyline view',
          'Petřín — wooded hill with the tower and funicular; real climb, paid tower, gardens',
        ],
      },
      {
        heading: 'Transport and gradients',
        body: 'Letná is the easiest of the three on foot: a tram to Letenské náměstí puts you four flat minutes from the viewpoint. Stromovka is completely flat. Petřín involves the steepest gradients and is the only one where a funicular is genuinely useful.',
      },
      {
        heading: 'Views',
        body: 'Letná gives the classic wide panorama of the bridges and the Old Town from a free public terrace. Petřín gives a higher, more wooded view plus the tower’s paid platform. Stromovka gives trees and river rather than a skyline.',
      },
      {
        heading: 'Choosing by visitor',
        list: [
          'First-time visitors wanting the postcard view: Letná',
          'Families with a pushchair: Letná (from the tram) or Stromovka',
          'Photographers at golden hour: Letná',
          'A long, quiet walk: Stromovka',
          'Gardens, the tower and a real climb: Petřín',
        ],
      },
    ],
    faq: [
      {
        question: 'Is Letná better than Petřín?',
        answer: 'For the classic free panorama, yes — Letná’s terrace gives the wider city view with no ticket and no queue. Petřín offers a higher view, gardens and the tower if you want a paid climb.',
      },
      {
        question: 'Is Letná or Stromovka better for a walk?',
        answer: 'Stromovka for a long shaded walk; Letná for a shorter walk with a skyline at the end of it.',
      },
      {
        question: 'Which Prague park is best for sunset?',
        answer: 'Letná — it is one of the few central viewpoints that stays open after dark and it is free.',
      },
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    checked: 'October 2026',
  },

  'where-to-stay': {
    h1: 'Where to stay near Letná Park: areas compared',
    metaTitle: 'Where to Stay Near Letná Park: Best Areas',
    metaDescription: 'Which area to stay in near Letná Park: Letná/Holešovice, Malá Strana, the Old Town and the Metro A corridor — with real trade-offs on distance, hills and noise.',
    intro: 'This guide does not recommend individual hotels — we are an independent site and cannot verify current operators. Instead, here are the four areas that work for a Letná-focused visit, with the trade-offs that matter.',
    sections: [
      {
        heading: 'Letná & Holešovice (Prague 7)',
        body: 'Residential streets a few minutes from the park, with cafés and the tram at Letenské náměstí. Best if Letná is your main reason to visit: you can walk up for sunset and walk back down. The trade-off is that the rest of the centre is a 20–30 minute walk or a short tram ride away.',
        list: [
          'Walk to the park: 5–15 minutes',
          'Hill to climb: none if you use the tram stop',
          'Best for: repeat visitors, photographers, longer stays',
        ],
      },
      {
        heading: 'Malá Strana (Lesser Town)',
        body: 'Below the plateau beside the castle approach — quiet, atmospheric and close to both the castle and the walk up to Letná. Reaching the park means a 15–20 minute uphill walk, which is charming once and tedious daily.',
      },
      {
        heading: 'Old Town (Staré Město)',
        body: 'Everything within walking distance, but the busiest and noisiest option. Two tram stops or a 20–30 minute walk to Letná. Best if this is a short first visit and you want the sights on your doorstep.',
      },
      {
        heading: 'Along the Metro A corridor',
        body: 'Accommodation further out on line A reaches Hradčanská without changes — usually the best value if you are only on the hill for an evening. Add the ten-minute uphill walk from the metro, or change to a tram at Letenské náměstí.',
      },
      {
        heading: 'Noise and event nights',
        body: 'If you stay on the Letná side during a concert or festival on Letenská pláň, you will hear it. Ask about event dates when booking in summer, or choose accommodation a few streets further from the plateau.',
      },
    ],
    faq: [
      {
        question: 'What is the best area to stay near Letná Park?',
        answer: 'Letná and Holešovice (Prague 7) if Letná is the focus; the Old Town or Malá Strana if you want the central sights on your doorstep.',
      },
      {
        question: 'Is it better to stay in Letná or the Old Town?',
        answer: 'Letná is quieter and closer to the park; the Old Town puts every major sight within walking distance. Choose based on whether your trip is about the park or the centre.',
      },
      {
        question: 'Is accommodation near Letná Park noisy?',
        answer: 'It can be during concerts and festivals on Letenská pláň, mostly in summer. Check event dates when booking.',
      },
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    checked: 'October 2026',
  },
};
