export type Status = 'Booked' | 'Planned' | 'To book' | 'Potential' | 'Must do'
export const trip = {
  start: '21 May 2027',
  end: '30 May 2027',
  title: 'Turkey, in good time',
  subtitle: 'Istanbul streets, Bodrum blues and a birthday by the sea.',
  hotels: [
    { city: 'Istanbul', name: 'Nabu Hotel', dates: '22–24 May', status: 'Booked' as Status },
    { city: 'Bodrum', name: 'Mirada Exclusive Bodrum', dates: '24–29 May', status: 'Booked' as Status },
  ],
}
export const days = [
  { date:'21 MAY · FRIDAY', place:'On the way', title:'The journey begins', note:'Depart South Africa. Flights are still to be booked; a Dubai stopover remains an option depending on fares.', items:[['International flights','To book'],['Possible Dubai stopover','Potential']] },
  { date:'22 MAY · SATURDAY', place:'Istanbul', title:'First impressions', note:'Arrive in Istanbul in the late afternoon, check in at Nabu Hotel and ease into the city with a wander nearby and a traditional Turkish dinner.', items:[['Nabu Hotel check-in','Booked'],['Explore the neighbourhood','Planned'],['Traditional Turkish dinner','Potential']] },
  { date:'23 MAY · SUNDAY', place:'Istanbul', title:'A full day in the city', note:'A day for Istanbul’s landmarks, markets, neighbourhoods and waterfront. Keep the sightseeing order flexible, then head to Galataport for the evening cruise.', items:[['Hagia Sophia','Potential'],['Blue Mosque & Sultanahmet Square','Potential'],['Basilica Cistern','Potential'],['Grand Bazaar','Potential'],['Kadıköy ferry','Potential'],['Taksim Square & nostalgic tram','Must do'],['Gracee Istanbul dinner cruise · Galataport','To book']] },
  { date:'24 MAY · MONDAY', place:'Istanbul → Bodrum', title:'From city to coast', note:'Check out of Nabu Hotel, travel to Bodrum and settle into Mirada Exclusive Bodrum. Keep the day light around the journey.', items:[['Nabu Hotel check-out','Planned'],['Istanbul–Bodrum flight','To book'],['Mirada Exclusive Bodrum check-in','Booked']] },
  { date:'25 MAY · TUESDAY', place:'Bodrum', title:'A birthday by the Aegean', note:'A special resort day with a private VIP cabana, spa time, a swim and one jet ski session, followed by a birthday dinner.', items:[['Private VIP cabana','Planned'],['Spa massage','Planned'],['Jet ski','Planned'],['Birthday dinner','Planned']] },
  { date:'26 MAY · WEDNESDAY', place:'Bodrum', title:'Orak Island day', note:'A boat day for clear water, swimming stops and lunch. Confirm the operator and departure details closer to the time.', items:[['Orak Island boat trip','Planned'],['Lunch and swimming stops','Planned']] },
  { date:'27 MAY · THURSDAY', place:'Bodrum', title:'A day with no agenda', note:'Resort day. No plans by design.', items:[['Pool, beach and resort time','Planned']] },
  { date:'28 MAY · FRIDAY', place:'Bodrum', title:'A little exploring, perhaps', note:'Keep this open for a beach club if the experience and pricing feel worthwhile. Otherwise, another easy resort day.', items:[['Beach club','Potential'],['Resort day','Potential']] },
  { date:'29 MAY · SATURDAY', place:'Bodrum → Istanbul', title:'The flexible final evening', note:'A relaxed final day in Bodrum. A late flight to Istanbul is a possible option to position for the international flight the following morning.', items:[['Resort time / check-out','Planned'],['Late Bodrum–Istanbul flight','To confirm'],['Overnight in Istanbul if needed','Potential']] },
  { date:'30 MAY · SUNDAY', place:'Journey home', title:'Homeward bound', note:'International departure from Istanbul in the morning. Flight details and connection timings still need to be confirmed.', items:[['International return flight','To book']] },
]
export const restaurants = [
  {name:'Hafiz Mustafa',type:'Dessert & Turkish sweets',area:'Istanbul',note:'A classic stop for baklava and other Turkish treats.'},
  {name:'Antakya Mutfagi',type:'Turkish cuisine',area:'Istanbul',note:'On the food shortlist.'},
  {name:'Sehzade Cag Kebap',type:'Kebab',area:'Istanbul',note:'A specialist kebab stop.'},
  {name:'Kosk Kebap',type:'Kebab',area:'Istanbul',note:'On the food shortlist.'},
  {name:'Boac Istanbul',type:'Restaurant',area:'Istanbul',note:'On the food shortlist.'},
  {name:'Resat Efendi',type:'Restaurant',area:'Istanbul',note:'On the food shortlist.'},
  {name:'Mahir Lokantasi',type:'Michelin Guide restaurant',area:'Istanbul',note:'Worth checking menus and availability.'},
  {name:'Minoa Pera Cafe',type:'Cafe & bookshop',area:'Istanbul',note:'A relaxed café stop.'},
  {name:'Azat Usta',type:'Wrap / casual meal',area:'Karaköy',note:'Possible first-night dinner option.'},
  {name:'Tarihi Dürüm',type:'Wrap / casual meal',area:'Istanbul',note:'Alternative first-night dinner option.'},
  {name:'Gallant',type:'Dessert',area:'Istanbul',note:'On the list for a St Sebastian cheesecake stop.'},
]
export const explore = [
  {name:'Hagia Sophia',area:'Sultanahmet',kind:'Landmark'},
  {name:'Blue Mosque & Sultanahmet Square',area:'Sultanahmet',kind:'Landmark'},
  {name:'Basilica Cistern',area:'Sultanahmet',kind:'Historic site'},
  {name:'Grand Bazaar',area:'Fatih',kind:'Market'},
  {name:'Spice Bazaar',area:'Eminönü',kind:'Market'},
  {name:'Dolmabahçe Palace',area:'Beşiktaş',kind:'Palace'},
  {name:'Kadıköy ferry and neighbourhood',area:'Asian side',kind:'Experience'},
  {name:'Taksim Square & nostalgic tram',area:'Beyoğlu',kind:'Must do'},
  {name:'Galataport',area:'Karaköy',kind:'Waterfront'},
  {name:'Orak Island',area:'Bodrum',kind:'Boat trip'},
]
