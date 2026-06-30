import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Fleet – Hatchback, Sedan, SUV, MPV & Bus | EzyGoa Taxi',
  description:
    'View EzyGoa\'s full fleet: Hatchback, Maruti Dzire, Ertiga MPV, Innova Crysta SUV, Mini Bus, and Bus. Well-maintained, air-conditioned vehicles for every group size and budget in Goa.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/fleet/',
  },
  openGraph: {
    title: 'EzyGoa Fleet – Taxi Vehicles in Goa',
    description:
      'Choose from Hatchback, Dzire, Ertiga, Innova Crysta, Mini Bus, or Bus for your Goa taxi needs.',
    url: 'https://www.ezygoataxiservices.com/fleet/',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ezygoataxiservices.com/' },
    { '@type': 'ListItem', position: 2, name: 'Fleet', item: 'https://www.ezygoataxiservices.com/fleet/' },
  ],
};

const fleet = [
  {
    name: 'Sedan – Maruti Dzire',
    seats: 4,
    luggage: '2–3 Bags',
    fuel: 'Petrol / CNG',
    ac: true,
    idealFor: 'Couples, small families, airport transfers',
    badge: 'Most Popular',
    badgeColor: 'bg-brand-sky/10 text-brand-sky',
    image: '/images/dzire.jpg',
    description:
      'The Maruti Dzire is our most popular choice — a comfortable, spacious sedan with a large boot for luggage. Perfect for airport transfers for 2–4 passengers with standard baggage.',
    highlights: ['Large boot space', 'Comfortable rear seating', 'Smooth ride on highways'],
  },
  {
    name: 'MPV – Ertiga',
    seats: 6,
    luggage: '3–4 Bags',
    fuel: 'Petrol / CNG',
    ac: true,
    idealFor: 'Families, small groups, sightseeing',
    badge: 'Family Favourite',
    badgeColor: 'bg-green-100 text-green-700',
    image: '/images/ertiga.jpg',
    description:
      'The Ertiga MPV seats up to 6 passengers comfortably with room for 3–4 large bags. Its third-row seating makes it ideal for families or friend groups exploring Goa together.',
    highlights: ['3 rows of seating', 'Great for family trips', 'Ample luggage space'],
  },
  {
    name: 'SUV – Innova Crysta',
    seats: 7,
    luggage: '4–5 Bags',
    fuel: 'Diesel',
    ac: true,
    idealFor: 'Premium transfers, large families, long trips',
    badge: 'Premium',
    badgeColor: 'bg-brand-gold/10 text-brand-amber',
    image: '/images/innova-crysta.jpg',
    description:
      'The Toyota Innova Crysta is the gold standard for premium cab travel in Goa. Spacious, powerful, and comfortable even on long journeys to South Goa or beyond. Seats 6–7 passengers.',
    highlights: ['Premium comfort', 'Powerful diesel engine', 'Best for long distances'],
  },
  {
  name: 'Mini Bus',
  seats: '12/17/20',
  luggage: 'Large group luggage',
  fuel: 'Diesel',
  ac: true,
  idealFor: 'Corporate groups, wedding parties, family trips, sightseeing tours',
  badge: 'Group Travel',
  badgeColor: 'bg-purple-100 text-purple-700',
  image: '/images/tempo-traveller-17.jpg',
  description:
    'Our air-conditioned mini buses are available in 12, 17, and 20-seater configurations, making them suitable for airport transfers, Goa sightseeing, corporate travel, wedding transportation, family vacations, school trips, and group tours. Comfortable seating, ample luggage space, and experienced drivers ensure a convenient travel experience.',
  highlights: [
    'Available in 12, 17 & 20-seater options',
    'Fully air-conditioned',
    'Ample luggage space',
    'Ideal for group tours & events',
    'Experienced professional drivers',
    'Suitable for airport transfers & sightseeing'
  ],
},
  {
    name: 'Force Urbania',
    seats: 17,
    luggage: 'Medium to large luggage capacity',
    fuel: 'Diesel',
    ac: true,
    idealFor: 'Airport transfers, family trips, corporate travel, weddings, sightseeing',
    badge: 'Premium',
    badgeColor: 'bg-amber-100 text-amber-700',
    image: '/images/urbania.jpg',
    description:
      'Travel across Goa in the premium Force Urbania, designed for comfortable group transportation. With spacious seating, powerful air conditioning, and a modern cabin, it is ideal for airport transfers, sightseeing tours, corporate travel, wedding transportation, and family vacations.',
    highlights: [
      'Seats up to 17 passengers',
      'Comfortable reclining seats',
      'Fully air-conditioned cabin',
      'Ample luggage space',
      'Professional chauffeur',
      'Suitable for long-distance travel'
    ],
  },
  {
    name: 'Bus',
    seats: '20+',
    luggage: 'Large capacity',
    fuel: 'Diesel',
    ac: true,
    idealFor: 'Large events, pilgrimages, corporate shuttles',
    badge: 'Large Groups',
    badgeColor: 'bg-orange-100 text-orange-700',
    image: '/images/bus.jpg',
    description:
      'For the largest groups and events, our full-size bus can accommodate 20+ passengers. Ideal for corporate shuttles, school trips, pilgrimages, and large wedding parties in Goa.',
    highlights: ['Seats 20+ passengers', 'Luggage storage below', 'Professional driver'],
  },
];

export default function FleetPage() {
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
            <span className="text-white" aria-current="page">Our Fleet</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Fleet</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Well-maintained, air-conditioned vehicles for every group size and budget — from solo travellers to large wedding parties.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-b border-amber-200 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-amber-800 text-center">
            <strong>Note:</strong> Images shown are representative. Actual vehicle model and colour may vary. All vehicles are air-conditioned and regularly serviced.
          </p>
        </div>
      </div>

      {/* Fleet Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fleet.map((vehicle) => (
              <article key={vehicle.name} className="card overflow-hidden group">
                {/* Image */}
                <div className="relative h-52 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                  {vehicle.image ? (
                    <Image
                      src={vehicle.image}
                      alt={vehicle.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-28 h-28 text-slate-300 group-hover:text-slate-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8} d="M8 7h8m-8 4h8m-4 4l-4 4m4-4l4 4M3 17l1-6h16l1 6H3z" />
                      </svg>
                    </div>
                  )}
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${vehicle.badgeColor}`}>
                    {vehicle.badge}
                  </span>
                  {vehicle.ac && (
                    <span className="absolute top-3 right-3 text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                      AC
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-brand-navy mb-1">{vehicle.name}</h2>
                  <p className="text-sm text-brand-sky font-medium mb-3">{vehicle.idealFor}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{vehicle.description}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-3 mb-4 p-3 bg-brand-light rounded-xl">
                    <div className="text-center">
                      <p className="text-lg font-bold text-brand-navy">{vehicle.seats}</p>
                      <p className="text-xs text-slate-500">Seats</p>
                    </div>
                    <div className="text-center border-x border-slate-200">
                      <p className="text-sm font-semibold text-brand-navy">{vehicle.luggage}</p>
                      <p className="text-xs text-slate-500">Luggage</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-brand-navy">{vehicle.fuel}</p>
                      <p className="text-xs text-slate-500">Fuel</p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-5">
                    {vehicle.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-slate-700">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%20I%20would%20like%20to%20book%20a%20${encodeURIComponent(vehicle.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full justify-center text-sm py-2.5"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Book this Vehicle
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-light border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">Not Sure Which Vehicle to Choose?</h2>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto">
            Tell us your group size, luggage, and destination — we&rsquo;ll recommend the best vehicle for your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+917406008393"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-navy text-white font-semibold rounded-xl hover:bg-brand-dark transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call for Advice
            </a>
            <Link href="/contact/" className="btn-primary">
              Use Booking Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
