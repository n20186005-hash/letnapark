import type { TopicContentMap } from './topics-types';

// English topic guides. Facts are aligned with the sources listed in each entry
// (Prague City Tourism / prague.eu, NTM, NZM, Letenský zámeček, Letní Letná).
export const topicsEn: TopicContentMap = {
  viewpoints: {
    h1: 'Letná Park viewpoints: where to see Prague’s bridges',
    metaTitle: 'Letná Park Viewpoints – Bridge Views, Metronome & Beer Garden',
    metaDescription: 'See several bridges from Hanavský Pavilion or face Čechův most at the Metronome. Plan a westbound walk from the beer garden and know where the path steepens.',
    intro: 'If you have time for one photograph of the bridges in a row, start at the western end near Hanavský Pavilion. For a longer walk, begin by the beer garden in the east and watch the angle change as you follow the river.',
    sections: [
      {
        heading: '1. Beer garden by Letenský zámeček',
        body: 'From Letenské náměstí follow Ovenecká to the museums. The paved rise from Kostelní leads past the carousel. Near the château, look through gaps in the trees for rooftops across the Vltava. The public promenade lets you change position without taking a table.'
      },
      {
        heading: '2. The Metronome and Čechův most',
        body: 'Keep the river on your left. At the former monument base the view lines up with Čechův most straight across the water. Pause below the platform before deciding whether to climb. The last stretch has steps or a very steep ramp.'
      },
      {
        heading: '3. The bridge panorama by Hanavský Pavilion',
        body: 'Continue west towards Hanavský pavilon. Near the public lookout in front of the pavilion, look along the bend of the river rather than straight across. The approach from the Metronome is the steeper side. Steps lead to the building itself.'
      },
      {
        heading: '4. Letenská pláň and the return walk',
        body: 'The open ground near Sparta faces the stadium and works well as a meeting place. Stay on the riverside promenade for bridge photographs. Allow 60–90 minutes from the beer garden to the pavilion with stops, or turn around at the Metronome for a shorter walk.'
      }
    ],
    faq: [
      {
        question: 'Where can I fit several bridges into one picture?',
        answer: 'Use the public lookout by Hanavský Pavilion. Frame the bridges along the river bend before zooming in.'
      },
      {
        question: 'Where can I see Čechův most head-on?',
        answer: 'Stop at the Metronome above the staircase rising from the bridge. The bridge points towards the Old Town.'
      },
      {
        question: 'Do I have to buy a drink for a view?',
        answer: 'No. Use the public promenade near the château or the lookout outside the pavilion. Restaurant seating is separate.'
      },
      {
        question: 'Which stop works for just the pavilion?',
        answer: 'Try Chotkovy sady and enter via Badeniho. Expect uneven asphalt and a slope near the lookout.'
      },
      {
        question: 'Can I skip the raised platform?',
        answer: 'Yes. Take the path behind the base on the side facing Letenská pláň. The later approach to the pavilion still has a slope.'
      },
      {
        question: 'How can I keep the walk short with a pushchair?',
        answer: 'Enter from Korunovační behind the Ministry of the Interior. Pick one stretch of the central promenade and return the same way before the steep western section.'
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
        label: 'Prague City Tourism – Letná without barriers',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – paths and gradients',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google Maps – Letná Park',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'December 2026'
  },

  sunset: {
    h1: 'Sunset at Letná Park: when to come and where to stand',
    metaTitle: 'Letná Park Sunset: Best Spots, Season & Timing Guide',
    metaDescription: 'When and where to watch sunset at Letná Park: how the sun moves through the year, which terrace to choose, what to bring and how to get back down after dark.',
    intro: 'On Letná, decide whether you want the sun itself or the bridges in evening light. The sightline changes as the river bends. For the bridge panorama, start near Hanavský Pavilion while there is still daylight to check the path.',
    sections: [
      {
        heading: 'Which way the sun goes',
        body: 'Around the equinoxes the sun sets near due west. It moves towards the northwest in summer and southwest in winter. Trees, buildings and your position affect when it disappears. A view of the bridges does not guarantee the sun will be in the frame.',
        list: [
          'Near the equinoxes, check the western horizon from your chosen path.',
          'Summer: look for warm light on rooftops across the river.',
          'Winter: choose your exit before daylight fades.',
        ],
      },
      {
        heading: 'Timing your arrival',
        body: 'Check the Prague sunset time for your date, then aim to reach your chosen spot 30–45 minutes earlier. If you plan to walk west from the beer garden, allow another 60–90 minutes for the promenade and photo stops.',
      },
      {
        heading: 'Choose a foreground',
        list: [
          'Bridges in a row: the public lookout outside Hanavský Pavilion.',
          'Roofs between the trees: the promenade beside Letenský zámeček.',
          'Čechův most head-on: the path by the Metronome.',
          'Open sky near the stadium: Letenská pláň, away from the river edge.',
        ],
      },
      {
        heading: 'Getting back after dark',
        body: 'Check the return in PID before dusk. From the pavilion, head towards Badeniho for Chotkovy sady. Near the château, return via Kostelní and Ovenecká to Letenské náměstí. The paved slope can be slippery when wet.',
      },
    ],
    faq: [
      {
        question: 'What time is sunset at Letná Park?',
        answer: 'Look up Prague for your exact date in local time. Allow for an earlier disappearance behind trees and leave time to walk back before dark.',
      },
      {
        question: 'Can you watch the sunset at Letná Park in summer?',
        answer: 'Yes. In summer the sun sets northwest, so a camera aimed across the river may catch reflected light instead of the sun itself.',
      },
      {
        question: 'Is Letná Park safe at night?',
        answer: 'Check the path in daylight. Use lit routes, avoid steep shortcuts and carry a light if you expect to return after dusk.',
      },
      {
        question: 'Do I need a ticket for sunset at Letná?',
        answer: 'No. The park, the paths and all viewpoints are free at any hour.',
      },
      {
        question: 'Can I count on sunset behind Prague Castle?',
        answer: 'No. Check the date and bearing from your exact spot. Even a short walk changes the alignment.',
      },
      {
        question: 'Where should I go for bridge lights?',
        answer: 'Reach the lookout outside Hanavský Pavilion before dusk so you can inspect the sloping return path.',
      },
    ],
    related: ['viewpoints', 'photography', 'at-night', 'seasons', 'getting-here', 'walking-route'],
    sources: [
      { label: 'Prague sunset times and directions', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
  },

  map: {
    h1: 'Letná Park map: entrances, paths and landmarks',
    metaTitle: 'Letná Park Map – Entrances, Metronome & Bridge Views',
    metaDescription: 'Find the beer garden, Metronome and Hanavský Pavilion in walking order. Match each end of Letná Park to a tram stop and spot the steep approaches.',
    intro: 'The Google Maps link below opens Letná Park. For the walk, set each Czech landmark as a separate waypoint. The park pin marks the area, not a specific entrance.',
    sections: [
      {
        heading: 'East to west with the river on your left',
        body: 'Begin at Letenský zámeček beside the beer garden. Follow the promenade towards Pražský metronom above Čechův most. Continue west to Hanavský pavilon for the view along the bridges. Reversing the walk puts the river on your right.'
      },
      {
        heading: 'Three ways onto the plateau',
        list: [
          'East: Letenské náměstí → Ovenecká → museums on Kostelní → short, steep paved approach by the carousel.',
          'Centre: Korunovační → level asphalt path behind the Ministry of the Interior → central paths.',
          'West: Chotkovy sady → Badeniho → western paths. Look out for cracks and a sideways slope.'
        ]
      },
      {
        heading: 'Where the map can mislead',
        body: 'The riverbank and the upper promenade run close together on the map. The stairs facing Čechův most connect two different levels. Even after reaching the park, the Metronome plinth is a separate ascent. The path towards the pavilion also gets steeper near the lookout.'
      },
      {
        heading: 'A meeting point away from the river',
        body: 'Letenská pláň is the open ground opposite the stadium. If meeting there, agree on the Sparta stop and which side of the road to use. For the river panorama, continue into Letenské sady.'
      }
    ],
    faq: [
      {
        question: 'What should I type to find the park?',
        answer: 'Search for Letenské sady in Prague 7. Letenská pláň takes you to the adjoining open ground.'
      },
      {
        question: 'Which landmark marks the beer garden?',
        answer: 'Use Letenský zámeček. From the museums, look for the carousel as you enter the park.'
      },
      {
        question: 'Is the pavilion east of the Metronome?',
        answer: 'It lies to the west. Walk with the Vltava on your left towards Hanavský pavilon.'
      },
      {
        question: 'Which pin helps me avoid the riverside stairs?',
        answer: 'Start at Korunovační and go behind the Ministry of the Interior. Check that the suggested path stays on the plateau.'
      },
      {
        question: 'Where is the toilet on the city walking route?',
        answer: 'The city guide marks a partially accessible toilet at Na Baště near the St Thomas bastion. Check opening before relying on it.'
      },
      {
        question: 'Can I rely on a printed map for tram connections?',
        answer: 'Use the map for paths. For current services, enter the stop name and travel date in PID.'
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
        label: 'PID – journey planner',
        url: 'https://pid.cz/en/'
      },
      {
        label: 'Prague City Tourism – Letná without barriers',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – paths and gradients',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google Maps – Letná Park',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'December 2026'
  },

  'getting-here': {
    h1: 'Getting to Letná Park by tram, metro or on foot',
    metaTitle: 'Letná Park Prague by Tram: Which Stop for Each Entrance?',
    metaDescription: 'Change at Hradčanská for the beer garden, choose Korunovační for a level entrance or approach the bridge viewpoint from Chotkovy sady.',
    intro: 'Choose your first stop in the park before looking up a tram. A pin on the riverbank can put you directly below your destination with a long staircase still to climb.',
    sections: [
      {
        heading: 'From metro A at Hradčanská',
        body: 'Look for a tram towards Sparta and Letenské náměstí. Read the stop list for your particular departure before boarding. For a connection from a bus or train, enter the final tram stop in PID so the planner includes the transfer.'
      },
      {
        heading: 'Beer garden or stadium?',
        body: 'For the beer garden, leave the tram at Letenské náměstí. Take Ovenecká towards the museums, cross Kostelní and climb the short paved slope near the carousel. Continue towards Letenský zámeček. For a meeting on Letenská pláň opposite the stadium, use Sparta instead.'
      },
      {
        heading: 'A gentler way into the park',
        body: 'At Korunovační on Milady Horákové, take the level asphalt path behind the Ministry of the Interior. It leads into the central park. This is a useful alternative to pushing a buggy uphill from the museums.'
      },
      {
        heading: 'Walking in from the river or the west',
        body: 'From the Old Town, Čechův most lines up with the Metronome stairs. If you want to start near Hanavský Pavilion, look up Chotkovy sady separately. Enter via Badeniho. The first stretch has little elevation change, but the approach to the pavilion slopes.'
      }
    ],
    faq: [
      {
        question: 'Which stop should I enter for the beer garden?',
        answer: 'Use Letenské náměstí for the tram and Letenský zámeček for the walk. The two names refer to different places.'
      },
      {
        question: 'Does the metro stop inside the park?',
        answer: 'No. At Hradčanská on line A, change to a tram for the side of the park you need.'
      },
      {
        question: 'Can I keep the same tram plan during a diversion?',
        answer: 'Check PID for your travel date and departure time. Confirm the boarding stop as well as the destination, since a diversion can change either.'
      },
      {
        question: 'Is a low-floor tram enough for wheelchair access?',
        answer: 'Check access to both platforms in your direction as well. For a level path into the park, look at Korunovační first.'
      },
      {
        question: 'Can I finish at a different stop?',
        answer: 'Yes. After walking west past the Metronome to the pavilion, check departures from Chotkovy sady before heading towards Badeniho.'
      },
      {
        question: 'Can I follow the riverside cycle route straight up to the lookout?',
        answer: 'The river route runs below the park. The direct approach at Čechův most has stairs. Plan a separate cycling route to the plateau in advance.'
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
        label: 'PID – journey planner',
        url: 'https://pid.cz/en/'
      },
      {
        label: 'Prague City Tourism – Letná without barriers',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – paths and gradients',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google Maps – Letná Park',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'December 2026'
  },

  parking: {
    "h1": "Parking near Letná Park: zones, car parks and park-and-ride",
    "metaTitle": "Parking near Letná Park: Zones, Car Parks & Park+Ride",
    "metaDescription": "Where to park near Letná Park in Prague: resident blue zones, the paid car parks that fill first, park-and-ride options, event-day closures and how to check current tariffs officially.",
    "intro": "If you need to drive, check Garáže Letná on Milady Horákové before setting out. For a longer stay, compare the drive into Prague with a metro transfer from P+R Letňany.",
    "sections": [
      {
        "heading": "Street parking: what the zones mean",
        "body": "Read the sign for your specific stretch of street. In a blue zone visitors can pay online for a short stay of up to three hours. Check the local limit and enter the correct licence plate and zone code."
      },
      {
        "heading": "Paid car parks",
        "body": "Approach Garáže Letná from Milady Horákové opposite U Sparty. Check the rate and any entry restrictions at the ramp before driving in."
      },
      {
        "heading": "From P+R Letňany by metro",
        "body": "Take metro C from Letňany to Vltavská. Use PID to choose a connecting tram towards Letenské náměstí for the museums or Sparta for the plain."
      },
      {
        "heading": "How to check tariffs officially",
        "body": "Compare the price for your whole stay, including the return tram journey. Check the parking operator’s conditions for leaving the car overnight."
      },
      {
        "heading": "Event days",
        "body": "Large events on Letenská pláň bring temporary closures and traffic controls around the plateau. On those days treat parking as unavailable nearby, use park-and-ride, and expect trams to be crowded in both directions."
      }
    ],
    "faq": [
      {
        "question": "Is street parking free on Sundays?",
        "answer": "Check the operating hours on the sign for your block. A weekend alone does not establish that parking is free."
      },
      {
        "question": "Can I use a parking disc in a blue zone?",
        "answer": "A disc does not pay for parking. Visitors need online payment during regulated hours and must respect the posted limit."
      },
      {
        "question": "Which destination should I put in the satnav?",
        "answer": "Search for Garáže Letná. A park pin can send you towards a pedestrian path instead of the vehicle entrance."
      },
      {
        "question": "Is Letňany within walking distance of Letná?",
        "answer": "They are different districts. Allow for metro C to Vltavská and an onward tram."
      },
      {
        "question": "Where can I leave the car for a half day?",
        "answer": "Compare a garage with a P+R site. A four-hour visit exceeds the blue-zone visitor limit during regulated hours."
      },
      {
        "question": "What changes on match days?",
        "answer": "Check road restrictions around the stadium and the return journey in PID. Allow for queues after the match."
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
    "checked": "December 2026"
  },

  'letenska-plan': {
    h1: 'Letenská pláň: what the flat plain next to Letná Park is used for',
    metaTitle: 'Letenská pláň Explained: Letná Park vs the Open Plain',
    metaDescription: 'What Letenská pláň is and how it differs from Letenské sady: the flat open ground used for sport, markets and open-air concerts, and how the two areas connect on foot.',
    intro: 'Letenská pláň is the open ground opposite the stadium. Letenské sady is the park along the river. For a meeting, agree on a landmark before choosing a tram stop.',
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
          'Open space for sport, with a separate skate spot by the Metronome towards the river',
          'Everyday use: dog walking, kites, running, informal football',
        ],
      },
      {
        heading: 'How the two connect',
        body: 'From Sparta head onto the open ground opposite the stadium. Continue towards the river for the paths behind the Metronome. The upper platform has its own stairs or very steep ramp.',
      },
      {
        heading: 'What to expect on event days',
        body: 'Sections of the plain close, trams run crowded, and noise carries across the whole hill. If you have come for the quiet viewpoint, check the events situation before travelling — the park itself usually stays open, but the atmosphere does not.',
      },
    ],
    faq: [
      {
        question: 'Is Letenská pláň the same as Letná Park?',
        answer: 'They are adjacent. The plain is by the stadium, while the park promenade overlooks the river.',
      },
      {
        question: 'Why is Letenská pláň famous?',
        answer: 'Large gatherings, including the demonstrations of November 1989, took place here. The former Stalin Monument stood on the plinth now occupied by the Metronome.',
      },
      {
        question: 'Where exactly is Letenská pláň?',
        answer: 'In Prague 7 opposite the stadium by the Sparta stop. For a river view continue into Letenské sady.',
      },
      {
        question: 'Which stop is best for a stadium meeting?',
        answer: 'Use Sparta and agree on the side of the road.',
      },
      {
        question: 'Where are the river views from the plain?',
        answer: 'Head towards the Metronome and continue to the riverside promenade.',
      },
      {
        question: 'Is every festival entrance by Sparta?',
        answer: 'No. Check the gate on your ticket, especially for events near Hanavský Pavilion.',
      },
    ],
    related: ['metronome', 'events', 'letni-letna', 'skateboarding', 'parking', 'viewpoints', 'map'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Letní Letná — practical information (festival area and stops)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'December 2026',
  },

  'beer-garden': {
    h1: 'Letná Beer Garden: the terrace with the Prague panorama',
    metaTitle: 'Letná Beer Garden – Tram Stop, Cash Payment and River Views',
    metaDescription: 'Reach Letná Beer Garden from the tram, check cash payment and opening before you go, and find the riverside promenade if the tables are full.',
    intro: 'The beer garden is beside Letenský zámeček at the eastern end of the park. Choose it for a seat under the trees and glimpses of the roofs across the river. For the row of bridges, continue west beyond the Metronome.',
    sections: [
      {
        heading: 'Where it is and what you get',
        body: 'Use Letenský zámeček, Letenské sady 341, as your walking destination. The outdoor tables and the ground-floor restaurant are separate. You can also follow the public promenade without ordering.',
        list: [
          'From Letenské náměstí follow Ovenecká past the museums and climb the short paved slope from Kostelní by the carousel.',
          'Ground floor of the château is partially accessible; upper floors by stairs only',
          'Children’s playground next to the terrace',
        ],
      },
      {
        heading: 'Opening and season',
        body: 'Check the operator’s beer garden page for current service before making a special trip. The park can be open when the outdoor counter is closed. Restaurant hours do not establish when the garden serves drinks.',
      },
      {
        heading: 'Practical tips',
        list: [
          'Seats with the best view go first on warm weekends — arrive before sunset',
          'Bring cash. The operator lists cash-only payment in the beer garden.',
          'Tables are shared on busy evenings; it is a beer garden, not a restaurant',
          'Take your rubbish to the bins provided — the lawns are the local living room',
        ],
      },
      {
        heading: 'Alternatives nearby',
        body: 'If the tables are full, walk along the public path with the river on your left. Stop at the Metronome for Čechův most or continue to Hanavský Pavilion for the bridge panorama. The last approach is steep.',
      },
    ],
    faq: [
      {
        question: 'Where is the Letná Park beer garden?',
        answer: 'At Letenský zámeček, on the eastern side of the park. From the tram at Letenské náměstí walk towards the museums on Ovenecká.',
      },
      {
        question: 'Is the Letná beer garden open in winter?',
        answer: 'Check the operator for the day you plan to visit. If the counter is closed, the adjacent public path still gives a river view.',
      },
      {
        question: 'Does the Letná beer garden cost anything to enter?',
        answer: 'No. Entry is free and you pay only for what you order at the counter.',
      },
      {
        question: 'Can I pay by card outside?',
        answer: 'The operator specifies cash only for the beer garden. Bring cash before joining the queue.',
      },
      {
        question: 'Can I see the river without a table?',
        answer: 'Yes. Use the public promenade beside the garden and look through the trees.',
      },
      {
        question: 'How can I avoid the climb by the carousel?',
        answer: 'Enter from Korunovační behind the ministry and approach the château from the central paths.',
      },
    ],
    related: ['viewpoints', 'sunset', 'letensky-chateau', 'opening-hours-fees', 'facilities', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Letenský zámeček – beer garden', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček — operator site', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'December 2026',
  },

  metronome: {
    h1: 'The Prague Metronome on Letná: history and what it is now',
    metaTitle: 'Prague Metronome (Letná): History, Size & How to Visit',
    metaDescription: 'The Metronome on Letná Park: the 1991 kinetic sculpture standing on the Stalin Monument plinth, its measurements, the skate area below, and how to reach the platform.',
    intro: 'The Prague Metronome stands on the former Stalin Monument plinth above Čechův most. From the park path you can see the bridge straight ahead. Going up to the pendulum is a separate climb.',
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
          'From the river at Čechův most, expect a long staircase. From Korunovační the level path behind the Ministry of the Interior brings you into the park.',
          'The area below is a working skate spot, so expect boards, bikes and spectators',
          'The upper platform has steps or a very steep ramp. To bypass it, follow the path behind the plinth on the Letenská pláň side.',
          'For a line of bridges, continue west towards Hanavský Pavilion. The path steepens near the lookout.',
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
      {
        question: 'Which bridge faces the Metronome?',
        answer: 'Čechův most. The staircase connects the riverbank with the park above it.',
      },
      {
        question: 'How can I avoid the river stairs?',
        answer: 'Start on the plateau at Korunovační and follow the asphalt path behind the ministry towards the park.',
      },
      {
        question: 'Which way is the pavilion from here?',
        answer: 'Head west with the river on your left. Expect a steep section before the lookout.',
      },
    ],
    related: ['stalin-monument', 'viewpoints', 'skateboarding', 'history', 'sunset', 'accessibility', 'map'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism — Letná (overview)', url: 'https://prague.eu/en' },
    ],
    checked: 'December 2026',
  },

  'hanavsky-pavilion': {
    h1: 'Hanavský Pavilion: the cast-iron lookout on Letná',
    metaTitle: 'Hanavský Pavilion Letná: History, Terrace & Access',
    metaDescription: 'The Hanavský Pavilion on Letná Park: an 1891 cast-iron exhibition hall, the terrace in front of it, how steep the approaches are, and what access to expect.',
    intro: 'Hanavský Pavilion stands west of the Metronome. The public lookout in front gives a view along the bend of the Vltava, with several bridges lined up. You can take the photograph without going inside.',
    sections: [
      {
        heading: 'The building',
        body: 'The pavilion was created as an exhibition and promotional pavilion by the Komárov Ironworks for the Prague Jubilee Territorial Exhibition of 1891. It was historically the first Prague structure built of cast iron and concrete, and its ornate Neo-Baroque shapes are deliberately exotic for an industrial product. It stands on an outcrop on the Letná Plain, a little apart from the main promenade.',
      },
      {
        heading: 'The terrace',
        body: 'Look along the river rather than straight across. Start wide to find the bridges between the trees, then tighten the frame. If you want a single bridge head-on, walk east to the Metronome above Čechův most.',
      },
      {
        heading: 'Getting there and gradients',
        list: [
          'The approach from the Metronome is the steeper one, almost twice the gradient of the opposite approach.',
          'From Chotkovy sady enter via Badeniho. The initial stretch has little elevation change but cracked asphalt and a cross slope. Even the gentler approach near the pavilion reaches about 6%.',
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
        answer: 'The building has steps. The outside lookout also requires a slope. If steep grades are a barrier, use the central promenade from Korunovační and turn back before the pavilion.',
      },
      {
        question: 'What name should I use on a Czech map?',
        answer: 'Search for Hanavský pavilon in Prague 7. The bridge lookout is outside the building.',
      },
      {
        question: 'Which tram stop serves the western approach?',
        answer: 'Use Chotkovy sady and walk in from Badeniho. Check the return departure separately.',
      },
      {
        question: 'Can I walk from here to the beer garden?',
        answer: 'Yes. Go east past the Metronome with the river on your right. Allow for the slope near the pavilion.',
      },
    ],
    related: ['viewpoints', 'photography', 'metronome', 'accessibility', 'history', 'map'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
      { label: 'Prague City Tourism — Hanavský Pavilion', url: 'https://prague.eu/en/objevujte/hanavsky-pavilion-hanavsky-pavilon/' },
    ],
    checked: 'December 2026',
  },

  'walking-route': {
    h1: 'Walking through Letná Park from the beer garden to the bridges',
    metaTitle: 'Letná Park Walk – Beer Garden, Metronome and Bridge Views',
    metaDescription: 'Follow the river west from Letenský zámeček to Hanavský Pavilion. Allow 60–90 minutes with stops, or turn back at the Metronome to shorten the walk.',
    intro: 'Walk with the Vltava on your left from the beer garden to the pavilion. You can finish at Chotkovy sady or retrace your steps. Choose your exit before setting out, especially if you need to avoid steep paths.',
    sections: [
      {
        heading: 'The route, step by step',
        list: [
          'Leave the tram at Letenské náměstí and follow Ovenecká to the museums.',
          'Cross Kostelní and climb the short paved slope beside the carousel.',
          'At Letenský zámeček look across the river through the trees by the beer garden.',
          'Follow the upper promenade west to the Metronome facing Čechův most.',
          'Skip the steep ramp and stairs by passing behind the plinth on the side facing the plain.',
          'Continue west towards Hanavský pavilon. Check the slope before you commit to the last stretch.',
          'Look along the river from the public path in front of the pavilion for the line of bridges.',
          'Follow Badeniho to Chotkovy sady for a tram, or turn back with the river on your right.',
        ],
      },
      {
        heading: 'Time and effort',
        body: 'Set aside 60–90 minutes from the beer garden to the pavilion with photo stops. Add time for the approach from the tram, the return walk and any visit inside a museum.',
      },
      {
        heading: 'Shortened versions',
        list: [
          'One view: enter via Badeniho for the pavilion, allowing for the final slope.',
          'Short outing: turn back at the Metronome before the steep approach to the pavilion.',
          'Half day: add the National Technical Museum on Kostelní street and the carousel',
        ],
      },
      {
        heading: 'Surfaces and weather',
        body: 'Main paths include asphalt and mosaic paving. After rain, watch for slippery paving on the slope from Kostelní and avoid muddy shortcuts. Check surface conditions before descending towards the river.',
      },
    ],
    faq: [
      {
        question: 'How long is the Letná Park walking route?',
        answer: 'Allow 60–90 minutes for the one-way promenade with stops. Returning on foot adds a second leg.',
      },
      {
        question: 'Is the Letná Park walk difficult?',
        answer: 'The middle section is gentler. Watch for the climb by the museums and the steeper path approaching the pavilion from the Metronome.',
      },
      {
        question: 'Can I do Letná Park with a pushchair?',
        answer: 'Start at Korunovační and follow the level asphalt path behind the Ministry of the Interior. Use the central promenade and return the same way.',
      },
      {
        question: 'Where do I start the riverside walk?',
        answer: 'Set Letenský zámeček as your first waypoint. From there the river stays on your left as you head west.',
      },
      {
        question: 'Do I need to climb the plinth?',
        answer: 'No. Pass behind it on the side facing the plain and rejoin the westbound path.',
      },
      {
        question: 'Where can I finish without backtracking?',
        answer: 'From the pavilion take the Badeniho exit and check trams at Chotkovy sady.',
      },
    ],
    related: ['map', 'running', 'accessibility', 'half-day-itinerary', 'to-prague-castle', 'to-stromovka', 'viewpoints'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
  },

  'from-old-town': {
    h1: 'From the Old Town to Letná Park on foot',
    metaTitle: 'Old Town to Letná Park: Walking Route & Transport Options',
    metaDescription: 'How to get from Prague’s Old Town to Letná Park: the walking route across the river and up, how long it takes, and the faster tram and metro alternatives.',
    intro: 'From Old Town Square, the direct walk to the Metronome crosses Čechův most and climbs a long staircase. For an easier arrival take public transport to the plateau.',
    sections: [
      {
        heading: 'The walking route',
        body: 'From Old Town Square walk along Pařížská and cross Čechův most. The stairs straight ahead lead up to the Metronome area. At park level, go west for Hanavský Pavilion or east for the beer garden.',
        list: [
          'Start: Old Town Square, via Pařížská',
          'Time: 20–30 minutes at a normal pace, more with stops',
          'Climb: about 40 m from the river to the terrace',
          'Surface: city streets and steps — comfortable shoes, not heels',
        ],
      },
      {
        heading: 'Transport alternatives',
        body: 'From Staroměstská or Můstek take metro A to Hradčanská. Check PID for an onward tram towards Sparta and Korunovační to avoid the river stairs.',
      },
      {
        heading: 'Timing the walk',
        body: 'Walk the stairs in daylight if possible. Before sunset, decide whether to stay at the Metronome or continue west to the bridge lookout.',
      },
      {
        heading: 'Combining it with the castle',
        body: 'Prague Castle and Letná are on the same bank. From the western end of the park, use the footbridge towards Chotkovy sady without recrossing the Vltava.',
      },
    ],
    faq: [
      {
        question: 'How long should I allow from Old Town Square?',
        answer: 'Allow roughly 20–30 minutes from Old Town Square via Čechův most, longer for the stairs or photo stops.',
      },
      {
        question: 'How can I combine metro and tram from the Old Town?',
        answer: 'Take metro A to Hradčanská, then a tram to Korunovační for the central paths or Letenské náměstí for the museums.',
      },
      {
        question: 'Can I walk from Charles Bridge to Letná Park?',
        answer: 'Yes. Cross Charles Bridge, continue through Malá Strana and climb north-east to the plateau — allow about 30 minutes.',
      },
      {
        question: 'Which bridge leads to the stairs?',
        answer: 'From Pařížská cross Čechův most to the stairs below the Metronome.',
      },
      {
        question: 'Where do I go at the top for multiple bridges?',
        answer: 'Walk west to Hanavský Pavilion and expect a slope before the lookout.',
      },
      {
        question: 'Can I return without descending the staircase?',
        answer: 'Yes. Check a tram connection from Korunovační back towards the centre.',
      },
    ],
    related: ['getting-here', 'lesser-town-walk', 'to-prague-castle', 'walking-route', 'map'],
    sources: [
      { label: 'Prague City Tourism – Chotek Gardens', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'PID — journey planner', url: 'https://pid.cz/en/' },
      { label: 'Prague City Tourism — Charles Bridge', url: 'https://prague.eu/en/objevujte/charles-bridge-karluv-most/' },
    ],
    checked: 'December 2026',
  },

  accessibility: {
    h1: 'Letná Park with a wheelchair or pushchair',
    metaTitle: 'Letná Park Accessibility – Level Entrance, Slopes & Toilets',
    metaDescription: 'Follow the level path from Korunovační, bypass the Metronome platform and check the slopes near the museums and Hanavský Pavilion before you set out.',
    intro: 'For a short visit with the least climbing, start at Korunovační, stay on the central asphalt paths and return the way you came. The city’s longer museum walk has a different entrance and includes a climb.',
    sections: [
      {
        heading: 'A short out-and-back from Korunovační',
        body: 'From Milady Horákové follow the level asphalt path behind the Ministry of the Interior. At the central promenade, choose a bench as a meeting point. To avoid the slopes by the Metronome, take the path behind its base on the Letenská pláň side. Turn back before the descent to the river.'
      },
      {
        heading: 'The museum route and the climb on Kostelní',
        body: 'Prague City Tourism describes a 2.9 km walk from Letenské náměstí via Ovenecká and the museums. It gives about 6% for 20 m opposite the technical museum. The Přes bariéry survey reports a paved approach here at 15% for about 30 m. These figures may describe different stretches. If you need a reliably gentle grade, use the central entrance instead.'
      },
      {
        heading: 'The plinth and the pavilion are separate climbs',
        body: 'The promenade passes below the Metronome. Reaching the top requires stairs or a very steep ramp. Farther west, the path from the Metronome to Hanavský Pavilion is almost twice as steep as the roughly 6% approach on the other side. You can skip this detour. There are additional steps into the building.'
      },
      {
        heading: 'Surface and transport checks',
        body: 'From Chotkovy sady via Badeniho there is little initial climbing, but cracked asphalt and a cross slope can make steering difficult. Before choosing a stop, check low-floor departures and access to both platforms in PID. Look up the return direction separately.'
      }
    ],
    faq: [
      {
        question: 'Which entrance avoids the museum hill?',
        answer: 'Choose Korunovační on Milady Horákové. The asphalt path behind the ministry reaches the middle of the park on level ground.'
      },
      {
        question: 'Is the full 2.9 km route necessary?',
        answer: 'No. Pick a short section of the central promenade and retrace it. Save enough energy for the return to the tram.'
      },
      {
        question: 'Does the path below the Metronome reach the top?',
        answer: 'No. Stay below the plinth if steps or a steep ramp are a barrier. Pass behind it to continue along the plateau.'
      },
      {
        question: 'Can I reach the bridge lookout without entering the restaurant?',
        answer: 'The lookout is outside Hanavský Pavilion. The approach still slopes, even if you skip the steps into the restaurant.'
      },
      {
        question: 'Where is there a partially accessible toilet?',
        answer: 'The city guide lists Na Baště near the St Thomas bastion. There are gaps between paving stones on the approach. Check opening and whether the cubicle suits your needs before relying on it.'
      },
      {
        question: 'Is the riverbank a good return route with wheels?',
        answer: 'Avoid the steep paths and stairs towards Štefánikův most. Return on the upper paths to your chosen tram stop instead.'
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
        label: 'PID – journey planner',
        url: 'https://pid.cz/en/'
      },
      {
        label: 'Prague City Tourism – Letná without barriers',
        url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/'
      },
      {
        label: 'Přes bariéry – paths and gradients',
        url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady'
      },
      {
        label: 'Google Maps – Letná Park',
        url: 'https://maps.app.goo.gl/ZbALGJAhPn7YohZaA'
      }
    ],
    checked: 'December 2026'
  },

  'opening-hours-fees': {
    h1: 'Letná Park opening hours and fees, separated by facility',
    metaTitle: 'Letná Park Opening Hours & Entrance Fees (2026)',
    metaDescription: 'Public paths and lookouts are free. Check the beer garden, museum and carousel schedules separately before planning your day.',
    intro: 'Letná is not one venue with one opening time, and that is the single most useful thing to understand before you visit. The park itself never closes and never charges; the things on and around it each have their own operator, hours and tariffs.',
    sections: [
      {
        heading: 'The park and the viewpoints',
        body: 'Letenské sady and Letenská pláň are public municipal green space: open 24 hours a day, every day, year-round, free of charge. There is no gate, no closing time and no admission fee for the terrace, the promenades or the open plain.',
      },
      {
        heading: 'Things that do have hours and prices',
        list: [
          'Beer garden by Letenský zámeček: pay for orders in cash. Check outdoor service with the operator.',
          'Letná Carousel — operates in season (2026: 1 May to 28 September) on Fridays, Saturdays, Sundays and public holidays; one ride 120 CZK, tickets on the spot only',
          'National Technical Museum — ticketed, typically closed Mondays; check ntm.cz for current hours',
          'National Museum of Agriculture — ticketed, check nzm.cz',
          'Expo 58 ART – check public exhibition dates',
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
        answer: 'The public promenade is free. Pay for orders at the beer garden and check ticket prices separately for rides, museums and events.',
      },
      {
        question: 'When is the Letná Carousel open?',
        answer: 'In the 2026 season, from 1 May to 28 September, on Fridays, Saturdays, Sundays and public holidays. One ride costs 120 CZK, bought on the spot.',
      },
      {
        question: 'Is anything at Letná open at night?',
        answer: 'Yes, the outdoor paths remain open. Check return transport and do not count on refreshments being available late.',
      },
      {
        question: 'Can I pay by card in the beer garden?',
        answer: 'The outdoor operator specifies cash only.',
      },
      {
        question: 'Can an event change my access?',
        answer: 'Yes. Follow posted diversions around fenced areas on the plain.',
      },
    ],
    related: ['beer-garden', 'letna-carousel', 'national-technical-museum', 'facilities', 'events', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček – beer garden', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'NTM — The Letná Carousel (hours and tickets)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'NTM — opening hours', url: 'https://www.ntm.cz/' },
    ],
    checked: 'December 2026',
  },

  facilities: {
    "h1": "Letná Park facilities: toilets, water, playgrounds and bins",
    "metaTitle": "Letná Park Facilities: Toilets, Water, Playgrounds & Bins",
    "metaDescription": "Where the toilets, playgrounds, refreshment points and bins are around Letná Park, what is seasonal, and what to bring with you.",
    "intro": "Letná is a city park, not a managed attraction, so facilities are limited and partly seasonal. The honest summary: there are toilets and refreshment at a couple of points, a good playground, and not much else — plan to carry water and take your rubbish with you.",
    "sections": [
      {
        "heading": "Toilets",
        "body": "The public toilet at the Na Baště refreshment house, near the bastion of St Thomas, is partially accessible (cabin about 157 cm wide, with folding and fixed grab rails). The beer garden and château restaurant have their own customer facilities. Do not count on toilets elsewhere on the plateau, especially in winter."
      },
      {
        "heading": "Drinking water",
        "body": "Carry drinking water. If you need a refill, ask at an open refreshment stand before heading out along the ridge."
      },
      {
        "heading": "Playgrounds",
        "body": "There is a large, imaginative playground near the crossroads by the bastion of St Thomas, along the straight asphalt roadway — a welcome stop for families walking the barrier-free route. A smaller playground sits next to the beer garden around Letná Château."
      },
      {
        "heading": "Refreshment and bins",
        "list": [
          "Na Baště — refreshment house with an outdoor terrace near the St Thomas bastion",
          "Beer garden and château restaurant at the eastern end of the park",
          "Kiosks along the main promenade, mostly seasonal",
          "Bins are provided at the busy points; at quiet times, carry your rubbish out"
        ]
      },
      {
        "heading": "What to bring",
        "body": "Water, a layer for the wind on the ridge, and a small bag for rubbish. In winter, a torch — lighting along the allées is moderate rather than bright, and the park is genuinely dark in the side paths."
      }
    ],
    "faq": [
      {
        "question": "Are there toilets at Letná Park?",
        "answer": "Yes — the public toilet at Na Baště near the bastion of St Thomas is partially accessible, and the beer garden and château restaurant have customer facilities."
      },
      {
        "question": "Is there drinking water at Letná Park?",
        "answer": "Bring your own water, especially in summer. Ask at an open kiosk before counting on a refill."
      },
      {
        "question": "Is there a playground at Letná Park?",
        "answer": "Yes. A large playground sits near the bastion of St Thomas, and a smaller one next to the beer garden around Letná Château."
      },
      {
        "question": "Will a wheelchair fit at Na Baště?",
        "answer": "The toilet cubicle is about 157 cm wide and has grab rails. The approach includes uneven paving. Check turning space and current access before relying on it."
      },
      {
        "question": "Can I buy food in winter?",
        "answer": "Seasonal kiosks may be closed. Pick up snacks near Letenské náměstí before going into the park."
      },
      {
        "question": "What should I do with picnic waste?",
        "answer": "Use a bin with room to spare. Carry leftovers and packaging out if bins are full so animals cannot reach them."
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
        "label": "Prague City Tourism — Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      }
    ],
    "checked": "December 2026"
  },

  'with-kids': {
    h1: 'Letná Park with kids: playgrounds, pushchairs and pacing',
    metaTitle: 'Letná Park with Kids: Playgrounds, Pushchairs & Tips',
    metaDescription: 'Visiting Letná Park with children: the two playgrounds, the pushchair-friendly route, the carousel, toilets, and how to pace a family afternoon.',
    intro: 'For a family outing, choose between the carousel near the museums and a gentler approach to the central paths from Korunovační. With a pushchair you can skip the raised platform at the Metronome.',
    sections: [
      {
        heading: 'A walk with two playground options',
        body: 'For the carousel and playground by Letenský zámeček, approach via Ovenecká and Kostelní. With a pushchair, consider the central entrance at Korunovační and a shorter outing towards the playground near Na Baště.',
        list: [
          'Pick one playground if you need to return before nap time.',
          'Allow extra time on uneven paving and slopes.',
          'Toilets: at Na Baště (partially accessible) and the château restaurant',
        ],
      },
      {
        heading: 'Pushchair-friendly and not',
        body: 'From Korunovační follow the level asphalt path behind the Ministry of the Interior. The museum entrance on Kostelní has a short, steep rise. Stay behind the Metronome base to avoid its stairs and ramp.',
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
        answer: 'Yes. Choose the château playground for the carousel or the Na Baště side for a shorter outing from the central paths.',
      },
      {
        question: 'Can I take a pushchair to the Letná viewpoint?',
        answer: 'Use the central paths from Korunovační and turn back before the steep stretch towards the pavilion. The high Metronome platform is optional.',
      },
      {
        question: 'When is the Letná Carousel open?',
        answer: 'In the 2026 season from 1 May to 28 September, on Fridays, Saturdays, Sundays and public holidays; 120 CZK per ride, paid on the spot.',
      },
      {
        question: 'Which playground pairs with the carousel?',
        answer: 'Use the one by Letenský zámeček at the eastern end.',
      },
      {
        question: 'Where can we plan a toilet break?',
        answer: 'Check Na Baště near the St Thomas bastion before relying on it.',
      },
      {
        question: 'Can children watch skaters from the path?',
        answer: 'Stay at the edge with children and leave the run-up and landing clear.',
      },
    ],
    related: ['facilities', 'accessibility', 'letna-carousel', 'picnic', 'map'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM — The Letná Carousel', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'December 2026',
  },

  picnic: {
    "h1": "Picnic at Letná Park: where to spread out and what to know",
    "metaTitle": "Picnic at Letná Park: Best Lawns, Rules & Supplies",
    "metaDescription": "Picnic lawns at Letná, where to pick up food, how to find shade and what Prague 7 says about grilling.",
    "intro": "Picnicking on the grass is what Letná is for, at least as far as Praguers are concerned. On a warm evening the lawns fill with blankets, and nobody minds as long as you follow the basic rules.\n\nThis page covers where to sit, what is actually allowed, and how to do it without becoming the person everyone complains about.",
    "sections": [
      {
        "heading": "Where to spread out",
        "list": [
          "The lawns around the promenade in the middle of the park — closest to the viewpoint wall",
          "The open grass of Letenská pláň — more space, more wind, fewer people on weekdays",
          "The terraced area around Letná Château — near the playground and the beer garden",
          "Avoid the sports fields and the skate area below the Metronome"
        ]
      },
      {
        "heading": "Rules and etiquette",
        "body": "Letná is municipal green space, so normal park rules apply: no barbecues or open fire, no glass on the lawns where signs ask otherwise, dogs on leads where required, and no damage to the trees and lawns. Keep music personal — the whole hill can hear you. The local habit is to take every piece of rubbish home or to the nearest bin."
      },
      {
        "heading": "Supplies",
        "body": "Pick up food around Letenské náměstí before heading down Ovenecká. Bring water even if you plan to visit a kiosk."
      },
      {
        "heading": "Timing",
        "body": "Choose your patch while there is daylight to see the ground. Before sunset, pack up in time to walk back to the main paths."
      }
    ],
    "faq": [
      {
        "question": "Can you have a picnic at Letná Park?",
        "answer": "Yes — picnicking on the lawns is one of the main uses of the park. Just no barbecues or open fire, and take your rubbish with you."
      },
      {
        "question": "Where is the best picnic spot at Letná?",
        "answer": "The lawns along the middle promenade for the view, or the open grass of Letenská pláň if you want more space and fewer people."
      },
      {
        "question": "Are there shops near Letná Park for picnic supplies?",
        "answer": "Buy food near Letenské náměstí before walking into the park. Carry enough water for the walk back."
      },
      {
        "question": "Can I use a disposable grill?",
        "answer": "Prague 7 does not allow grilling in Letenské sady. Bring food you can serve cold."
      },
      {
        "question": "Where should I sit on a hot day?",
        "answer": "Look along the tree-lined avenues for shade on the grass. The open plain offers little shelter at midday."
      },
      {
        "question": "Do I need a blanket?",
        "answer": "Bring one if you need a guaranteed seat. Tables and benches are shared and may already be occupied."
      }
    ],
    "related": [
      "facilities",
      "with-kids",
      "viewpoints",
      "seasons",
      "letenska-plan"
    ],
    "checked": "December 2026",
    "sources": [
      {
        "label": "Praha 7 – Pořádání pikniků",
        "url": "https://www.praha7.cz/potrebuji-zaridit/poradani-akci/poradani-pikniku/"
      }
    ]
  },

  running: {
    h1: 'Running at Letná Park: routes, surfaces and gradients',
    metaTitle: 'Running at Letná Park – Routes, Surfaces and Hills',
    metaDescription: 'Plan a run on the central promenade, find the level entrance at Korunovační and decide whether to add the hill near Hanavský Pavilion.',
    intro: 'Start at Korunovační for an easy run along the central paths. For more climbing, add the western approach to Hanavský Pavilion. A tram ride to Letenské náměstí still leaves a hill by the museums.',
    sections: [
      {
        heading: 'Choose a turnaround',
        body: 'Start behind the Ministry of the Interior at Korunovační. Follow the central paths towards the Metronome, pass behind the base and turn back before the pavilion slope for an easier run.',
        list: [
          'Short run: use the central promenade in both directions.',
          'Hill option: continue towards Hanavský Pavilion if the path is clear.',
          'Longer run: add the open ground by Sparta when events permit.',
        ],
      },
      {
        heading: 'Surfaces and gradients',
        body: 'Asphalt and mosaic paving alternate. Watch your footing on wet stones by Kostelní and expect a steeper section west of the Metronome towards the pavilion.',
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
        answer: 'Yes. Use the main park paths and slow down near lookout points and busy crossings.',
      },
      {
        question: 'Is Letná Park good for running?',
        answer: 'It is good for easy, scenic running — flat ridge paths, paved surfaces and a view — rather than for structured track sessions.',
      },
      {
        question: 'Where can I store water or bags while running at Letná?',
        answer: 'There are no lockers. Travel light, or use the shops and cafés around Letenské náměstí before and after.',
      },
      {
        question: 'Where can I start without a hill?',
        answer: 'Use the asphalt path from Korunovační behind the ministry.',
      },
      {
        question: 'Which stretch adds a hill?',
        answer: 'The path from the Metronome towards the pavilion steepens near the lookout.',
      },
      {
        question: 'Where should I slow down?',
        answer: 'Slow at crossings, the skate area and crowded photo spots.',
      },
    ],
    related: ['walking-route', 'cycling', 'map', 'seasons', 'getting-here', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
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
        body: 'The riverside path passes below the stairs at Čechův most. Plan a separate ascent using a cycling map. The paved pedestrian approach from Kostelní has a short steep section.',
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
        answer: 'The riverside is well below the promenade. The direct route at Čechův most has stairs and the museum path on Kostelní is steep in places.',
      },
      {
        question: 'Are there shared bikes near Letná Park?',
        answer: 'Yes, shared bikes operate across central Prague and the riverside routes. Check the operator’s map for permitted parking near Letenské náměstí before finishing your ride.',
      },
      {
        question: 'Can I ride straight up from Čechův most?',
        answer: 'There are stairs ahead. Choose a signed cycle route before arriving.',
      },
      {
        question: 'Where should I dismount for photos?',
        answer: 'Dismount before the busy lookout and keep the path open.',
      },
      {
        question: 'Is the museum path a gentle ramp?',
        answer: 'No. The pedestrian approach beside the carousel is short and steep.',
      },
    ],
    related: ['running', 'getting-here', 'map', 'walking-route', 'to-stromovka', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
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
        body: 'Approach from Letenská pláň behind the plinth or follow the promenade west from the château. Stop at the edge of the skate area. The raised platform has stairs or a steep ramp.',
      },
      {
        heading: 'Watching etiquette',
        body: 'Keep to the edges of the space and out of the lines riders take. Do not stand at the bottom of ramps or sit on obstacles. Photography is fine from the perimeter; step back when a run comes through. The spot is a shared public space, and it works because visitors stay out of the way.',
      },
    ],
    faq: [
      {
        question: 'Where is the Letná skate spot?',
        answer: 'Below the Metronome above Čechův most, between the beer garden to the east and Hanavský Pavilion to the west.',
      },
      {
        question: 'Can beginners skate at Letná?',
        answer: 'The spot is used by both beginners and professionals, but it is busy — go early on weekdays if you are learning.',
      },
      {
        question: 'Can visitors watch the skaters at Letná?',
        answer: 'Yes, from the perimeter. Stay off the ramps and out of the riding lines, especially when a run is in progress.',
      },
      {
        question: 'How do I reach the spot from the plain?',
        answer: 'Walk towards the rear of the Metronome plinth and approach the edge of the skate area.',
      },
      {
        question: 'Is the upper platform on the through path?',
        answer: 'No. The path behind the base avoids the steps and ramp.',
      },
      {
        question: 'Where can I photograph the bridge away from skaters?',
        answer: 'Use the promenade facing Čechův most outside the skating lines.',
      },
    ],
    related: ['metronome', 'letenska-plan', 'photography', 'walking-route', 'at-night', 'getting-here'],
    sources: [
      { label: 'Prague City Tourism — Letná without barriers', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers' },
    ],
    checked: 'December 2026',
  },

  photography: {
    h1: 'Photography at Letná Park: positions, lenses and light',
    metaTitle: 'Letná Park Photography: Spots, Lenses & Best Light',
    metaDescription: 'Photograph the Vltava bridges by Hanavský Pavilion, frame Čechův most at the Metronome and plan for changing light along the Letná promenade.',
    intro: 'Letná is a wide panorama rather than a vertical one: you are shooting across a river at a city. That means the useful kit is a standard zoom and a short telephoto, and the useful skill is choosing the right part of the ridge for the light you have.',
    sections: [
      {
        heading: 'The positions',
        list: [
          'East: frame roofs through the trees beside Letenský zámeček.',
          'West: use the public path outside Hanavský Pavilion for several bridges in one frame.',
          'At the Metronome, align the centre of the frame with Čechův most. Keep clear of skaters.',
          'At the beer garden, include a bench in the foreground without blocking the path.',
          'Letenská pláň: open sky on the stadium side, away from the bridge panorama.',
        ],
      },
      {
        heading: 'Lenses and settings',
        body: 'Start with a wide frame to locate the river bend. At the pavilion try a longer focal length to crop out the nearby branches. On a phone, compare the normal and telephoto cameras before using digital zoom.',
      },
      {
        heading: 'Light direction',
        body: 'The path changes direction as it follows the river. Check the sunset bearing for your date before choosing a spot. If glare obscures the bridges, shift along the path or wait until the sky darkens and the bridge lights stand out.',
      },
      {
        heading: 'Drones and etiquette',
        body: 'Keep paths and stair landings clear. For aerial photography consult the official Czech DroneMap for the exact location and date, and check all applicable permissions before flying.',
      },
    ],
    faq: [
      {
        question: 'What is the best photo spot at Letná Park?',
        answer: 'For the bridges in a row, use the public lookout outside Hanavský Pavilion. For a straight view across Čechův most, stop by the Metronome.',
      },
      {
        question: 'Can you fly a drone at Letná Park?',
        answer: 'Park access does not grant flight permission. Check the current zones and conditions in DroneMap. If you cannot confirm permission, shoot from the path.',
      },
      {
        question: 'What lens is best for Letná Park?',
        answer: 'A standard zoom works for the river bend. Try a short telephoto at the pavilion to fill the frame with the bridges.',
      },
      {
        question: 'Can I take a bridge photo without climbing the plinth?',
        answer: 'Yes. Try the path below the Metronome facing Čechův most and keep the skate area clear.',
      },
      {
        question: 'How should I photograph the bend with a phone?',
        answer: 'Start with the main camera at the pavilion. Move until branches clear the bridges, then try a tighter crop.',
      },
      {
        question: 'Which end should I visit first for evening photos?',
        answer: 'If time is short, start at the pavilion for bridges. With a longer lead, start at the beer garden for rooftops and walk west.',
      },
    ],
    related: ['viewpoints', 'sunset', 'at-night', 'metronome', 'hanavsky-pavilion', 'walking-route'],
    sources: [
      { label: 'Prague sunset times and directions', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Czech Air Navigation Services – DroneMap', url: 'https://aim.rlp.cz/index.php?lang=en&p=uas-drones' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
  },

  'at-night': {
    h1: 'Letná Park at night: lit routes, exits and getting home',
    metaTitle: 'Letná Park at Night: Lit Routes, Safety & Transport',
    metaDescription: 'Visiting Letná Park after dark: which routes are lit, what the Metronome and skyline look like at night, how to get back to the tram, and sensible precautions.',
    intro: 'Letná is one of the few central Prague viewpoints that is genuinely usable after dark — free, open, and full of locals. The trade-off is that lighting along the allées is moderate rather than bright, and the park gets dark quickly once you leave the main promenade.',
    sections: [
      {
        heading: 'What it looks like',
        body: 'As the sky darkens, try the view along Čechův most near the Metronome. The bridge gives you a clear subject even if the pendulum is still or unlit.',
      },
      {
        heading: 'Which routes are lit',
        list: [
          'From the château, return via the paved slope to Kostelní and follow Ovenecká to Letenské náměstí.',
          'The ridge path towards the Metronome — moderate lighting, fewer people',
          'Side paths and the unpaved shortcuts — dark; avoid them at night',
          'Letenská pláň — open and exposed, almost no lighting',
        ],
      },
      {
        heading: 'Getting home',
        body: 'From the western lookout check Chotkovy sady in PID. Near the central promenade look up Korunovační. Check the actual departure and platform before leaving the park.',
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
        answer: 'Check PID for the return time and direction. Near the beer garden use Letenské náměstí, near the pavilion check Chotkovy sady.',
      },
      {
        question: 'Which stop is near the western exit?',
        answer: 'From Badeniho check departures at Chotkovy sady.',
      },
      {
        question: 'Do I need the high platform for evening photos?',
        answer: 'No. Try the bridge axis from the path below the Metronome.',
      },
      {
        question: 'Will the beer garden still serve drinks?',
        answer: 'Check the outdoor counter separately before planning a late stop.',
      },
    ],
    related: ['sunset', 'photography', 'viewpoints', 'metronome', 'getting-here'],
    sources: [
      { label: 'PID — travel information', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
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
          'Outdoor beer garden: bring cash and check service separately.',
          'Children’s playground next to the terrace',
          'The building is also a popular venue for weddings and private events',
        ],
      },
      {
        heading: 'Visiting',
        body: 'From Letenské náměstí follow Ovenecká to the museums. Cross Kostelní and climb beside the carousel to Letenský zámeček, Letenské sady 341. For a gentler entrance use Korunovační and approach from the central paths.',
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
      {
        question: 'Which street leads here from the tram?',
        answer: 'Follow Ovenecká from Letenské náměstí to Kostelní and the carousel.',
      },
      {
        question: 'Where is the playground?',
        answer: 'Beside the garden in the eastern part of the park.',
      },
      {
        question: 'Which way is the Metronome?',
        answer: 'Follow the promenade west with the river on your left.',
      },
    ],
    related: ['beer-garden', 'viewpoints', 'with-kids', 'accessibility', 'history'],
    sources: [
      { label: 'Letenský zámeček – beer garden', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'Letenský zámeček — operator site', url: 'https://www.letenskyzamecek.cz/' },
      { label: 'Prague City Tourism — Letenský Chateau', url: 'https://prague.eu/en/objevujte/letensky-chateau-letensky-zamecek/' },
    ],
    checked: 'December 2026',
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
        body: 'From Letenské náměstí take Ovenecká to the museums. The carousel is beside the short, steep paved path into the park across Kostelní from the National Technical Museum.',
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
      {
        question: 'Which museum is opposite the carousel path?',
        answer: 'The National Technical Museum on Kostelní.',
      },
      {
        question: 'Is there a slope from the museum?',
        answer: 'Yes. Expect a short, steep paved section by the carousel.',
      },
      {
        question: 'What can families do if rides are closed?',
        answer: 'Continue to the playground by Letenský zámeček.',
      },
    ],
    related: ['with-kids', 'national-technical-museum', 'accessibility', 'opening-hours-fees', 'letensky-chateau'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM — The Letná Carousel (season, days, price)', url: 'https://www.ntm.cz/en/for-visitors/admission/the-letna-carousel' },
      { label: 'Prague City Tourism — The Letná Carousel', url: 'https://prague.eu/en/objevujte/the-letna-carousel-letensky-kolotoc' },
    ],
    checked: 'December 2026',
  },

  'expo-58': {
    "h1": "Expo 58 ART in the former Brussels restaurant",
    "metaTitle": "Expo 58 ART Prague – architecture, exhibitions and access",
    "metaDescription": "Find the former Czechoslovak restaurant from Expo 58 in Letná Park. See the curved glass façade and check gallery access before visiting.",
    "intro": "The curved glass building above the Vltava once served diners at the Brussels World’s Fair. Today look for Expo 58 ART on the eastern side of Letná.",
    "sections": [
      {
        "heading": "The restaurant at the fair",
        "body": "František Cubr, Josef Hrubý and Zdeněk Pokorný designed the Czechoslovak complex for Brussels in 1958. The part on Letná was its restaurant."
      },
      {
        "heading": "From Brussels to Letná",
        "body": "After the fair the restaurant was dismantled and reassembled above the river. Walk along the public path to see how the glass curves around the slope."
      },
      {
        "heading": "What it is used for now",
        "body": "Expo 58 ART hosts exhibitions and auction previews. Check the dates and the last public viewing day for the work you want to see."
      },
      {
        "heading": "Visiting",
        "body": "From the carousel and Letná Château follow the upper park paths east. Use Letenské sady 1500/80 as the destination."
      }
    ],
    "faq": [
      {
        "question": "Did the entire pavilion move here?",
        "answer": "Only the restaurant section of the Czechoslovak exhibition complex was rebuilt here."
      },
      {
        "question": "Can I come here for lunch?",
        "answer": "The old restaurant name refers to the building’s history. For food, check the opening times at nearby Letná Château."
      },
      {
        "question": "Can I go inside between shows?",
        "answer": "Plan an exterior visit unless the gallery lists public opening hours for your date."
      },
      {
        "question": "Where can I photograph the glazing?",
        "answer": "Stand back on the public path and look along the curve. Keep the gallery doorway clear."
      },
      {
        "question": "Which address should I use?",
        "answer": "Enter Letenské sady 1500/80, Praha 7. Stay on the park side if you are already on the ridge."
      },
      {
        "question": "What pairs well with a short exterior visit?",
        "answer": "Walk back towards the carousel for the two museums on Kostelní. Check museum hours before planning an indoor stop."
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
    "checked": "December 2026"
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
        body: 'Cross Kostelní towards the carousel. The short paved climb leads towards Letenský zámeček. If you need a gentler route, check the alternative entry behind the Ministry of the Interior at Korunovační.',
      },
      {
        heading: 'A workable half day',
        list: [
          'Arrive by metro line A at Hradčanská or by tram to Letenské náměstí',
          'Museum first, in the early afternoon (allow 2 hours)',
          'Walk up by the carousel towards the beer garden.',
          'Follow the promenade west to the Metronome.',
          'If time and daylight allow, continue to the bridge lookout at Hanavský Pavilion.',
        ],
      },
    ],
    faq: [
      {
        question: 'Is the National Technical Museum close to Letná Park?',
        answer: 'Yes. The park entrance by the carousel is across Kostelní. The short paved approach is steep.',
      },
      {
        question: 'Is the National Technical Museum closed on Mondays?',
        answer: 'The main building is closed on Mondays. Check ntm.cz for current opening hours and ticket prices.',
      },
      {
        question: 'Can you do the museum and Letná Park in one day?',
        answer: 'Easily. Two hours in the museum plus an afternoon and sunset on the ridge makes a comfortable half day.',
      },
      {
        question: 'Which stop serves the museum entrance?',
        answer: 'From Letenské náměstí follow Ovenecká to Kostelní.',
      },
      {
        question: 'Is the climb into the park gentle?',
        answer: 'Do not assume so. The path by the carousel includes a steep paved stretch.',
      },
      {
        question: 'Which viewpoint fits a short visit after the museum?',
        answer: 'Start near the château for river views. The pavilion is farther west beyond the Metronome.',
      },
    ],
    related: ['national-agricultural-museum', 'letna-carousel', 'half-day-itinerary', 'accessibility', 'expo-58'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'NTM — official site', url: 'https://www.ntm.cz/' },
      { label: 'Prague City Tourism — National Technical Museum', url: 'https://prague.eu/en/objevujte/national-technical-museum-narodni-technicke-muzeum/' },
    ],
    checked: 'December 2026',
  },

  'national-agricultural-museum': {
    "h1": "National Museum of Agriculture next to Letná Park",
    "metaTitle": "National Museum of Agriculture (Letná): Visit Guide",
    "metaDescription": "The National Museum of Agriculture on Kostelní street, next to the National Technical Museum and Letná Park: the functionalist building, the roof terrace and how to visit.",
    "intro": "The National Museum of Agriculture at Kostelní 44 combines farming machinery and food exhibits with a rooftop view when the terrace is open.",
    "sections": [
      {
        "heading": "The building and the collection",
        "body": "The museum occupies a functionalist building from the second half of the 1930s designed by architect Milan Babuška — the same architect as its technical twin opposite. The exhibitions cover farming, forestry, food and rural life in the Czech lands, with a strong collection of machinery and a genuinely good branch museum network for anyone interested in the countryside."
      },
      {
        "heading": "The roof terrace",
        "body": "The lift reaches the partly grassed roof. Ask at reception whether the terrace is open before heading upstairs, especially in bad weather."
      },
      {
        "heading": "Access",
        "body": "An access staircase with a four-section ramp leads to the main entrance, and a second adapted entrance at the back of the building has a vertical platform lift. Two lifts connect the basement to the roof terrace, and adapted toilets are available — this is one of the more accessible museum buildings in Prague."
      },
      {
        "heading": "Combining with Letná",
        "body": "From Letenské náměstí walk along Ovenecká to Kostelní. The path into the park opposite the museums climbs steeply. For a gentler approach to the park, start at Korunovační."
      }
    ],
    "faq": [
      {
        "question": "What is in the National Museum of Agriculture?",
        "answer": "Exhibitions on farming, forestry, food and rural life in the Czech lands, in a 1930s functionalist building by Milan Babuška on Kostelní street, next to the National Technical Museum."
      },
      {
        "question": "Does the agriculture museum have a viewpoint?",
        "answer": "The roof terrace overlooks Prague. Check at reception that it is open before taking the lift."
      },
      {
        "question": "Is the National Museum of Agriculture accessible?",
        "answer": "Largely yes: ramped access, a second adapted entrance with a platform lift, lifts to the roof terrace and adapted toilets."
      },
      {
        "question": "How do I tell the museums apart?",
        "answer": "Agriculture is at Kostelní 44. The National Technical Museum is next door at 42 and has its own tickets."
      },
      {
        "question": "Can I visit on Monday?",
        "answer": "Normal visiting days are Tuesday to Sunday, 09:00–17:00. Check the Prague branch for holiday exceptions."
      },
      {
        "question": "What should we see with limited time?",
        "answer": "Choose the farm machinery for a short family visit. Leave time for the lift back down before closing."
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
        "label": "Prague City Tourism — National Museum of Agriculture",
        "url": "https://prague.eu/en/objevujte/national-museum-of-agriculture-narodni-zemedelske-muzeum/"
      },
      {
        "label": "Prague City Tourism — Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "NZM Praha",
        "url": "https://www.nzm.cz/en/visit-us/tickets-and-entrance/nzm-prague"
      }
    ],
    "checked": "December 2026"
  },

  'to-stromovka': {
    "h1": "Walking from Letná Park to Stromovka",
    "metaTitle": "Letná Park to Stromovka: Walking Route & What to See",
    "metaDescription": "Walk from Kostelní via Ovenecká to upper Stromovka or start near Výstaviště for the ponds and planetarium.",
    "intro": "Choose your destination first. The museum side of Letná leads to the upper park, while Výstaviště is closer to the planetarium and the lower paths.",
    "sections": [
      {
        "heading": "The route",
        "body": "From Kostelní follow Ovenecká north. Cross the tram tracks at the marked crossing at Letenské náměstí and stay on Ovenecká towards the park near Místodržitelský letohrádek. Follow the signed paths downhill for the ponds."
      },
      {
        "heading": "What is different about Stromovka",
        "body": "Stromovka is a valley park — flat, wooded, bounded by the river and the railway — while Letná is a ridge with a view. Stromovka is better for a long shaded walk, the planetarium and the aquarium; Letná is better for the panorama and sunset. They are complements, not substitutes."
      },
      {
        "heading": "Practical notes",
        "body": "For the lower approach, plan a tram to Výstaviště in PID. Walk towards the planetarium using the park paths and stay outside fenced event areas."
      }
    ],
    "faq": [
      {
        "question": "How long should I allow?",
        "answer": "Budget about half an hour from the museums to the upper park at a relaxed pace. Add time for the descent to the ponds."
      },
      {
        "question": "Do I need to cross the railway?",
        "answer": "The route along Ovenecká enters from the south without a railway crossing."
      },
      {
        "question": "Which way is easier with a stroller?",
        "answer": "For the ponds start at Výstaviště to avoid the long descent from the upper edge. Check diversions locally."
      },
      {
        "question": "Do I need an exhibition ticket?",
        "answer": "The public park paths are free. Follow signs for Stromovka if the exhibition grounds are gated."
      },
      {
        "question": "Where should I end for sunset?",
        "answer": "Finish at Letná for river views. On the return walk from the ponds allow extra time for the climb."
      },
      {
        "question": "Can I add the aquarium?",
        "answer": "Sea World is in the exhibition grounds. Check its own last entry and ticket price before leaving the park."
      }
    ],
    "related": [
      "walking-route",
      "cycling",
      "running",
      "prague-parks-comparison",
      "map"
    ],
    "checked": "December 2026",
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
    h1: 'Walking from Letná Park to Prague Castle',
    metaTitle: 'Letná Park to Prague Castle: Walking Route & Time',
    metaDescription: 'Walk west from Letná through Chotkovy sady towards Prague Castle. Find the footbridge, check garden access and choose a tram alternative.',
    intro: 'Prague Castle and Letná are on the same bank of the Vltava. From the western part of Letenské sady you can stay on the high ground. There is no need to descend to the river or cross Charles Bridge.',
    sections: [
      {
        heading: 'The walking route',
        body: 'From the beer garden walk west past the Metronome. Continue towards the Badeniho side of the park and take the footbridge to Chotkovy sady. Head towards Královský letohrádek and check which castle entrances are open.',
        list: [
          'First waypoint: Chotkovy sady',
          'Next waypoint: Královský letohrádek',
          'Garden access depends on the season and opening hours.',
          'Check the approach from Pražský hrad if the garden gates are closed.',
        ],
      },
      {
        heading: 'Route options',
        list: [
          'For bridge photos, detour to Hanavský Pavilion before the footbridge. Expect a slope.',
          'For a shorter trip, start on the western side of Letná near Badeniho.',
          'If you also want to see Charles Bridge, plan it after the castle via Malá Strana.',
        ],
      },
      {
        heading: 'Rest points and pacing',
        body: 'Check the last admission for the building you want to visit before lingering at the lookouts. The castle grounds and individual buildings have different schedules.',
      },
      {
        heading: 'Transport alternative',
        body: 'In PID look up a connection to Pražský hrad. From the stop follow the signs towards the Second Courtyard.',
      },
    ],
    faq: [
      {
        question: 'How should I estimate walking time to the castle?',
        answer: 'Route from your actual starting point via Chotkovy sady to the open entrance. Starting at the beer garden adds the crossing of the park compared with starting by Badeniho.',
      },
      {
        question: 'Can you walk from Letná Park to Prague Castle?',
        answer: 'Yes. Use the footbridge to Chotkovy sady and stay on the same side of the Vltava.',
      },
      {
        question: 'Is the walk from Letná to Prague Castle difficult?',
        answer: 'The upper route avoids a descent to the river. Allow for uneven paving by Badeniho and a steeper detour if you visit the pavilion.',
      },
      {
        question: 'Which footbridge should I look for?',
        answer: 'Use the link between Letenské sady and Chotkovy sady above the road.',
      },
      {
        question: 'What if the Royal Garden is closed?',
        answer: 'Check the entrance from the Pražský hrad stop towards the Second Courtyard.',
      },
      {
        question: 'Should I stop at the pavilion on the way?',
        answer: 'For bridge views, yes. Skip the sloping detour if you have a timed castle entry.',
      },
    ],
    related: ['walking-route', 'lesser-town-walk', 'half-day-itinerary', 'from-old-town', 'getting-here', 'map'],
    sources: [
      { label: 'Prague City Tourism – Chotek Gardens', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'Prague Castle – entrances', url: 'https://www.hrad.cz/en/prague-castle-for-visitors/how-to-get-to-castle' },
      { label: 'Prague Castle — official site', url: 'https://www.hrad.cz/en' },
      { label: 'PID — journey planner', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
  },

  'from-prague-airport': {
    h1: 'From Prague Airport to Letná Park',
    metaTitle: 'Prague Airport to Letná Park: Transport Guide',
    metaDescription: 'How to get from Václav Havel Airport Prague to Letná Park: trolleybus and metro connections, journey time, luggage notes, and the last stretch on foot.',
    intro: 'Plan the trip in three stages: trolleybus, metro and a tram to the part of Letná you want to visit. Allow extra time for luggage and the final walk.',
    sections: [
      {
        heading: 'By public transport',
        body: 'Take trolleybus 59 to Nádraží Veleslavín, then metro A to Hradčanská. Look for a tram towards Sparta. Check the stop list for Korunovační or Letenské náměstí before boarding.',
        list: [
          'Check PID from your arrival terminal to the final tram stop.',
          'Changes: Nádraží Veleslavín and Hradčanská',
          'For the museums, use Letenské náměstí and walk along Ovenecká.',
        ],
      },
      {
        heading: 'With luggage',
        body: 'With wheeled luggage, the central path from Korunovační avoids the steep paving beside the carousel. Check lifts on the metro route and platform access in your direction.',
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
        answer: 'Use trolleybus 59 to Nádraží Veleslavín and metro A to Hradčanská, then take a tram for your chosen entrance.',
      },
      {
        question: 'How long does it take from the airport to Letná Park?',
        answer: 'Use PID for the time your flight arrives. Add baggage collection and the walk from the last stop to the viewpoint.',
      },
      {
        question: 'Can I take luggage to Letná Park from the airport?',
        answer: 'For a suitcase, use the asphalt path behind the Ministry of the Interior from Korunovační. Avoid the stairs from the river.',
      },
      {
        question: 'Which stop should I enter for the beer garden?',
        answer: 'Search for Letenské náměstí, then follow Ovenecká to the museums and the path beside the carousel.',
      },
      {
        question: 'Can I take metro A directly from the terminal?',
        answer: 'No. The transfer to metro A is at Nádraží Veleslavín after trolleybus 59.',
      },
      {
        question: 'What should I check for a late arrival?',
        answer: 'Enter the actual time after baggage collection in PID and check the last connection back from the park.',
      },
    ],
    related: ['getting-here', 'from-main-station', 'from-old-town', 'map', 'accessibility'],
    sources: [
      { label: 'PID – airport and stations', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID — travel information', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
  },

  'from-main-station': {
    h1: 'From Prague’s main station to Letná Park',
    metaTitle: 'Prague Main Station to Letná Park: Transport Guide',
    metaDescription: 'How to get from Praha hlavní nádraží to Letná Park: metro and tram options, the walking route, journey times and what to do about the climb at the end.',
    intro: 'From Praha hlavní nádraží, compare the next departure in PID with the metro connection via Muzeum. Use the stop closest to your chosen entrance as the destination.',
    sections: [
      {
        heading: 'By metro and tram',
        body: 'Take metro C to Muzeum, then A to Hradčanská. Change to a tram towards Sparta and confirm your chosen stop on the departure board.',
        list: [
          'Changes: Muzeum and Hradčanská',
          'For the museums: Letenské náměstí via Ovenecká on foot',
          'Good for: arriving by intercity train with light day bags',
        ],
      },
      {
        heading: 'With a suitcase',
        body: 'At Korunovační, use the level asphalt path behind the Ministry of the Interior. At Letenské náměstí, the way via the museums includes a short, steep paved climb.',
      },
      {
        heading: 'Walking',
        body: 'On foot it is roughly 3 km and 35–45 minutes: head north and west across the centre, cross the river, and climb. It is a pleasant route if you have the time and no luggage, and it passes most of the central sights.',
      },
      {
        heading: 'With luggage',
        body: 'Check station luggage storage before leaving with heavy bags. With rolling luggage, avoid the riverside steps at Čechův most.',
      },
    ],
    faq: [
      {
        question: 'How do I get from Hlavní nádraží to Letná Park?',
        answer: 'Take C to Muzeum and A to Hradčanská. Continue by tram to Korunovační for the central promenade or Letenské náměstí for the museums.',
      },
      {
        question: 'Is there a tram from the main station to Letná Park?',
        answer: 'Search PID from Hlavní nádraží to the stop you need. Check whether the selected journey is direct and which station exit leads to the boarding point.',
      },
      {
        question: 'How far is the walk from the main station to Letná Park?',
        answer: 'About 3 kilometres, 35–45 minutes, including a climb to the plateau.',
      },
      {
        question: 'Where do I change metro lines?',
        answer: 'At Muzeum change from C to A towards Hradčanská. The onward tram is a separate transfer.',
      },
      {
        question: 'Which stop is easier with rolling bags?',
        answer: 'Try Korunovační for the level asphalt path and check platform access before you board.',
      },
      {
        question: 'Can I fit in a walk between trains?',
        answer: 'Check both journeys in PID, allow time to find your platform and choose a single lookout if time is tight.',
      },
    ],
    related: ['getting-here', 'from-prague-airport', 'from-old-town', 'map'],
    sources: [
      { label: 'PID – airport and stations', url: 'https://pid.cz/informace-k-cestovani/doprava-letiste-nadrazi/' },
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID — journey planner', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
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
        body: 'From Malostranská take metro A to Hradčanská and check trams to Korunovační. The asphalt path behind the ministry avoids the riverside climb.',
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
        answer: 'Yes. Use a connection to Korunovační for the central entrance. The alternative via Letenské náměstí has a slope near the museums.',
      },
      {
        question: 'Do I cross the Vltava from Malá Strana?',
        answer: 'No. Both places are on the left bank.',
      },
      {
        question: 'Which tram stop suits a western start?',
        answer: 'Check Chotkovy sady and walk in from Badeniho.',
      },
      {
        question: 'Is the approach to the pavilion level?',
        answer: 'No. Even the gentler side has a slope near the lookout.',
      },
    ],
    related: ['from-old-town', 'to-prague-castle', 'getting-here', 'walking-route', 'accessibility'],
    sources: [
      { label: 'Přes bariéry – park access', url: 'https://www.presbariery.cz/cz/parky/item/9966-letenske-sady' },
      { label: 'PID — journey planner', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
  },

  'half-day-itinerary': {
    h1: 'Letná in half a day: a workable itinerary',
    metaTitle: 'Letná Park Half-Day Itinerary: Museum, Ridge & Sunset',
    metaDescription: 'Plan a museum stop, a break at the beer garden and a walk west past the Metronome to the bridges, timed around sunset in Prague.',
    intro: 'Plan backwards from local sunset. Allow 60–90 minutes for the promenade with photo stops, then choose a museum or the carousel according to opening hours.',
    sections: [
      {
        heading: 'The itinerary',
        list: [
          'Take a tram to Letenské náměstí and walk down Ovenecká to the museums.',
          'Choose one museum or check whether the carousel is running.',
          'Climb from Kostelní to the beer garden beside Letenský zámeček.',
          'Follow the promenade west to the Metronome for Čechův most.',
          'Continue to Hanavský Pavilion for the bridges if the slope suits you.',
          'Choose your evening viewpoint before the light fades.',
          'Check the return tram at Chotkovy sady or retrace your route.',
        ],
      },
      {
        heading: 'Variations',
        body: 'In rain, spend longer indoors. With a pushchair, start at Korunovační and use the central paths. For photography, decide first whether to finish at the Metronome or at the pavilion.',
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
      {
        question: 'What should I skip on a short winter afternoon?',
        answer: 'Pick one indoor stop and one lookout. Head outside before dusk to see the path.',
      },
      {
        question: 'Where can I turn back with children?',
        answer: 'Stop at the Metronome and return east to the playground near the château.',
      },
      {
        question: 'Which exit works after the bridge panorama?',
        answer: 'From the pavilion, head via Badeniho to Chotkovy sady and check the tram in PID.',
      },
    ],
    related: ['walking-route', 'national-technical-museum', 'sunset', 'beer-garden', 'with-kids'],
    sources: [
      { label: 'Prague sunset times and directions', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
  },

  history: {
    "h1": "The history of Letná Park: from vineyards to the city’s balcony",
    "metaTitle": "History of Letná Park: Vineyards, Stalin & the Metronome",
    "metaDescription": "A sourced timeline of Letná Park: vineyards outside the walls, the 1891 Jubilee Exhibition, the Stalin Monument of 1955, its demolition in 1962, the Metronome of 1991 and the 1989 demonstrations.",
    "intro": "A walk across Letná links a nineteenth-century public park, a former monument site and the open ground where demonstrators gathered in 1989.",
    "sections": [
      {
        "heading": "Vineyards and city walls",
        "body": "Before it was a park, the Letná plateau was vineyards and open land outside the city walls. The position — a clifftop roughly forty metres above the Vltava, looking across to the Old Town — is what made it valuable, and eventually public."
      },
      {
        "heading": "The 19th-century park and the 1891 exhibition",
        "body": "Letná was planted as public green space in the 19th century, laid out for promenading: tree-lined allées along the ridge, lawns, and a paved terrace following the retaining wall above the river. The Prague Jubilee Territorial Exhibition of 1891 brought the cast-iron Hanavský Pavilion, built by the Komárov Ironworks and historically the first Prague structure of cast iron and concrete. The wooden carousel that still runs in Letenské sady dates from the same era."
      },
      {
        "heading": "The Stalin Monument and its demolition",
        "body": "The largest structure ever built on the plateau was the Stalin Monument: a 15.5-metre granite statue by Otakar Švec, unveiled on 1 May 1955 after more than five years of work and then the world’s largest representation of Stalin. It was demolished in late 1962, leaving only the huge concrete plinth."
      },
      {
        "heading": "The Metronome and the modern park",
        "body": "Crowds gathered on Letenská pláň on 25 and 26 November 1989. In May 1991 the Metronome by Vratislav Karel Novák began moving above the former monument base on the river side."
      },
      {
        "heading": "Sources and further reading",
        "body": "Prague City Tourism describes how the park developed. Radio Prague International recounts the weekend demonstrations and the move from central Prague to the plain."
      }
    ],
    "faq": [
      {
        "question": "When was Letná Park created?",
        "answer": "The plateau was planted as public green space in the 19th century, on land that had previously been vineyards outside the city walls."
      },
      {
        "question": "What stood on the Metronome site before?",
        "answer": "The Stalin Monument — a 15.5-metre granite statue unveiled on 1 May 1955 and demolished in late 1962. Only its concrete plinth remains."
      },
      {
        "question": "What happened at Letná in 1989?",
        "answer": "The plateau hosted large demonstrations during the 1989 protests that led to the Velvet Revolution; see the dedicated guide for the detail."
      },
      {
        "question": "Which building came from the 1891 exhibition?",
        "answer": "The Hanavský Pavilion was built for the Jubilee Exhibition and later moved to the western part of the park."
      },
      {
        "question": "Was the carousel always here?",
        "answer": "It was moved from Vinohrady to Letná in 1894. Look for it near Letná Château."
      },
      {
        "question": "How can I see the landmarks in one walk?",
        "answer": "Begin by the carousel, follow the ridge west to the Metronome and continue to the Hanavský Pavilion. The plain is inland from the ridge."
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
        "label": "Prague City Tourism — Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "Prague City Tourism — Hanavský Pavilion",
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
    "checked": "December 2026"
  },

  'stalin-monument': {
    "h1": "The Stalin Monument site on Letná",
    "metaTitle": "Stalin Monument Prague: Letná Site, 1955–1962",
    "metaDescription": "The Stalin Monument on Letná: the 15.5-metre granite statue unveiled in 1955, its demolition in 1962, what survives on the plinth today and how the Metronome replaced it.",
    "intro": "The biggest thing ever built on Letná was not the park. For seven years the plateau carried the world’s largest representation of Stalin — and the site is still readable today, if you know what to look for.",
    "sections": [
      {
        "heading": "What was built",
        "body": "The Stalin Monument was a 15.5-metre granite statue by the sculptor Otakar Švec, unveiled on 1 May 1955 after more than five years of work. At the time it was the largest representation of Stalin anywhere in the world, and it stood on a huge concrete pedestal — the base that still exists in Letná Park today."
      },
      {
        "heading": "Demolition",
        "body": "Demolition crews used explosives to remove the sculpture in 1962 during de-Stalinisation. The broad base remained above the river."
      },
      {
        "heading": "What survives",
        "list": [
          "The huge concrete plinth, now the platform for the Metronome",
          "The scale of the site: the plinth alone explains why the plateau was chosen",
          "The skate area below, which uses the plinth approach as a working spot"
        ]
      },
      {
        "heading": "The Metronome as replacement",
        "body": "The Metronome by Vratislav Karel Novák first moved here on 15 May 1991. From Čech Bridge you can see the whole composition of stairs, base and sculpture above the river."
      }
    ],
    "faq": [
      {
        "question": "When was the Stalin Monument in Prague demolished?",
        "answer": "In late 1962, seven years after its unveiling on 1 May 1955."
      },
      {
        "question": "How big was the Stalin Monument on Letná?",
        "answer": "The granite statue was 15.5 metres high and was then the world’s largest representation of Stalin."
      },
      {
        "question": "What is on the Stalin Monument site now?",
        "answer": "The Metronome, a kinetic sculpture installed in 1991 on the surviving concrete plinth."
      },
      {
        "question": "What should I search for on a map?",
        "answer": "Use Pražský metronom. The old statue is gone, and Letenská pláň points farther inland."
      },
      {
        "question": "Can I see the base without climbing the riverside stairs?",
        "answer": "Look up from Čech Bridge. For a closer view approach from the upper park. Steps and a steep ramp limit access to the top."
      },
      {
        "question": "Where can I stop safely for a photograph?",
        "answer": "Use the edge of the promenade away from the skaters’ lines. Keep the stair landings clear."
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
        "label": "Prague City Tourism — Letná without barriers",
        "url": "https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers"
      },
      {
        "label": "Prague City Tourism – Metronom",
        "url": "https://prague.eu/en/objevujte/metronome/"
      }
    ],
    "checked": "December 2026"
  },

  'velvet-revolution': {
    "h1": "Letná and the Velvet Revolution of 1989",
    "metaTitle": "Letná Park & the Velvet Revolution: 1989 Demonstrations",
    "metaDescription": "What happened on Letenská pláň during the 1989 demonstrations that led to the Velvet Revolution, and how the site relates to the events that changed Czechoslovakia.",
    "intro": "On 25 and 26 November 1989 demonstrators filled Letenská pláň. To see the scale of those gatherings, walk out onto the open ground across from the stadium.",
    "sections": [
      {
        "heading": "Why the plain was used",
        "body": "Letenská pláň is a large, flat, open area on the edge of the city centre with several transport approaches — exactly what a mass assembly needs. During the November 1989 demonstrations it became one of the gathering points for the crowds that filled central Prague."
      },
      {
        "heading": "What is well documented",
        "body": "As the crowds outgrew Wenceslas Square, the weekend rallies moved to Letná. The nationwide general strike followed on Monday 27 November."
      },
      {
        "heading": "How to read the site today",
        "body": "The plain and the Metronome are separate stops. Walk towards the river to see the base of the Stalin monument, demolished in 1962. The Metronome was added in 1991."
      },
      {
        "heading": "Where to read more",
        "body": "Radio Prague International traces the demonstrations from Wenceslas Square to Letná. Compare the photographs with the open ground before heading to the river."
      }
    ],
    "faq": [
      {
        "question": "What happened at Letná in 1989?",
        "answer": "Letenská pláň was used for assemblies during the November 1989 demonstrations that led to the Velvet Revolution and the end of communist rule."
      },
      {
        "question": "Was the Metronome there in 1989?",
        "answer": "No. It was installed in 1991. Look towards the open plain for the setting of the rallies."
      },
      {
        "question": "Which dates should I look for in archive photographs?",
        "answer": "Look for 25 and 26 November 1989. The general strike on 27 November was a separate event."
      },
      {
        "question": "Which tram stop is closest to the open ground?",
        "answer": "Use Sparta and cross Milady Horákové at the marked crossing towards the plain."
      },
      {
        "question": "Can I reach the site without the river stairs?",
        "answer": "Approach from the stadium side. The plain is already on the plateau, so the climb from Čech Bridge is unnecessary."
      },
      {
        "question": "Can I walk across during a festival?",
        "answer": "Temporary fencing may close part of the ground. Follow the public perimeter paths and check the organiser’s access plan."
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
    "checked": "December 2026"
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
        body: 'The open plain opposite the stadium and the festival site by Hanavský Pavilion have different approaches. Check your ticket for the entrance before choosing a tram stop.',
      },
      {
        heading: 'What an event day does to the park',
        body: 'Sections of the plain close, trams run crowded in both directions, and noise carries across the whole hill — including to the viewpoint, several hundred metres away. The park itself usually stays open, but if you have come for the quiet terrace, check the events situation before travelling.',
      },
      {
        heading: 'Tickets and planning',
        body: 'Use the organiser’s gate information to plan your return before the show. Check PID for changes to nearby stops when crowds leave.',
      },
    ],
    faq: [
      {
        question: 'How do I find out what is on at Letenská pláň?',
        answer: 'Check the Prague City Tourism events listing on prague.eu, the Letenská pláň place page in Google Maps, or the specific organiser’s website.',
      },
      {
        question: 'Where is the festival area on Letná?',
        answer: 'Check the named site. For Letenská pláň look up Sparta. For Letní Letná use the organiser’s current entrance map near Hanavský Pavilion.',
      },
      {
        question: 'Can I still visit Letná Park during an event?',
        answer: 'Usually yes — the park itself stays open — but sections of the plain close, trams are crowded and noise carries across the hill.',
      },
      {
        question: 'Where should we meet for the open plain?',
        answer: 'Use Sparta and specify the stadium or park side.',
      },
      {
        question: 'Will the usual tram route operate?',
        answer: 'Check PID for event-day diversions before boarding.',
      },
      {
        question: 'How do I avoid the crowd at departure?',
        answer: 'Check the signed exits first and choose a return stop outside the fenced area.',
      },
    ],
    related: ['letni-letna', 'letenska-plan', 'parking', 'getting-here', 'velvet-revolution', 'map'],
    sources: [
      { label: 'Letní Letná — practical information (area and stops)', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
      { label: 'Prague City Tourism', url: 'https://prague.eu/en' },
      { label: 'PID — travel information', url: 'https://pid.cz/en/' },
    ],
    checked: 'December 2026',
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
        body: 'The festival site is between Kramář Villa and Hanavský Pavilion. Check the organiser’s entrance map, then use PID to plan the trip to Chotkovy sady or Hradčanská.',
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
        answer: 'Compare Chotkovy sady and Hradčanská in PID for the performance date. Follow festival signs to your ticketed entrance.',
      },
      {
        question: 'Is Sparta always the right stop?',
        answer: 'No. The festival site is near the pavilion. Check your entrance against the festival map.',
      },
      {
        question: 'Can I add a bridge photograph before the show?',
        answer: 'Allow for the slope at the pavilion and any temporary diversions before queuing.',
      },
      {
        question: 'How do I plan a late return?',
        answer: 'Search PID for the expected finish time and check the exit nearest your stop.',
      },
    ],
    related: ['events', 'letenska-plan', 'hanavsky-pavilion', 'parking', 'getting-here', 'map'],
    sources: [
      { label: 'Letní Letná — official site', url: 'https://letniletna.cz/' },
      { label: 'Letní Letná — practical information', url: 'https://letniletna.cz/en/practical-frequently-asked-questions/' },
    ],
    checked: 'December 2026',
  },

  seasons: {
    h1: 'Best time to visit Letná Park: a season-by-season guide',
    metaTitle: 'Best Time to Visit Letná Park: Seasons Compared',
    metaDescription: 'When to visit Letná Park: spring and autumn for clear views, summer for long evenings and the beer garden, winter for empty terraces — with weather, light and facility differences.',
    intro: 'Letná works in every season, but it works differently. The park never closes, so the question is not whether you can visit but what you will get: light, crowds, and which facilities are actually open.',
    sections: [
      {
        heading: 'Spring (March–May)',
        body: 'Around the spring equinox, sunset is near due west. Look up the bearing for your date. Check the carousel and garden separately when planning an early spring visit.',
      },
      {
        heading: 'Summer (June–August)',
        body: 'Summer sunsets are towards the northwest. For the bridges in evening light, look along the river from Hanavský Pavilion. In August check for festival diversions.',
      },
      {
        heading: 'Autumn (September–October)',
        body: 'The evenings shorten quickly. Check sunset before adding a museum stop, and allow time to get down the slope before dark.',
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
          'Sun in frame: check the direction for your exact date and viewpoint.',
        ],
      },
    ],
    faq: [
      {
        question: 'What is the best month to visit Letná Park?',
        answer: 'For a walk in milder weather try May or September. For longer evenings choose June and check sunset for your travel date.',
      },
      {
        question: 'Is Letná Park worth visiting in winter?',
        answer: 'Yes, for empty terraces and crisp light. Facilities are mostly closed and it gets dark early, so plan a daytime visit.',
      },
      {
        question: 'When is the beer garden at Letná open?',
        answer: 'Check outdoor counter service directly with Letenský zámeček for your date. The restaurant and garden can keep different hours.',
      },
      {
        question: 'Will I see the sun behind the castle in autumn?',
        answer: 'The alignment changes by date and viewpoint. Check the bearing first.',
      },
      {
        question: 'Which path should I take after rain?',
        answer: 'Try the central asphalt paths and watch for slippery paving by the museums.',
      },
      {
        question: 'How should I plan for August events?',
        answer: 'Check festival gates and tram diversions before heading to the pavilion.',
      },
    ],
    related: ['sunset', 'viewpoints', 'opening-hours-fees', 'beer-garden', 'photography', 'getting-here'],
    sources: [
      { label: 'Letenský zámeček – beer garden', url: 'https://www.letenskyzamecek.cz/en/zahradky' },
      { label: 'Prague sunset times and directions', url: 'https://www.timeanddate.com/sun/czech-republic/prague' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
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
          'Letná: free views above the Vltava and a level entrance at Korunovační',
          'Stromovka — flat valley park; long shaded walks, planetarium, no skyline view',
          'Petřín — wooded hill with the tower and funicular; real climb, paid tower, gardens',
        ],
      },
      {
        heading: 'Transport and gradients',
        body: 'For a gentle start at Letná use Korunovační. The approach from Letenské náměstí climbs near the museums. Stromovka offers longer valley paths, while Petřín is a hillside park.',
      },
      {
        heading: 'Views',
        body: 'Letná gives the classic wide panorama of the bridges and the Old Town from a free public terrace. Petřín gives a higher, more wooded view plus the tower’s paid platform. Stromovka gives trees and river rather than a skyline.',
      },
      {
        heading: 'Choosing by visitor',
        list: [
          'First-time visitors wanting the postcard view: Letná',
          'Pushchairs: central Letná paths from Korunovační or the valley paths in Stromovka',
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
      {
        question: 'Where should I start with a pushchair at Letná?',
        answer: 'Choose the level entrance at Korunovační behind the ministry.',
      },
      {
        question: 'Which park has the view along the bridges?',
        answer: 'Letná, from the public path by Hanavský Pavilion.',
      },
      {
        question: 'Which park pairs well with Prague Castle on foot?',
        answer: 'From western Letná cross the footbridge towards Chotkovy sady and check the castle entrances.',
      },
    ],
    related: ['viewpoints', 'to-stromovka', 'walking-route', 'seasons', 'accessibility'],
    sources: [
      { label: 'Prague City Tourism – Chotek Gardens', url: 'https://prague.eu/en/objevujte/chotek-gardens-chotkovy-sady/' },
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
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
          'For a level park entrance look for Korunovační.',
          'Best for: repeat visitors, photographers, longer stays',
        ],
      },
      {
        heading: 'Malá Strana (Lesser Town)',
        body: 'Below the plateau beside the castle approach — quiet, atmospheric and close to both the castle and the walk up to Letná. Reaching the park means a 15–20 minute uphill walk, which is charming once and tedious daily.',
      },
      {
        heading: 'Old Town (Staré Město)',
        body: 'From the Old Town walk via Čechův most if the staircase suits you. Otherwise plan a tram connection to the upper side of the park.',
      },
      {
        heading: 'Along the Metro A corridor',
        body: 'From accommodation along metro A, change at Hradčanská to a tram towards Sparta. Use Korunovační for a level entrance or Letenské náměstí for the museums.',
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
      {
        question: 'Which stop should I check for an early photo walk?',
        answer: 'For the bridge panorama look up Chotkovy sady and the Badeniho entrance.',
      },
      {
        question: 'How can I avoid stairs with a suitcase?',
        answer: 'Look for accommodation on the plateau near Korunovační and verify the building entrance separately.',
      },
      {
        question: 'What should I check before booking near the stadium?',
        answer: 'Check event dates, evening tram connections and which way the room faces.',
      },
    ],
    related: ['getting-here', 'seasons', 'events', 'from-old-town', 'map'],
    sources: [
      { label: 'Prague City Tourism – park route', url: 'https://prague.eu/en/home/information/practical-information/accessible-prague/letna-without-barriers/' },
    ],
    checked: 'December 2026',
  },
};
