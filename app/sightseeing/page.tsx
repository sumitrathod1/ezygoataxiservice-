import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const SITE = 'https://www.ezygoataxiservices.com';

export const metadata: Metadata = {
  title: 'Goa Sightseeing Tours – North Goa, South Goa & Dudhsagar | EzyGoa',
  description:
    'Book a Goa sightseeing tour by cab. Explore North Goa beaches and forts, South Goa churches and spice farms, or take a full-day Dudhsagar waterfall trip. 24×7 bookings — call +91-7406008393.',
  alternates: { canonical: `${SITE}/sightseeing/` },
  openGraph: {
    title: 'Goa Sightseeing Tours – EzyGoa Taxi Services',
    description: 'Explore North Goa, South Goa & Dudhsagar with our experienced drivers. Day tours, custom itineraries, AC vehicles.',
    url: `${SITE}/sightseeing/`,
    images: [{ url: '/images/north-goa.jpg', alt: 'Goa sightseeing tour cab overlooking scenic Goa beaches' }],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Sightseeing', item: `${SITE}/sightseeing/` },
  ],
};

const tours = [
  {
    href: '/sightseeing/north-goa/',
    title: 'North Goa Sightseeing Tour',
    subtitle: 'Beaches, Forts & Markets',
    image: '/images/north-goa.jpg',
    alt: 'Scenic view of North Goa beaches and Aguada Fort during a sightseeing tour',
    desc: 'Explore the lively North Goa coast — from Fort Aguada and Calangute Beach to the famous Anjuna Flea Market, Chapora Fort, and the vibrant Vagator cliffs. Perfect for first-time Goa visitors.',
    highlights: ['Fort Aguada', 'Calangute & Baga', 'Anjuna Market (Wed)', 'Chapora Fort', 'Vagator Cliffs'],
    duration: 'Full day (8–10 hrs)',
    badge: 'Most Popular',
    badgeColor: 'bg-brand-sky/10 text-brand-sky',
  },
  {
    href: '/sightseeing/south-goa/',
    title: 'South Goa Sightseeing Tour',
    subtitle: 'Churches, Beaches & Spice Farms',
    image: '/images/south-goa.jpg',
    alt: 'Basilica of Bom Jesus in Old Goa and South Goa pristine beaches during sightseeing tour',
    desc: "Discover a quieter, more spiritual Goa. Visit the UNESCO-listed Basilica of Bom Jesus, Se Cathedral in Old Goa, tranquil Colva and Palolem beaches, and tropical spice plantations.",
    highlights: ['Basilica of Bom Jesus', 'Se Cathedral', 'Colva Beach', 'Palolem Beach', 'Spice Farm'],
    duration: 'Full day (8–10 hrs)',
    badge: 'Heritage & Nature',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    href: '/sightseeing/dudhsagar/',
    title: 'Dudhsagar Waterfall Trip',
    subtitle: 'India\'s Majestic Cascading Falls',
    image: '/images/dudhsagar.jpg',
    alt: 'Dudhsagar Waterfalls in Goa cascading down 310 metres into a natural pool in the jungle',
    desc: "One of India's tallest waterfalls at 310 metres. Journey through the Bhagwan Mahavir Wildlife Sanctuary, complete a jeep safari through the forest, and witness the spectacular milk-white cascade.",
    highlights: ['310m waterfall', 'Jeep safari', 'Wildlife sanctuary', 'Swimming pool at base', 'Photo stops'],
    duration: 'Full day (10–12 hrs)',
    badge: 'Adventure',
    badgeColor: 'bg-brand-gold/10 text-brand-amber',
  },
];

export default function SightseeingOverviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Sightseeing</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Goa Sightseeing Tours by Cab
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Explore Goa&rsquo;s beaches, forts, heritage churches, and spectacular waterfalls with our experienced local drivers. Customisable itineraries, AC vehicles, no hidden charges.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-4">
              Discover Goa Your Way
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Goa has far more to offer than its famous beaches. From 500-year-old Portuguese forts and UNESCO-listed churches to steaming jungle waterfalls and spice plantation tours — each corner of this small state holds something worth discovering.
            </p>
            <p className="text-slate-600 leading-relaxed">
              EzyGoa Taxi Services pairs you with a knowledgeable local driver who doubles as an informal guide. We offer three flagship sightseeing packages — North Goa, South Goa, and the Dudhsagar Waterfall day trip — as well as custom itineraries for repeat visitors or travellers with specific interests. All tours include a comfortable AC vehicle and flexible timing.
            </p>
          </div>

          {/* Tour Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tours.map((tour) => (
              <Link
                key={tour.href}
                href={tour.href}
                className="card group hover:-translate-y-2 transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-56 bg-slate-100 overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${tour.badgeColor}`}>
                    {tour.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors mb-1">
                    {tour.title}
                  </h2>
                  <p className="text-brand-sky text-sm font-medium mb-3">{tour.subtitle}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{tour.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tour.highlights.map(h => (
                      <span key={h} className="text-xs bg-brand-light text-brand-navy px-2 py-1 rounded-full">{h}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">⏱ {tour.duration}</span>
                    <span className="text-brand-blue text-sm font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why book with us */}
      <section className="py-16 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-6">
                Why Choose EzyGoa for Your Goa Tour?
              </h2>
              <ul className="space-y-4">
                {[
                  { icon: '🗺️', title: 'Local Knowledge', desc: 'Our drivers are Goa locals. They know which beach is quiet at 8 AM, which viewpoint has the best sunset, and where to find authentic Goan food.' },
                  { icon: '⏱️', title: 'Flexible Timing', desc: 'Start when you want, linger where you like. Day-hire bookings are not rushed. Your driver adapts to your pace.' },
                  { icon: '🚗', title: 'Right-Sized Vehicles', desc: 'From a compact Dzire for two to a Tempo Traveller for 20 — we match the vehicle to your group.' },
                  { icon: '💰', title: 'Transparent Pricing', desc: 'Contact us for current rates. All fares are quoted upfront. No meter surprises, no surge pricing.' },
                ].map(item => (
                  <li key={item.title} className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0" aria-hidden="true">{item.icon}</span>
                    <div>
                      <h3 className="font-semibold text-brand-navy">{item.title}</h3>
                      <p className="text-sm text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-navy rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Book Your Goa Sightseeing Tour</h3>
              <p className="text-white/80 text-sm mb-6">
                Tell us your dates, group size, and preferred tour, and we will confirm your booking within minutes.
              </p>
              <div className="space-y-3">
                <a
                  href="https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20book%20a%20Goa%20sightseeing%20tour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Book on WhatsApp
                </a>
                <a
                  href="tel:+917406008393"
                  className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                  Call +91-7406008393
                </a>
                <Link href="/contact/" className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                  Use Full Booking Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
