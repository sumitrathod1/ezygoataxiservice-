import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20book%20the%20South%20Goa%20Sightseeing%20Tour';

export const metadata: Metadata = {
  title: 'South Goa Sightseeing Tour – Basilica, Spice Farm & Mandovi Cruise | EzyGoa',
  description:
    'Book a South Goa sightseeing tour: Basilica of Bom Jesus, Archaeological Museum, Shri Mangeshi Temple, Sahakari Spice Farm, Dona Paula Jetty, Miramar Beach & Mandovi River Cruise. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/sightseeing/south-goa/` },
  openGraph: {
    title: 'South Goa Sightseeing Tour – EzyGoa Taxi Services',
    description:
      'Full-day South Goa tour by cab: Basilica of Bom Jesus, Shri Mangeshi Temple, Sahakari Spice Farm, Dona Paula Jetty, Miramar Beach & Mandovi River Cruise.',
    url: `${SITE}/sightseeing/south-goa/`,
    images: [
      {
        url: '/images/south-goa.jpg',
        alt: 'South Goa sightseeing tour — Basilica of Bom Jesus in Old Goa and Miramar Beach',
      },
    ],
  },
};

const faqItems = [
  {
    q: 'How long does the South Goa sightseeing tour take?',
    a: 'A full South Goa sightseeing tour covering the Basilica of Bom Jesus, Archaeological Museum, Shri Mangeshi Temple, Sahakari Spice Farm, Dona Paula Jetty, Miramar Beach, and the Mandovi River Cruise takes 9 to 11 hours depending on your pace. We recommend starting by 8:30–9:00 AM to comfortably include the spice farm (which is morning-only) and end with the evening Mandovi River Cruise.',
  },
  {
    q: 'Is the Sahakari Spice Farm tour and Mandovi River Cruise included in the cab fare?',
    a: 'The EzyGoa cab fare covers your vehicle and driver for the full day. Entry fees, the spice farm tour, and the Mandovi River Cruise tickets are paid separately at each venue. Spice farm tours typically run from 10 AM to 2 PM and include a traditional Goan lunch. Your driver will help plan the sequence so you do not miss the timings.',
  },
  {
    q: 'Does the South Goa tour include hotel pickup from North Goa hotels?',
    a: 'Yes — we pick you up from your hotel anywhere in Goa, including North Goa. The extra distance from North Goa to South Goa may affect the day-hire rate. Share your hotel location when booking via WhatsApp or call +91-7406008393 and we will give you an accurate quote before confirming.',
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
    { '@type': 'ListItem', position: 2, name: 'Sightseeing', item: `${SITE}/sightseeing/` },
    { '@type': 'ListItem', position: 3, name: 'South Goa Sightseeing', item: `${SITE}/sightseeing/south-goa/` },
  ],
};

const tourStops = [
  {
    emoji: '⛪',
    name: 'Basilica of Bom Jesus',
    sub: 'Old Goa · UNESCO World Heritage',
    desc: 'Completed in 1605, this UNESCO-listed baroque basilica houses the mortal remains of St. Francis Xavier — one of the most revered Christian pilgrimage sites in Asia.',
  },
  {
    emoji: '🏛️',
    name: 'Archaeological Museum of Goa',
    sub: 'Old Goa',
    desc: 'Housed in the Convent of St. Francis of Assisi, this museum holds pre-colonial sculptures, Portuguese governor portraits, and artefacts spanning Goa\'s rich history.',
  },
  {
    emoji: '🛕',
    name: 'Shri Mangeshi Temple',
    sub: 'Ponda',
    desc: "Goa's largest and most visited Hindu temple, dedicated to Lord Mangesh (a form of Shiva). The ornate 18th-century tower and lamp tower are a striking example of Goan Hindu architecture.",
  },
  {
    emoji: '🌿',
    name: 'Sahakari Spice Farm',
    sub: 'Spice Plantation · Ponda',
    desc: 'A working spice plantation with guided walks through cardamom, pepper, vanilla, and cashew plants, followed by a traditional Goan thali lunch served on banana leaves.',
  },
  {
    emoji: '🚢',
    name: 'Dona Paula Jetty',
    sub: 'Singham Point',
    desc: "A scenic jetty at the confluence of the Zuari and Mandovi rivers with views of Mormugao harbour. Made famous as a Bollywood filming location in 'Singham'.",
  },
  {
    emoji: '🏖️',
    name: 'Miramar Beach',
    sub: "Panaji's Beach",
    desc: "Panaji's closest beach — a crescent-shaped stretch along the Mandovi River estuary, popular for evening walks, sunsets, and a refreshing sea breeze.",
  },
  {
    emoji: '🎶',
    name: 'Mandovi River Cruise',
    sub: 'Evening cruise',
    desc: 'A scenic cruise on the Mandovi River featuring Goan folk music, Dekhni dance performances, and sweeping views of Old Goa\'s illuminated skyline at twilight.',
  },
];

const WA_SVG = (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const PHONE_SVG = (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const CHECK_SVG = (
  <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

export default function SouthGoaSightseeingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/sightseeing/" className="hover:text-white transition-colors">Sightseeing</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">South Goa Tour</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            South Goa Sightseeing Tour
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Discover the quieter, spiritual side of Goa — the UNESCO-listed Basilica of Bom Jesus,
            Shri Mangeshi Temple, Sahakari Spice Farm, Dona Paula Jetty, Miramar Beach, and the
            Mandovi River Cruise.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-10">

              {/* Hero Image */}
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/south-goa.jpg"
                  alt="South Goa sightseeing tour: Basilica of Bom Jesus in Old Goa and the serene Miramar Beach at sunset"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
                <p className="absolute bottom-2 right-3 text-xs text-white/60 italic">
                  Images are representative of destinations
                </p>
              </div>

              {/* Intro */}
              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">About This Tour</h2>
                <p className="text-slate-600 leading-relaxed">
                  While North Goa draws visitors with its beaches and nightlife, South Goa offers
                  a more contemplative, culturally rich experience. Our South Goa sightseeing tour
                  takes you to 7 essential destinations that capture this region&rsquo;s depth —
                  from 400-year-old UNESCO heritage churches to fragrant spice farms, ancient Hindu
                  temples, and a magical river cruise at dusk.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  The tour typically begins in Old Goa with the{' '}
                  <strong>Basilica of Bom Jesus</strong> — completed in 1605 and containing the
                  remarkably preserved remains of St. Francis Xavier — and the{' '}
                  <strong>Archaeological Museum of Goa</strong>, which brings the state&rsquo;s
                  pre-colonial and colonial history to life. From Old Goa, the route heads toward{' '}
                  Ponda to visit <strong>Shri Mangeshi Temple</strong>, Goa&rsquo;s largest Hindu
                  temple, and the <strong>Sahakari Spice Farm</strong> for a guided plantation
                  walk and traditional Goan lunch.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  The afternoon winds through <strong>Dona Paula Jetty</strong> (Singham Point)
                  for harbour views, then north to <strong>Miramar Beach</strong> for a sunset
                  stroll along the Mandovi estuary. The day ends perfectly on the water with the{' '}
                  <strong>Mandovi River Cruise</strong> — live Goan folk music, Dekhni dance
                  performances, and the illuminated Old Goa skyline drifting past in the dusk.
                </p>
              </div>

              {/* Tour Includes */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-navy flex-shrink-0"
                    aria-hidden="true"
                  >
                    <svg className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-brand-navy leading-tight">
                      South Goa Sightseeing — Tour Includes
                    </h2>
                    <p className="text-sm text-slate-500">7 destinations · Full day · Hotel pickup</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {tourStops.map((stop) => (
                    <div
                      key={stop.name}
                      className="flex items-start gap-3 p-4 bg-brand-light border border-brand-blue/10 rounded-xl hover:shadow-sm transition-shadow"
                    >
                      <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">
                        {stop.emoji}
                      </span>
                      <div>
                        <p className="font-semibold text-brand-navy text-sm leading-snug">
                          {stop.name}
                        </p>
                        {stop.sub && (
                          <p className="text-xs text-brand-sky font-medium">{stop.sub}</p>
                        )}
                        <p className="text-xs text-slate-500 leading-relaxed mt-1">{stop.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vehicles */}
              <div className="prose prose-slate max-w-none">
                <h2 className="text-xl font-bold text-brand-navy">Vehicles &amp; Pricing</h2>
                <p className="text-slate-600 leading-relaxed">
                  Choose the Maruti Dzire for couples or solo travellers, the Ertiga MPV for
                  families of 4–6, or the premium Innova Crysta for up to 7 passengers. For larger
                  groups, our{' '}
                  <Link href="/services/tempo-traveller-hire/" className="text-brand-blue hover:underline">
                    Tempo Traveller
                  </Link>{' '}
                  keeps everyone together.{' '}
                  <strong>Contact us for current day-hire rates</strong> — we quote before you confirm.
                </p>
              </div>

              {/* CTA */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  Book This Tour on WhatsApp
                </h2>
                <p className="text-slate-600 text-sm mb-4">
                  Tell us your travel date, hotel, and group size — we confirm the South Goa
                  Sightseeing Tour booking within minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-sm"
                  >
                    {WA_SVG}
                    Book This Tour on WhatsApp
                  </a>
                  <a
                    href="tel:+917406008393"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors"
                  >
                    {PHONE_SVG}
                    Call +91-7406008393
                  </a>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">
                  Frequently Asked Questions
                </h2>
                <ServicePageFAQ items={faqItems} />
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="bg-brand-navy rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-1">South Goa Day Tour</h3>
                <p className="text-white/70 text-sm mb-4">7 stops · Full day · Hotel pickup</p>
                <div className="space-y-3">
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book on WhatsApp
                  </a>
                  <a
                    href="tel:+917406008393"
                    className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    +91-7406008393
                  </a>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-white/80">
                  {[
                    '7 destinations covered',
                    'Hotel pickup included',
                    'Includes Mandovi Cruise option',
                    'Spice farm lunch available',
                    'AC vehicle',
                    'Contact for current rates',
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      {CHECK_SVG}
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card p-5">
                <h3 className="font-bold text-brand-navy mb-3 text-sm uppercase tracking-wide">
                  More Tours
                </h3>
                <ul className="space-y-2">
                  <li>
                    <Link href="/sightseeing/north-goa/" className="text-brand-blue text-sm hover:underline">
                      → North Goa Sightseeing
                    </Link>
                  </li>
                  <li>
                    <Link href="/sightseeing/dudhsagar/" className="text-brand-blue text-sm hover:underline">
                      → Dudhsagar Waterfall Trip
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/dabolim-airport-taxi/" className="text-brand-blue text-sm hover:underline">
                      → Dabolim Airport Taxi
                    </Link>
                  </li>
                  <li>
                    <Link href="/fleet/" className="text-brand-blue text-sm hover:underline">
                      → View Our Fleet
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact/" className="text-brand-blue text-sm hover:underline">
                      → Full Booking Form
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
