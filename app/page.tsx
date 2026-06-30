import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import GoogleReviews from '@/components/GoogleReviews';

export const metadata: Metadata = {
  title: 'EzyGoa Taxi Services – Best City Tours and Taxi Services in Goa',
  description:
    'Book reliable, affordable taxi services in Goa 24×7. Airport transfers from Mopa & Dabolim, sightseeing tours, railway pickups, and point-to-point rides across Goa. Call +91-7406008393.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/',
  },
};

const services = [
  {
    icon: '✈️',
    title: 'Airport Transfers',
    desc: 'Punctual pickups and drops from Mopa (GOX) and Dabolim (GOI) airports. Flight tracking included.',
    emoji: true,
  },
  {
    icon: '🚂',
    title: 'Railway Transfers',
    desc: 'Transfers from Madgao, Vasco, Karmali, and Thivim railway stations at all hours.',
    emoji: true,
  },
  {
    icon: '🏖️',
    title: 'Sightseeing & City Tours',
    desc: 'Explore Goa\'s beaches, temples, forts, and heritage sites with our knowledgeable drivers.',
    emoji: true,
  },
  {
    icon: '📍',
    title: 'Point-to-Point Rides',
    desc: 'Fast, metered point-to-point rides anywhere in Goa — no surprises on the bill.',
    emoji: true,
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Family Outings',
    desc: 'Spacious, child-friendly vehicles for family trips and day excursions across Goa.',
    emoji: true,
  },
  {
    icon: '🎊',
    title: 'Special Occasions',
    desc: 'Weddings, corporate events, anniversaries — arrive in style with our premium fleet.',
    emoji: true,
  },
];

const fleet = [
  {
    name: 'Sedan – Maruti Dzire',
    seats: '4 Passengers',
    luggage: '2–3 Bags',
    fuel: 'Petrol/CNG',
    image: '/images/dzire.jpg',
    badge: 'Most Popular',
    badgeColor: 'bg-brand-sky/10 text-brand-sky',
  },
  {
    name: 'MPV – Ertiga',
    seats: '6 Passengers',
    luggage: '3–4 Bags',
    fuel: 'Petrol/CNG',
    image: '/images/ertiga.jpg',
    badge: 'Family Choice',
    badgeColor: 'bg-green-100 text-green-700',
  },
  {
    name: 'SUV – Innova Crysta',
    seats: '6–7 Passengers',
    luggage: '4–5 Bags',
    fuel: 'Diesel',
    image: '/images/innova-crysta.jpg',
    badge: 'Premium',
    badgeColor: 'bg-brand-gold/10 text-brand-amber',
  },
];

const whyUs = [
  {
    title: 'Years of Expertise',
    desc: 'Our experienced drivers know every road in Goa — from beach lanes to airport expressways.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    title: 'Modern Fleet',
    desc: 'Well-maintained, air-conditioned vehicles from hatchbacks to SUVs and mini buses.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h8m-8 4h8m-4 4l-4 4m4-4l4 4M3 17l1-6h16l1 6H3z" />
      </svg>
    ),
  },
  {
    title: 'Best Pricing',
    desc: 'Transparent, competitive fares with no hidden charges. Pay by cash or UPI — your choice.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Always On Time',
    desc: 'Punctuality is our promise. We monitor your flight and train, so we\'re there when you land.',
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TaxiService'],
  name: 'EzyGoa Taxi Services',
  description: 'Best city tours and taxi services in Goa. Airport transfers, sightseeing, railway transfers, and point-to-point rides available 24×7.',
  url: 'https://www.ezygoataxiservices.com',
  telephone: '+91-7406008393',
  email: 'ezygoataxiservices@gmail.com',
  image: 'https://www.ezygoataxiservices.com/images/og-image.jpg',
  logo: 'https://www.ezygoataxiservices.com/images/logo.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bhatti Parra',
    addressLocality: 'Mapusa',
    addressRegion: 'Goa',
    postalCode: '403510',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 15.5957,
    longitude: 73.8091,
  },
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '₹₹',
  areaServed: {
    '@type': 'State',
    name: 'Goa',
  },
  sameAs: [
    'https://www.instagram.com/ezygoataxiservices',
    'https://www.google.com/maps/search/EzyGoa+Taxi+Services+Mapusa+Goa',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Taxi Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Airport Transfer' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Railway Transfer' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sightseeing Tour' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'City Tour' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Point-to-Point Ride' } },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex flex-col justify-center bg-hero-gradient overflow-hidden pt-16"
        aria-label="Hero section"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Hero text */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" aria-hidden="true" />
                Available 24 × 7 across Goa
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Best City Tours and{' '}
                <span className="text-brand-gold">Taxi Services</span>{' '}
                in Goa
              </h1>
              <p className="text-lg text-white/85 mb-8 max-w-xl leading-relaxed">
                From Mopa airport transfers to Goa sightseeing tours — EzyGoa Taxi Services delivers
                safe, punctual, and affordable rides across all of Goa, any time of day or night.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+917406008393"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-brand-navy font-bold rounded-xl hover:bg-brand-light transition-all shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call Now: +91-7406008393
                </a>
                <a
                  href="https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%20I%20would%20like%20to%20book%20a%20taxi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp py-3.5 rounded-xl"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-10 pt-10 border-t border-white/20">
                {[
                  { value: '24/7', label: 'Service' },
                  { value: '500+', label: 'Happy Clients' },
                  { value: '6', label: 'Vehicle Types' },
                  { value: 'Goa-wide', label: 'Coverage' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-bold text-brand-gold">{stat.value}</p>
                    <p className="text-sm text-white/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Booking form card */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-brand-navy mb-1">Book Your Taxi</h2>
              <p className="text-sm text-slate-500 mb-5">
                Fill in the details and confirm via WhatsApp — instant &amp; easy.
              </p>
              <BookingForm compact />
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20V60Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-20 bg-white" aria-labelledby="services-heading">
        <div className="container-section">
          <div className="text-center mb-14">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 id="services-heading" className="section-heading mt-2">Taxi Services Across Goa</h2>
            <p className="section-subheading mx-auto text-center">
              Whether you need an airport pickup at midnight or a full-day sightseeing tour, EzyGoa has you covered with our complete range of taxi services.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="card p-6 hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4" aria-hidden="true">{service.icon}</div>
                <h3 className="text-lg font-bold text-brand-navy mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services/" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Fleet Showcase ── */}
      <section className="py-20 bg-brand-light" aria-labelledby="fleet-heading">
        <div className="container-section">
          <div className="text-center mb-14">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Our Vehicles</span>
            <h2 id="fleet-heading" className="section-heading mt-2">Choose Your Ride</h2>
            <p className="section-subheading mx-auto text-center">
              From comfortable sedans to premium SUVs — pick the vehicle that fits your group and budget.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {fleet.map((vehicle) => (
              <div key={vehicle.name} className="card group hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${vehicle.badgeColor}`}>
                    {vehicle.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-brand-navy mb-3">{vehicle.name}</h3>
                  <div className="space-y-1.5">
                    {[
                      { icon: '👤', label: vehicle.seats },
                      { icon: '🧳', label: vehicle.luggage },
                      { icon: '⛽', label: vehicle.fuel },
                    ].map((spec) => (
                      <div key={spec.label} className="flex items-center gap-2 text-sm text-slate-600">
                        <span aria-hidden="true">{spec.icon}</span>
                        <span>{spec.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-500 mt-6">
            Images are representative; actual vehicle may vary.
          </p>
          <div className="text-center mt-6">
            <Link href="/fleet/" className="btn-secondary">
              View Full Fleet
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-white" aria-labelledby="why-us-heading">
        <div className="container-section">
          <div className="text-center mb-14">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Why EzyGoa</span>
            <h2 id="why-us-heading" className="section-heading mt-2">The EzyGoa Difference</h2>
            <p className="section-subheading mx-auto text-center">
              Thousands of tourists and Goa residents trust EzyGoa for one reason: we always deliver.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item) => (
              <div key={item.title} className="text-center group">
                <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mx-auto mb-5 text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-navy mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Google Reviews ── */}
      <section className="py-20 bg-brand-light" aria-labelledby="google-reviews-heading">
        <div className="container-section">
          <div className="text-center mb-12">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Google Reviews</span>
            <h2 id="google-reviews-heading" className="section-heading mt-2">What Our Customers Say</h2>
            <p className="section-subheading mx-auto text-center">
              Real reviews from verified Google travellers who chose EzyGoa for their Goa taxi needs.
            </p>
          </div>
          <GoogleReviews />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-cta-gradient" aria-labelledby="cta-heading">
        <div className="container-section text-center">
          <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Explore Goa?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Book your taxi now and travel in comfort. Available 24×7 for airport pickups, sightseeing, and every ride in between.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+917406008393"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand-navy font-bold rounded-xl hover:bg-brand-light transition-all shadow-lg hover:shadow-xl text-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              +91-7406008393
            </a>
            <a
              href="https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%20I%20would%20like%20to%20book%20a%20taxi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp py-4 px-8 text-lg rounded-xl"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
