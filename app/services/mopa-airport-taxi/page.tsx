import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20need%20a%20taxi%20to%2Ffrom%20Mopa%20Goa%20International%20Airport';

export const metadata: Metadata = {
  title: 'Mopa Airport Taxi – Goa International Airport Transfer | EzyGoa',
  description:
    'Book a reliable taxi to/from Mopa Goa International Airport (GOX). 24×7 airport transfers to Calangute, Baga, Anjuna, Panaji & all of Goa. Flight tracking included. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/services/mopa-airport-taxi/` },
  openGraph: {
    title: 'Mopa Airport Taxi – Goa International Airport Transfer',
    description:
      '24×7 taxi transfers to/from Mopa Airport. Flight tracking, meet & greet, all Goa destinations covered.',
    url: `${SITE}/services/mopa-airport-taxi/`,
    images: [{ url: '/images/mopa-airport-taxi.jpg', alt: 'EzyGoa taxi at Mopa Goa International Airport' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mopa Airport Taxi – EzyGoa',
    description: '24×7 taxi transfers to/from Mopa Goa International Airport. Book via WhatsApp.',
  },
};

const faqItems = [
  {
    q: 'How far is Mopa Airport from Calangute and Baga?',
    a: "Mopa Goa International Airport (GOX) is approximately 27 km from Calangute Beach and 25 km from Baga Beach, making the drive around 30–40 minutes under normal traffic conditions. The airport is located in North Goa, which puts it conveniently close to most North Goa resort areas.",
  },
  {
    q: 'Do you wait if my flight is delayed?',
    a: "Yes. We monitor your flight in real time. If your flight is delayed, your driver will be updated automatically and will wait at the arrivals hall — there is no additional charge for the first 60 minutes of flight-delay waiting. We will never leave you stranded.",
  },
  {
    q: 'How do I identify my EzyGoa driver at Mopa Airport?',
    a: "Your driver will be waiting in the arrivals area holding a name board with your name clearly displayed. Once we confirm your booking via WhatsApp, we will also share the driver's name and mobile number so you can call directly if needed.",
  },
  {
    q: 'Which vehicles are available for Mopa airport transfers?',
    a: "We offer the Maruti Dzire sedan (up to 4 passengers with 2–3 bags), the Ertiga MPV (up to 6 passengers), and the Toyota Innova Crysta (up to 7 passengers with 4–5 bags). For larger groups, a Tempo Traveller or mini-bus can be arranged with advance notice.",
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
    { '@type': 'ListItem', position: 3, name: 'Mopa Airport Taxi', item: `${SITE}/services/mopa-airport-taxi/` },
  ],
};

const taxiServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  name: 'Mopa Airport Taxi – EzyGoa Taxi Services',
  description: '24×7 taxi transfer service to and from Mopa Goa International Airport (GOX).',
  provider: {
    '@type': 'LocalBusiness',
    name: 'EzyGoa Taxi Services',
    telephone: '+91-7406008393',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mapusa',
      addressRegion: 'Goa',
      postalCode: '403510',
      addressCountry: 'IN',
    },
  },
  areaServed: { '@type': 'State', name: 'Goa' },
};

const distances = [
  { place: 'Mapusa', km: '~15 km', time: '~20 min' },
  { place: 'Calangute Beach', km: '~27 km', time: '~35 min' },
  { place: 'Baga Beach', km: '~25 km', time: '~30 min' },
  { place: 'Anjuna Beach', km: '~30 km', time: '~40 min' },
  { place: 'Panaji (Panjim)', km: '~40 km', time: '~50 min' },
  { place: 'Candolim', km: '~23 km', time: '~30 min' },
  { place: 'Margao (South Goa)', km: '~85 km', time: '~100 min' },
  { place: 'Vasco da Gama', km: '~95 km', time: '~110 min' },
];

export default function MopaAirportTaxiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(taxiServiceSchema) }} />

      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services/" className="hover:text-white transition-colors">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Mopa Airport Taxi</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Mopa Airport Taxi – Goa International Airport Transfer
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            24×7 reliable taxi service to and from Mopa Goa International Airport (GOX) — with real-time flight tracking and meet-and-greet service.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Article */}
            <article className="lg:col-span-2 space-y-8">
              {/* Hero Image */}
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/mopa-airport-taxi.jpg"
                  alt="EzyGoa taxi waiting at Mopa Goa International Airport arrivals, ready for passenger transfer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              {/* Body Copy */}
              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">Your Trusted Taxi Partner at Mopa Airport</h2>
                <p className="text-slate-600 leading-relaxed">
                  Mopa Goa International Airport (IATA: GOX), inaugurated in late 2022, has quickly become the primary airport for North Goa travellers. Situated in the Pernem taluka near Mopa village, the airport serves direct flights from major Indian cities including Delhi, Mumbai, Bangalore, Hyderabad, and Kolkata, as well as international charter and scheduled services.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  EzyGoa Taxi Services provides seamless airport transfer to and from Mopa Airport around the clock — 24 hours a day, 365 days a year. Whether you land at 3 AM after a red-eye flight or depart on the last flight of the evening, our drivers are ready and waiting. We never charge extra for odd-hour rides.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">How Our Mopa Airport Transfer Works</h2>
                <p className="text-slate-600 leading-relaxed">
                  Book your taxi via WhatsApp or phone, and we will confirm your driver details before your travel day. Our driver will arrive at Mopa Airport&rsquo;s arrivals hall with a name board displaying your name — so you can spot them the moment you clear customs. We monitor your flight&rsquo;s live status; if your flight is delayed, your driver will be updated automatically and will wait without any extra charge (up to 60 minutes for flight delays).
                </p>
                <p className="text-slate-600 leading-relaxed">
                  For departures, we calculate the ideal pickup time based on your flight schedule and traffic conditions, ensuring you reach Mopa Airport well ahead of check-in. All our vehicles are air-conditioned and maintained to a high standard, so you can relax from the moment you step in.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Destinations Covered from Mopa Airport</h2>
                <p className="text-slate-600 leading-relaxed">
                  We transfer passengers from Mopa Airport to every corner of Goa — from the beach resorts of North Goa to the quiet shores of South Goa. Popular destinations include Calangute, Baga, Anjuna, Vagator, Panaji, Mapusa, Candolim, Arpora, Saligao, and Porvorim. For South Goa destinations (Margao, Colva, Palolem, Vasco), we offer the same professional service, simply with a longer drive.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  We also provide return transfers — when it&rsquo;s time to head back to the airport, book your departure taxi in advance so you never worry about missing your flight.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Vehicles Available for Airport Transfers</h2>
                <p className="text-slate-600 leading-relaxed">
                  Choose the right vehicle for your group. Solo travellers and couples prefer our Maruti Dzire sedan for its comfortable ride and generous boot space. Families of up to 6 opt for the Ertiga MPV, while larger groups and those with bulky luggage choose the Toyota Innova Crysta. For group airport transfers of 8 or more, our Tempo Travellers and mini buses are available.
                </p>
              </div>

              {/* Distance Table */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-4">Distance &amp; Travel Time from Mopa Airport</h2>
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
                <p className="text-xs text-slate-500 mt-2">Travel times are approximate and may vary with traffic conditions.</p>
              </div>

              {/* Pricing */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-2">Pricing</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Fares are quoted upfront with no hidden charges or surge pricing. Toll fees (if applicable on the route) are payable separately. <strong>Contact us for current rates</strong> — we tailor the fare to your vehicle choice and destination.
                </p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Get a Quote on WhatsApp
                  </a>
                  <a href="tel:+917406008393" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                    Call +91-7406008393
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Frequently Asked Questions</h2>
                <ServicePageFAQ items={faqItems} />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Quick Book */}
              <div className="bg-brand-navy rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-4">Book Your Mopa Airport Taxi</h3>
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
                  {['24×7 availability','Real-time flight tracking','Meet & greet with name board','No hidden charges','AC vehicles'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related pages */}
              <div className="card p-5">
                <h3 className="font-bold text-brand-navy mb-3 text-sm uppercase tracking-wide">Related Services</h3>
                <ul className="space-y-2">
                  <li><Link href="/services/dabolim-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Dabolim Airport Taxi</Link></li>
                  <li><Link href="/services/railway-transfers/" className="text-brand-blue text-sm hover:underline">→ Railway Station Transfers</Link></li>
                  <li><Link href="/services/tempo-traveller-hire/" className="text-brand-blue text-sm hover:underline">→ Tempo Traveller Hire</Link></li>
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
