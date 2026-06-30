import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Taxi Services in Goa – Airport, Railway, Sightseeing & More',
  description:
    'Explore EzyGoa\'s full range of taxi services in Goa: airport transfers from Mopa & Dabolim, railway transfers, sightseeing tours, city tours, family outings, and special occasion rides. Available 24×7.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/services/',
  },
  openGraph: {
    title: 'Goa Taxi Services – Airport, Railway, Sightseeing | EzyGoa',
    description:
      'Airport transfers, railway transfers, sightseeing tours, city tours, family outings — EzyGoa offers all taxi services across Goa, 24×7.',
    url: 'https://www.ezygoataxiservices.com/services/',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ezygoataxiservices.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.ezygoataxiservices.com/services/' },
  ],
};

const services = [
  {
    slug: 'airport-transfers',
    title: 'Airport Transfers',
    subtitle: 'Mopa (GOX) & Dabolim (GOI)',
    icon: '✈️',
    description:
      'Never miss a flight or wait endlessly at the airport. EzyGoa provides punctual airport transfer services to and from Mopa International Airport (GOX) and Dabolim Airport (GOI). Our drivers monitor live flight data to ensure on-time pickups, even if your flight is delayed.',
    features: [
      'Flight tracking — driver waits if flight is delayed',
      'Meet & greet at arrival hall with name board',
      'All vehicles fully air-conditioned',
      'Advance booking with instant WhatsApp confirmation',
      'Available for early morning and late-night flights',
    ],
    childLinks: [
      { href: '/services/mopa-airport-taxi/', label: 'Mopa (GOX) Airport Taxi →' },
      { href: '/services/dabolim-airport-taxi/', label: 'Dabolim (GOI) Airport Taxi →' },
    ],
    keywords: 'Mopa airport taxi, Dabolim airport cab, Goa airport transfer',
  },
  {
    slug: 'railway-transfers',
    title: 'Railway Transfers',
    subtitle: 'Madgao, Vasco, Karmali & Thivim',
    icon: '🚂',
    description:
      'Arriving by train? We cover all four major railway stations in Goa — Madgao (Margao), Vasco da Gama, Karmali (Old Goa), and Thivim (Mapusa Road). Our drivers are familiar with Indian Railways schedules and accommodate late arrivals without any fuss.',
    features: [
      'Station pickup at all 4 Goa railway stations',
      'Train delay accommodation — no cancellation fees',
      'Luggage assistance included',
      'Drop-off to any Goa hotel, resort, or address',
      'Budget-friendly rates for groups',
    ],
    childLinks: [
      { href: '/services/railway-transfers/', label: 'Railway Transfer Details →' },
    ],
    keywords: 'Madgao railway taxi, Vasco station cab, Karmali railway transfer, Thivim taxi',
  },
  {
    slug: 'sightseeing',
    title: 'Sightseeing & City Tours',
    subtitle: 'Explore the Best of Goa',
    icon: '🏖️',
    description:
      'Discover Goa at your own pace with our customisable sightseeing and city tour packages. From iconic beaches like Calangute, Baga, and Anjuna to historic sites like Basilica of Bom Jesus and Fort Aguada — our knowledgeable drivers double as informal local guides.',
    features: [
      'North Goa and South Goa day tour options',
      'Custom itineraries based on your interests',
      'Beach tours: Calangute, Baga, Anjuna, Vagator & more',
      'Heritage tours: Old Goa churches, spice plantations',
      'Sunset & evening sightseeing packages',
    ],
    childLinks: [
      { href: '/sightseeing/north-goa/', label: 'North Goa Tour →' },
      { href: '/sightseeing/south-goa/', label: 'South Goa Tour →' },
      { href: '/sightseeing/dudhsagar/', label: 'Dudhsagar Waterfall Trip →' },
    ],
    keywords: 'Goa sightseeing cab, Goa city tour taxi, North Goa tour, South Goa tour',
  },
  {
    slug: 'tempo-traveller-hire',
    title: 'Tempo Traveller Hire',
    subtitle: '12, 17, 20-Seater & Force Urbania',
    icon: '🚌',
    description:
      'Need a large vehicle for your group? EzyGoa offers 12-seater, 17-seater, 20-seater Tempo Travellers and the premium Force Urbania for group airport transfers, sightseeing tours, weddings, corporate travel, and outstation journeys. All vehicles are fully air-conditioned.',
    features: [
      '12, 17, 20-seater Tempo Travellers available',
      'Force Urbania — luxury push-back seats with USB charging',
      'Full-day hire, half-day, or outstation multi-day',
      'Ideal for groups, weddings & corporate events',
      'Contact us for current group rates',
    ],
    childLinks: [
      { href: '/services/tempo-traveller-hire/', label: 'Tempo Traveller Details →' },
    ],
    keywords: 'Tempo Traveller hire Goa, group cab Goa, Force Urbania Goa',
  },
  {
    slug: 'point-to-point',
    title: 'Point-to-Point Rides',
    subtitle: 'Fast, Reliable Local Transport',
    icon: '📍',
    description:
      'Need a quick, reliable ride from one part of Goa to another? Our point-to-point taxi service covers every corner of the state — from Panaji to Canacona, from Mapusa to Margao. Book in advance or contact us for immediate availability.',
    features: [
      'Coverage across all of Goa',
      'Fixed, upfront pricing — no surge fares',
      'Available for single rides and round trips',
      'Hourly rental options for half-day or full-day use',
      'Night rides available at standard rates',
    ],
    keywords: 'Goa taxi point to point, cab Mapusa, taxi Panaji, Goa local cab',
  },
  {
    slug: 'family-outings',
    title: 'Family Outings',
    subtitle: 'Comfortable Rides for the Whole Family',
    icon: '👨‍👩‍👧‍👦',
    description:
      'Planning a family trip to Goa? Our spacious Ertiga MPVs and Innova Crysta SUVs are perfect for families of 4 to 7. With ample luggage space and child-friendly interiors, we make sure every family member travels comfortably.',
    features: [
      'Spacious MPV and SUV options for families',
      'Plenty of boot space for bags and prams',
      'Child-safe, clean interiors',
      'Driver assistance with loading/unloading',
      'Flexible pick-up times to suit family schedules',
    ],
    keywords: 'Goa family taxi, Goa cab for family, Innova Crysta Goa, Ertiga taxi Goa',
  },
  {
    slug: 'special-occasions',
    title: 'Special Occasions',
    subtitle: 'Weddings, Events & Corporate Travel',
    icon: '🎊',
    description:
      'Make your special day even more memorable. EzyGoa provides premium taxi services for weddings, pre-wedding shoots, corporate events, conferences, and anniversary celebrations in Goa. Our presentable drivers and well-maintained vehicles ensure a professional impression.',
    features: [
      'Wedding taxi and baraat transfers',
      'Corporate airport and event shuttles',
      'Decorated vehicles available on request',
      'Multi-vehicle fleet for large guest lists',
      'Punctual, professionally dressed drivers',
    ],
    keywords: 'Goa wedding taxi, corporate cab Goa, event transport Goa',
  },
  {
    slug: 'tour-packages',
    title: 'Tour Packages',
    subtitle: 'Customised Multi-Day Goa Itineraries',
    icon: '🗺️',
    description:
      'Let us plan your entire Goa trip. Our tour packages combine accommodation-to-attraction transfers with guided sightseeing, giving you a hassle-free Goa experience. Perfect for honeymooners, families, and groups visiting for 2–7 days.',
    features: [
      '2-day, 3-day, 5-day and 7-day packages available',
      'Both North and South Goa covered',
      'Includes beaches, churches, spice farms, casinos',
      'Experienced driver-guide included',
      'Customisable to your interests and budget',
    ],
    keywords: 'Goa tour package cab, Goa taxi tour, Goa 3-day tour taxi',
  },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Services</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Taxi Services in Goa
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Airport transfers, sightseeing tours, railway pickups, and every ride in between — all available 24×7 across Goa.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <article key={service.slug} className="card p-8">
                <div className="flex items-start gap-5">
                  <div className="text-4xl flex-shrink-0" aria-hidden="true">{service.icon}</div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-brand-navy mb-1">{service.title}</h2>
                    <p className="text-brand-sky text-sm font-medium mb-3">{service.subtitle}</p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">{service.description}</p>
                    <ul className="space-y-2 mb-5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm text-slate-700">
                          <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feat}
                        </li>
                      ))}
                    </ul>
                    {service.childLinks && service.childLinks.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                        {service.childLinks.map((cl) => (
                          <Link key={cl.href} href={cl.href} className="text-xs text-brand-blue font-medium hover:underline">
                            {cl.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cta-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Book?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Contact us via WhatsApp or phone to book any of these services. We confirm within minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+917406008393"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-navy font-bold rounded-xl hover:bg-brand-light transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call +91-7406008393
            </a>
            <Link href="/contact/" className="btn-primary py-4 px-8 rounded-xl">
              Book via Booking Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
