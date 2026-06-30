import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20need%20a%20taxi%20to%2Ffrom%20Dabolim%20Airport%20(GOI)';

export const metadata: Metadata = {
  title: 'Dabolim Airport Taxi – Goa Airport Cab Transfer | EzyGoa',
  description:
    'Book a taxi to/from Dabolim Airport (GOI) in Goa. 24×7 airport transfers to Panaji, Margao, South Goa beaches & North Goa. Flight tracking included. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/services/dabolim-airport-taxi/` },
  openGraph: {
    title: 'Dabolim Airport Taxi – Goa Airport Cab (GOI)',
    description: '24×7 taxi to/from Dabolim Goa Airport (GOI). All destinations covered — Panaji, Margao, beaches.',
    url: `${SITE}/services/dabolim-airport-taxi/`,
    images: [{ url: '/images/dabolim-airport-taxi.jpg', alt: 'EzyGoa taxi at Dabolim Goa Airport' }],
  },
};

const faqItems = [
  {
    q: 'How far is Dabolim Airport from Panaji?',
    a: "Dabolim Airport (GOI) is approximately 30 km from Panaji (Panjim), which typically takes 35–45 minutes by road depending on traffic. From Margao (South Goa's main city), it is around 25 km and about 30–35 minutes.",
  },
  {
    q: 'Do you serve both South Goa and North Goa from Dabolim?',
    a: "Yes, absolutely. We transfer passengers from Dabolim Airport to all destinations across Goa — both North Goa (Calangute, Baga, Anjuna, Candolim, Panaji) and South Goa (Margao, Colva, Benaulim, Palolem, Agonda). Fares vary by distance; contact us for a quote.",
  },
  {
    q: 'What if my flight to Dabolim lands late at night?',
    a: "We operate 24×7, so night arrivals are not a problem. There is no additional night surcharge. Your driver will wait at the arrivals gate — simply share your flight details when booking and we will track the flight live.",
  },
  {
    q: 'Can I book a return transfer from my hotel back to Dabolim Airport?',
    a: "Yes. We recommend booking your return taxi at the same time as your arrival transfer. This way, you have peace of mind about your departure journey. We calculate the ideal pickup time based on your flight and current traffic conditions.",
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
    { '@type': 'ListItem', position: 3, name: 'Dabolim Airport Taxi', item: `${SITE}/services/dabolim-airport-taxi/` },
  ],
};

const distances = [
  { place: 'Vasco da Gama (town)', km: '~4 km', time: '~8 min' },
  { place: 'Panaji (Panjim)', km: '~30 km', time: '~40 min' },
  { place: 'Margao', km: '~25 km', time: '~35 min' },
  { place: 'Colva Beach', km: '~20 km', time: '~30 min' },
  { place: 'Calangute Beach', km: '~35 km', time: '~50 min' },
  { place: 'Baga Beach', km: '~38 km', time: '~55 min' },
  { place: 'Palolem Beach', km: '~65 km', time: '~80 min' },
  { place: 'Mapusa', km: '~42 km', time: '~55 min' },
];

export default function DabolimAirportTaxiPage() {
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
            <span className="text-white" aria-current="page">Dabolim Airport Taxi</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Dabolim Airport Taxi – Goa Airport Cab Service (GOI)
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Comfortable, punctual taxi transfers to and from Dabolim Airport — covering all Goa destinations, with 24×7 availability and live flight tracking.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-8">
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/dabolim-airport-taxi.jpg"
                  alt="EzyGoa taxi cab parked outside Dabolim Goa Airport (GOI) ready for passenger transfer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">Dabolim Airport – Goa&rsquo;s Established Gateway</h2>
                <p className="text-slate-600 leading-relaxed">
                  Dabolim Airport (IATA: GOI), officially known as Goa Airport, has served as Goa&rsquo;s primary aviation hub for decades. Located in the Vasco da Gama area of South Goa, it handles a mix of domestic routes and seasonal international charters. For travellers staying in South Goa or visiting Old Goa, Dabolim is often the preferred entry point.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  EzyGoa Taxi Services provides dedicated airport taxi transfers to and from Dabolim Airport, whether you are arriving on an early morning IndiGo flight or departing on a late-night charter. Our experienced drivers know the Dabolim–Panaji and Dabolim–Margao corridors inside out and can navigate efficiently even during peak tourist season.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Arriving at Dabolim? Here&rsquo;s What to Expect</h2>
                <p className="text-slate-600 leading-relaxed">
                  When you book your arrival transfer with EzyGoa, your driver will be stationed at the Dabolim arrivals hall with a name board before your flight lands. We track your flight&rsquo;s live status — if it is delayed by 30 minutes, an hour, or more, your driver will be informed and will wait without any cancellation fee.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Once you clear baggage claim, walk out to the arrivals area, spot your driver, and you are on your way. Our vehicles are air-conditioned and ready for the journey — whether that is a quick 8-minute drive to Vasco town or a 90-minute trip up the NH66 to Baga Beach.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Covering Both Sides of Goa</h2>
                <p className="text-slate-600 leading-relaxed">
                  While Dabolim sits in South Goa, we ferry passengers to destinations across the entire state. South Goa travellers heading to Margao, Colva, Benaulim, Cavelossim, Palolem, or Agonda will find the journey pleasantly short. North Goa visitors heading to Calangute, Baga, Anjuna, Vagator, Panaji, or Mapusa will have a slightly longer but comfortable drive along the well-maintained NH66.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  For sightseeing enthusiasts, the drive from Dabolim passes close to Old Goa — home to the Basilica of Bom Jesus and Se Cathedral — making it easy to plan a short heritage stop en route to your hotel.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Departure Transfers from Goa to Dabolim</h2>
                <p className="text-slate-600 leading-relaxed">
                  Heading home or to your next destination? Book your departure taxi in advance. We calculate your pickup time based on your flight schedule, check-in deadline, and likely traffic so that you arrive at Dabolim with plenty of time. Payment is made at journey&rsquo;s end — no advance deposit required for standard bookings.
                </p>
              </div>

              {/* Distance Table */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-4">Distance &amp; Travel Time from Dabolim Airport</h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm">
                    <thead className="bg-brand-navy text-white">
                      <tr>
                        <th className="text-left p-3">Destination</th>
                        <th className="text-left p-3">Distance</th>
                        <th className="text-left p-3">Approx. Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {distances.map((d, i) => (
                        <tr key={d.place} className={i % 2 === 0 ? 'bg-white' : 'bg-brand-light'}>
                          <td className="p-3 font-medium text-slate-800">{d.place}</td>
                          <td className="p-3 text-slate-600">{d.km}</td>
                          <td className="p-3 text-slate-600">{d.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-2">Times are approximate and may vary with traffic. Highway NH66 is well-maintained.</p>
              </div>

              {/* Vehicles */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-3">Vehicle Options &amp; Pricing</h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  We match the vehicle to your group size. Solo and couple travellers choose the Maruti Dzire. Families of 4–6 prefer the Ertiga or Innova Crysta. Groups of 7+ can book a Tempo Traveller with advance notice. <strong>Contact us for current rates</strong> — all fares are fixed and quoted before the journey.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Get a Quote on WhatsApp
                  </a>
                  <Link href="/fleet/" className="btn-secondary text-sm py-2.5">View Full Fleet</Link>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Frequently Asked Questions</h2>
                <ServicePageFAQ items={faqItems} />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="bg-brand-navy rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-4">Book Your Dabolim Taxi</h3>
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
                  {['24×7 availability','Live flight tracking','Meet & greet with name board','South & North Goa covered','Fixed upfront fares'].map(f => (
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
                  <li><Link href="/services/railway-transfers/" className="text-brand-blue text-sm hover:underline">→ Railway Station Transfers</Link></li>
                  <li><Link href="/sightseeing/south-goa/" className="text-brand-blue text-sm hover:underline">→ South Goa Sightseeing</Link></li>
                  <li><Link href="/fleet/" className="text-brand-blue text-sm hover:underline">→ View Our Fleet</Link></li>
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
