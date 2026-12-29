import { useEffect, useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, ChevronDown, Compass, MapPin, Menu, Plane, Utensils, X, Luggage, Sun, Waves, Camera, Wallet, FileText } from 'lucide-react'
import { days, explore, restaurants, trip } from './content'

type Tab = 'Overview' | 'Itinerary' | 'Explore' | 'Food guide' | 'Travel notes' | 'Packing list'
const tabs: Tab[] = ['Overview', 'Itinerary', 'Explore', 'Food guide', 'Travel notes', 'Packing list']
const pageMeta: Record<Tab, { title: string; kicker: string; intro: string }> = {
  Overview: { title: 'The big picture', kicker: 'THE JOURNEY', intro: 'Ten days between Istanbul’s restless energy and the slower rhythm of the Aegean coast.' },
  Itinerary: { title: 'Days worth remembering', kicker: 'THE ITINERARY', intro: 'A day-by-day plan with room to wander. Nothing is overbooked, and the possibilities stay on the page.' },
  Explore: { title: 'A little more Turkey', kicker: 'PLACES & EXPERIENCES', intro: 'Landmarks, neighbourhoods and blue-water escapes to keep in the mix.' },
  'Food guide': { title: 'Come hungry', kicker: 'THE FOOD GUIDE', intro: 'A running shortlist of Turkish tables, casual bites, coffee stops and something sweet.' },
  'Travel notes': { title: 'The details, as they land', kicker: 'TRAVEL NOTES', intro: 'Bookings, connections and the decisions that will bring the trip together.' },
  'Packing list': { title: 'Pack for the Aegean', kicker: 'THE PRE-TRIP EDIT', intro: 'A practical list for city exploring, resort days and a little birthday sparkle.' },
}
const sectionVisuals: Partial<Record<Tab, { image: string; alt: string; label: string; caption: string }>> = {
  Itinerary: { image: 'https://cdn.yerelrehber.com/uploads/2023/63eb781b72585_1676376091.jpg', alt: 'The nostalgic red tram travelling along Istiklal Avenue in Istanbul', label: '01 / THE CITY IN MOTION', caption: 'A day out in Istanbul' },
  Explore: { image: 'https://www.pelago.com/img/products/TR-Turkey/bodrum-orak-island-turkish-maldives-boat-trip/e8b181db-0e44-4acf-b12c-af046cad407f_bodrum-orak-island-turkish-maldives-boat-trip-xlarge.webp', alt: 'Boats floating in the clear turquoise water around Orak Island near Bodrum', label: '02 / OUT ON THE AEGEAN', caption: 'Orak Island, Bodrum' },
  'Food guide': { image: 'https://findingfoodfluency.wordpress.com/wp-content/uploads/2022/04/van-kahvalti-evi-istanbul-breakfast-restaurant-spread.jpg', alt: 'A generous Turkish breakfast spread with tea, breads, eggs, cheeses and small plates', label: '03 / AT THE TABLE', caption: 'Come hungry' },
  'Travel notes': { image: 'https://shahitravels.com/assets/images/visa-flatlay.png', alt: 'Passport, boarding pass, map and travel notebook laid out together', label: '04 / THE DETAILS', caption: 'All the little things, in one place' },
  'Packing list': { image: 'https://assets.glamour.de/photos/648ac45165f97d7cb05a59e0/1%3A1/w_775%2Cc_limit/150623-koffer-pack-5-geniale-tricks-GettyImages-1419610165.jpg', alt: 'An open suitcase neatly packed with folded clothes and travel essentials', label: '05 / READY TO GO', caption: 'A suitcase in progress' },
}
const slug = (tab: Tab) => tab.toLowerCase().replace(/ /g, '-')
const tabFromHash = (): Tab => {
  const key = window.location.hash.replace(/^#\/?/, '')
  return tabs.find(t => slug(t) === key) || 'Overview'
}
const statusClass = (s: string) => s.toLowerCase().replace(/ /g, '-')
function Status({ value }: { value: string }) { return <span className={'status ' + statusClass(value)}>{value}</span> }
const packingGroups = [
  { title: 'Travel essentials', icon: FileText, items: ['Passport and a digital copy', 'Travel insurance details', 'Flight and hotel confirmations', 'Bank cards and a little Turkish lira', 'Driving licence, if needed', 'Visa / entry requirements checked before departure'] },
  { title: 'Clothing & beach', icon: Sun, items: ['Light outfits for warm days', 'Comfortable walking shoes', 'Sandals or slides', 'Swimwear (at least two sets)', 'Cover-up for the beach and pool', 'A light layer for evenings', 'One birthday dinner outfit', 'Sunglasses, hat and beach bag'] },
  { title: 'Toiletries & health', icon: Waves, items: ['High-SPF sunscreen and after-sun', 'Everyday toiletries and skincare', 'Personal medication and prescriptions', 'Plasters and a small travel first-aid kit', 'Insect repellent'] },
  { title: 'Tech & extras', icon: Camera, items: ['Phone and charging cable', 'Power bank', 'Universal adapter (Turkey uses Type C and F sockets)', 'Headphones', 'eSIM / roaming arranged', 'Waterproof phone pouch for boat day', 'A small day bag'] },
]
const reminders = ['Check passport validity and entry requirements for your passport before booking / departure.', 'Arrange travel insurance and save the emergency contact details offline.', 'Confirm baggage allowance for both international and domestic flights.', 'Book the Istanbul–Bodrum flight and decide on the 29 May positioning flight.', 'Confirm airport transfers and the hotel check-in / check-out details.', 'Book the Gracee Istanbul dinner cruise for 23 May.', 'Tell the bank about travel plans and check card foreign transaction fees.', 'Download offline maps and keep hotel addresses handy.', 'Check mobile data / eSIM coverage before leaving South Africa.']

export default function App() {
  const [tab, setTab] = useState<Tab>(tabFromHash)
  const [openDay, setOpenDay] = useState(2)
  const [done, setDone] = useState<string[]>([])
  const [mobile, setMobile] = useState(false)
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [packed, setPacked] = useState<string[]>([])
  const [remembered, setRemembered] = useState<string[]>([])
  const navigate = (next: Tab) => {
    if (next !== tab) window.location.hash = '/' + slug(next)
    setTab(next); setMobile(false); window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  useEffect(() => {
    const sync = () => { setTab(tabFromHash()); setMobile(false) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    const target = new Date('2027-05-21T00:00:00+02:00').getTime()
    const tick = () => {
      const diff = Math.max(0, target - Date.now())
      setCountdown({ days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 })
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    document.title = pageMeta[tab].title + ' | 30 in Turkey · May 2027'
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', pageMeta[tab].intro)
    const theme = document.querySelector('meta[name="theme-color"]')
    if (theme) theme.setAttribute('content', tab === 'Itinerary' ? '#123d73' : tab === 'Explore' ? '#087f82' : tab === 'Food guide' ? '#b94e32' : tab === 'Travel notes' ? '#bd8a25' : '#f5eddf')
  }, [tab])
  const toggle = (key: string) => setDone(old => old.includes(key) ? old.filter(x => x !== key) : [...old, key])
  const togglePacked = (key: string) => setPacked(old => old.includes(key) ? old.filter(x => x !== key) : [...old, key])
  const toggleRemembered = (key: string) => setRemembered(old => old.includes(key) ? old.filter(x => x !== key) : [...old, key])
  const meta = pageMeta[tab]
  return <div className={'site page-' + slug(tab)}>
    <header className="topbar">
      <a className="wordmark" href="#/overview" onClick={() => navigate('Overview')}>30 <span>IN</span> TURKEY <i>№ 01</i></a>
      <button className="menu-toggle" onClick={() => setMobile(!mobile)} aria-label="Toggle navigation">{mobile ? <X /> : <Menu />}</button>
      <nav className={mobile ? 'nav open' : 'nav'} aria-label="Main navigation">
        {tabs.map(t => <a key={t} href={'#/' + slug(t)} className={tab === t ? 'active' : ''} aria-current={tab === t ? 'page' : undefined} onClick={e => { e.preventDefault(); navigate(t) }}>{t}</a>)}
      </nav>
      <div className="top-date">21—30 MAY <b>2027</b></div>
    </header>
    <main id="top">
      <section className="page-banner">
        <div className="banner-copy"><div className="eyebrow"><span />{meta.kicker}<span /></div><h1>{meta.title.split(' ').slice(0, -1).join(' ')} <i>{meta.title.split(' ').slice(-1)}</i></h1><p>{meta.intro}</p><div className="banner-foot"><span><CalendarDays size={15} /> {trip.start} — {trip.end}</span><span><MapPin size={15} /> ISTANBUL / BODRUM</span></div></div>
        {tab === 'Overview' ? <div className="destination-pair">
          <figure className="destination-photo istanbul-photo"><img src="https://cloudinary.hbs.edu/hbsit/image/fetch/q_auto/f_webp/https%3A%2F%2Fwww.hbs.edu%2Fctfassets%2Fpublic%2Fimages%2F5vL9AXq4Le25hZVJrMIHzh-asset%2Fjones-turkey-2800%2520x%25201296.jpg" alt="Galata Tower and Istanbul skyline across the Bosphorus" /><figcaption><span>01 / THE CITY</span><b>Istanbul</b></figcaption></figure>
          <figure className="destination-photo bodrum-photo"><img src="https://static.independent.co.uk/s3fs-public/thumbnails/image/2017/08/23/09/bodrum.jpg?fit=crop&height=1200&width=1200" alt="Turquoise Bodrum bay with whitewashed houses and bougainvillea" /><figcaption><span>02 / THE COAST</span><b>Bodrum</b></figcaption></figure>
          <div className="photo-note">A CITY TO GET LOST IN. A COAST TO SLOW DOWN IN.</div>
        </div> : <div className="section-visual">
          <img src={sectionVisuals[tab]?.image} alt={sectionVisuals[tab]?.alt} />
          <div className="section-visual-shade" />
          <div className="section-visual-caption"><span>{sectionVisuals[tab]?.label}</span><b>{sectionVisuals[tab]?.caption}</b></div>
        </div>}
                <div className="banner-index"><span>30 / 05 / 27</span><span>PERSONAL TRAVEL JOURNAL</span></div>
      </section>
      <div className="content" key={tab}>
        {tab === 'Overview' && <>
          <section className="countdown-strip"><div><div className="eyebrow dark">THE COUNTDOWN IS ON</div><h2>Until take-off.</h2><p>South Africa to Istanbul · 21 May 2027</p></div><div className="countdown-units">{[['days', countdown.days], ['hours', countdown.hours], ['minutes', countdown.minutes], ['seconds', countdown.seconds]].map(([label, value]) => <div className="count-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div></section>
          <div className="section-heading"><div><div className="eyebrow dark">THE PLAN, SO FAR</div><h2>Two places. One big birthday.</h2></div><p>City days, sea air, excellent food and just enough adventure. The balance is the point.</p></div>
          <div className="hotel-grid">{trip.hotels.map((h, i) => <article className="hotel-card" key={h.name}><div className="hotel-number">0{i + 1} / THE STAY</div><div className="hotel-city">{h.city}</div><h3>{h.name}</h3><div className="hotel-bottom"><span>{h.dates} 2027</span><Status value={h.status} /></div></article>)}</div>
          <div className="overview-lower"><div className="next-up"><div className="eyebrow dark">THE HIGHLIGHTS</div><h2>Already looking forward to…</h2>{[['23 May', 'Istanbul by day, dinner cruise by night'], ['25 May', 'Birthday celebrations in Bodrum'], ['26 May', 'A boat day around Orak Island']].map(x => <div className="highlight" key={x[0]}><span>{x[0]}</span><b>{x[1]}</b><ArrowUpRight size={15} /></div>)}</div><aside className="booking-note"><Plane size={20} /><div className="eyebrow dark">STILL TO ARRANGE</div><h3>Flights & final details.</h3><p>International and domestic flights are not booked yet. A late Bodrum–Istanbul flight on 29 May remains an option ahead of the morning departure on the 30th.</p><button className="text-link" onClick={() => navigate('Travel notes')}>OPEN TRAVEL NOTES <ArrowUpRight size={15} /></button></aside></div>
        </>}
        {tab === 'Itinerary' && <><div className="section-heading"><div><div className="eyebrow dark">DAY BY DAY</div><h2>Let the days unfold.</h2></div><p>Tap any day to open it. Tick off ideas as plans become real.</p></div><div className="timeline">{days.map((d, i) => <article className={'day ' + (openDay === i ? 'expanded' : '')} key={d.date}><button className="day-head" onClick={() => setOpenDay(openDay === i ? -1 : i)}><span className="day-date">{d.date}</span><span className="day-place">{d.place}</span><span className="day-title">{d.title}</span><ChevronDown className="chevron" size={18} /></button>{openDay === i && <div className="day-body"><p>{d.note}</p><div className="activity-list">{d.items.map(([name, status]) => <div className="activity" key={name}><button className={'check ' + (done.includes(name) ? 'checked' : '')} onClick={() => toggle(name)} aria-label={'Mark ' + name + ' complete'}>{done.includes(name) && <Check size={12} />}</button><span className={done.includes(name) ? 'completed' : ''}>{name}</span><Status value={status} /></div>)}</div></div>}</article>)}</div></>}
        {tab === 'Explore' && <><div className="section-heading"><div><div className="eyebrow dark">SAVE FOR LATER</div><h2>Places on the list.</h2></div><p>These are options to work into the days, not a rigid checklist. Taksim and the nostalgic tram are a must.</p></div><div className="explore-grid">{explore.map((p, i) => <article className="explore-card" key={p.name}><span className="explore-no">0{i + 1}</span><div><div className="eyebrow dark">{p.kind}</div><h3>{p.name}</h3><p><MapPin size={13} />{p.area}</p></div>{p.kind === 'Must do' && <Status value="Must do" />}</article>)}</div></>}
        {tab === 'Food guide' && <><div className="section-heading"><div><div className="eyebrow dark">A TABLE IN TURKEY</div><h2>Good food is the plan.</h2></div><p>A living shortlist of restaurants, cafés and sweet stops. Check opening times and reservations closer to the trip.</p></div><div className="food-grid">{restaurants.map((r, i) => <article className="food-card" key={r.name}><div className="food-top"><span>0{i + 1}</span><span>{r.area}</span></div><h3>{r.name}</h3><div className="food-type">{r.type}</div><p>{r.note}</p></article>)}</div></>}
        {tab === 'Travel notes' && <><div className="section-heading"><div><div className="eyebrow dark">THE PRACTICAL DETAILS</div><h2>Before we take off.</h2></div><p>Bookings, connections and decisions to fill in as the trip comes together.</p></div><div className="notes-grid"><article className="note-card"><Plane /><div className="eyebrow dark">FLIGHTS</div><h3>Not booked yet</h3><ul><li>South Africa → Istanbul, departing 21 May</li><li>Istanbul → Bodrum, 24 May</li><li>Possible Bodrum → Istanbul late on 29 May</li><li>Istanbul → South Africa, morning of 30 May</li></ul></article><article className="note-card"><CalendarDays /><div className="eyebrow dark">CONFIRMED STAYS</div><h3>Hotels</h3><ul><li>Nabu Hotel, Istanbul · 22–24 May</li><li>Mirada Exclusive Bodrum · 24–29 May</li></ul><p className="small-note">Gracee Istanbul dinner cruise on 23 May is planned, but still needs booking.</p></article><article className="note-card"><Compass /><div className="eyebrow dark">KEEP FLEXIBLE</div><h3>Open decisions</h3><ul><li>Dubai stopover, depending on flight prices</li><li>Late flight to Istanbul on 29 May</li><li>Beach club on 28 May, subject to value</li><li>Return-night accommodation if required</li></ul></article></div></>}
        {tab === 'Packing list' && <><div className="section-heading"><div><div className="eyebrow dark">THE PRE-TRIP EDIT</div><h2>Don't leave the little things.</h2></div><p>Tick items as they go into the suitcase. Your progress stays on this page while it is open.</p></div><div className="packing-progress"><span>{packed.length} of {packingGroups.reduce((n,g)=>n+g.items.length,0)} items packed</span><div><i style={{width: (packed.length / packingGroups.reduce((n,g)=>n+g.items.length,0) * 100) + '%'}} /></div></div><div className="packing-grid">{packingGroups.map(group => <section className="packing-group" key={group.title}><div className="packing-title"><group.icon size={19} /><h3>{group.title}</h3></div>{group.items.map(item => <label className={'packing-item ' + (packed.includes(item) ? 'is-packed' : '')} key={item}><input type="checkbox" checked={packed.includes(item)} onChange={() => togglePacked(item)} /><span className="custom-check">{packed.includes(item) && <Check size={12} />}</span><span>{item}</span></label>)}</section>)}</div><section className="remember-section"><div className="eyebrow dark">A FEW THINGS TO REMEMBER</div><h2>Before the passport comes out.</h2><div className="remember-list">{reminders.map((item,i) => <label className={'remember-item ' + (remembered.includes(item) ? 'is-packed' : '')} key={item}><input type="checkbox" checked={remembered.includes(item)} onChange={() => toggleRemembered(item)} /><span className="custom-check">{remembered.includes(item) && <Check size={12} />}</span><span>{item}</span></label>)}</div></section></>}
      </div>
    </main>
    <footer><span>30 IN TURKEY · MAY 2027</span><span>MADE FOR THE JOURNEY, NOT JUST THE DESTINATION</span></footer>
  </div>
}
