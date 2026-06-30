import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20need%20a%20railway%20station%20taxi%20transfer%20in%20Goa';

export const metadata: Metadata = {
  title: 'Goa Railway Station Taxi – Madgao, Vasco, Karmali & Thivim | EzyGoa',
  description:
    'Taxi transfers from all Goa railway stations: Madgao, Vasco da Gama, Karmali (Old Goa) & Thivim. 24×7 railway pickup and drop service across Goa. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/services/railway-transfers/` },
  openGraph: {
    title: 'Goa Railway Station Taxi – All 4 Stations Covered',
    description: '24×7 taxi pickups from Madgao, Vasco, Karmali & Thivim railway stations. Train delays accommodated.',
    url: `${SITE}/services/railway-transfers/`,
    images: [{ url: '/images/railway-transfer.jpg', alt: 'EzyGoa taxi at a Goa railway station' }],
  },
};

const faqItems = [
  {
    q: 'Which railway stations in Goa do you serve?',
    a: "We serve all four major railway stations in Goa: Madgao (Margao) — the busiest; Vasco da Gama — near Dabolim Airport; Karmali — the closest station to Old Goa and Panaji; and Thivim — the nearest major station to Mapusa and North Goa beaches. We can also arrange pickups from smaller stations on request.",
  },
  {
    q: 'What if my train arrives late at night?',
    a: "We operate 24 hours a day, 7 days a week, including late-night and early-morning arrivals. There is no extra charge for off-hours. Share your train number when booking and we will monitor the live status to ensure the driver is there when you arrive.",
  },
  {
    q: 'How do I find my driver at a Goa railway station?',
    a: "Your EzyGoa driver will be waiting outside the station exit with a name board displaying your name. We will also share the driver's mobile number via WhatsApp before your journey so you can call directly if needed.",
  },
  {
    q: 'Can you arrange a pickup from Thivim station to Calangute or Baga?',
    a: "Yes. Thivim (Thivim Railway Station / Mapusa Road) is the preferred alighting station for North Goa travellers. From Thivim, the drive to Calangute takes about 20–25 minutes and to Baga about the same. We cover this route regularly.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services/` },
    { '@type': 'ListItem', position: 3, name: 'Railway Transfers', item: `${SITE}/services/railway-transfers/` },
  ],
};

const stations = [
  {
    name: 'Madgao (Margao)',
    zone: 'South Goa',
    trains: 'Busiest Goa station; serves Rajdhani, Shatabdi, Jan Shatabdi, Konkan Railway expresses.',
    popular: 'Colva, Benaulim, Palolem, Panaji',
    approx: '~25 km to Colva Beach',
  },
  {
    name: 'Vasco da Gama',
    zone: 'South Goa',
    trains: 'Terminus station; close to Dabolim Airport.',
    popular: 'Panaji, Dabolim Airport, Margao',
    approx: '~4 km to Dabolim Airport',
  },
  {
    name: 'Karmali (Old Goa)',
    zone: 'Central Goa',
    trains: 'Nearest major station to Panaji and Old Goa heritage sites.',
    popular: 'Panaji, Old Goa churches, Calangute',
    approx: '~12 km to Panaji',
  },
  {
    name: 'Thivim (Mapusa Road)',
    zone: 'North Goa',
    trains: 'Best station for North Goa beaches; served by most Konkan Railway trains.',
    popular: 'Mapusa, Calangute, Baga, Anjuna, Vagator',
    approx: '~12 km to Mapusa',
  },
];

export default function RailwayTransfersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services/" className="hover:text-white transition-colors">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Railway Transfers</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Goa Railway Station Taxi – Transfers From All 4 Stations
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Taxi pickups and drop-offs at Madgao, Vasco da Gama, Karmali, and Thivim railway stations — available 24×7 with train-delay accommodation.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-8">
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/railway-transfer.jpg"
                  alt="EzyGoa taxi driver waiting outside Thivim railway station in Goa for passenger pickup"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">Train Travel to Goa? We&rsquo;ve Got Your Last Mile</h2>
                <p className="text-slate-600 leading-relaxed">
                  Goa is well connected to the Indian rail network through the Konkan Railway and South Western Railway lines. Millions of travellers choose to arrive in Goa by train each year, attracted by the scenic coastal route, comfortable overnight journeys, and affordable fares. Once you step off the train, though, the question of getting to your hotel or resort can feel daunting — especially if you are unfamiliar with the state.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  EzyGoa Taxi Services takes the stress out of that last mile. We provide professional railway station taxi transfers from all four major Goa stations — Madgao, Vasco da Gama, Karmali, and Thivim — to any destination across Goa. Book in advance, share your train number, and we will take care of the rest.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Train Delay? No Problem</h2>
                <p className="text-slate-600 leading-relaxed">
                  Indian Railways schedules do not always go to plan. Delays of 30 minutes, an hour, or even longer are not uncommon. With EzyGoa, you never have to worry. When you share your train number at booking, our system tracks it live. Your driver is updated in real time, so they will be at the station when you arrive — not when you were originally scheduled to arrive. There are no additional waiting charges for the first 60 minutes beyond the scheduled arrival time.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Late-night arrivals are handled just the same as mid-afternoon ones. There is no surcharge for after-midnight or before-dawn pickups. Our drivers operate in shifts around the clock.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Which Station Should I Use?</h2>
                <p className="text-slate-600 leading-relaxed">
                  The station closest to your destination determines which to alight at. North Goa beach travellers (Calangute, Baga, Anjuna, Vagator, Candolim) should alight at <strong>Thivim</strong>. Those headed to Panaji or Old Goa should consider <strong>Karmali</strong>. South Goa visitors (Colva, Benaulim, Palolem, Agonda) should use <strong>Madgao</strong>. Travellers connecting to Dabolim Airport will find <strong>Vasco da Gama</strong> station the closest.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our drivers can also pick you up from any station and drop you at another Goa station if you need to catch a connecting service — just let us know your itinerary.
                </p>
              </div>

              {/* Station cards */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">The Four Goa Railway Stations</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {stations.map((s) => (
                    <div key={s.name} className="card p-5">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl" aria-hidden="true">🚉</span>
                        <div>
                          <h3 className="font-bold text-brand-navy">{s.name}</h3>
                          <span className="text-xs text-brand-sky font-medium">{s.zone}</span>
                          <p className="text-xs text-slate-600 mt-2">{s.trains}</p>
                          <p className="text-xs text-slate-700 mt-1"><strong>Popular drop-offs:</strong> {s.popular}</p>
                          <p className="text-xs text-slate-500 mt-1">{s.approx}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vehicles + pricing */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-3">Vehicles &amp; Pricing</h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  All standard taxi vehicles from our fleet are available for railway transfers — Dzire (4 passengers), Ertiga MPV (6 passengers), Innova Crysta (7 passengers). For groups of 8 or more, request a Tempo Traveller or mini bus. Luggage assistance is included. <strong>Contact us for current rates</strong> — pricing depends on vehicle type and destination.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Book a Railway Transfer
                  </a>
                  <Link href="/fleet/" className="btn-secondary text-sm py-2.5">View Fleet</Link>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Frequently Asked Questions</h2>
                <ServicePageFAQ items={faqItems} />
              </div>
            </article>

            <aside className="space-y-6">
              <div className="bg-brand-navy rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-4">Book a Station Transfer</h3>
                <div className="space-y-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Book on WhatsApp
                  </a>
                  <a href="tel:+917406008393"
                    className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                    +91-7406008393
                  </a>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {['24×7 — no night surcharge','Train delay monitoring','All 4 stations covered','Name board at exit','Luggage assistance'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-5">
                <h3 className="font-bold text-brand-navy mb-3 text-sm uppercase tracking-wide">Related Services</h3>
                <ul className="space-y-2">
                  <li><Link href="/services/mopa-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Mopa Airport Taxi</Link></li>
                  <li><Link href="/services/dabolim-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Dabolim Airport Taxi</Link></li>
                  <li><Link href="/services/tempo-traveller-hire/" className="text-brand-blue text-sm hover:underline">→ Tempo Traveller Hire</Link></li>
                  <li><Link href="/sightseeing/" className="text-brand-blue text-sm hover:underline">→ Goa Sightseeing Tours</Link></li>
                  <li><Link href="/contact/" className="text-brand-blue text-sm hover:underline">→ Full Booking Form</Link></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
