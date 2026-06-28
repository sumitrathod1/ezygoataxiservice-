import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us – EzyGoa Taxi Services',
  description:
    'Learn about EzyGoa Taxi Services — your trusted local taxi partner in Goa. Based in Mapusa, we offer 24×7 airport transfers, sightseeing tours, and reliable point-to-point rides across Goa.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/about/',
  },
  openGraph: {
    title: 'About EzyGoa Taxi Services – Mapusa, Goa',
    description:
      'Your trusted local taxi partner in Goa. 24×7 airport transfers, sightseeing tours, and reliable rides.',
    url: 'https://www.ezygoataxiservices.com/about/',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ezygoataxiservices.com/' },
    { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.ezygoataxiservices.com/about/' },
  ],
};

const values = [
  {
    title: 'Safety First',
    desc: 'All our vehicles are regularly serviced and sanitised. Our drivers are trained, licensed, and courteous.',
    icon: '🛡️',
  },
  {
    title: 'Transparency',
    desc: 'No hidden charges, no surge pricing. The price we quote is the price you pay.',
    icon: '💬',
  },
  {
    title: 'Local Knowledge',
    desc: 'Born and based in Goa, we know every route, shortcut, and hidden gem the island has to offer.',
    icon: '🗺️',
  },
  {
    title: 'Punctuality',
    desc: 'We monitor your flight and train arrivals so our driver is ready when you are — rain or shine.',
    icon: '⏰',
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-16" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">About Us</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About EzyGoa Taxi Services</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Your trusted local taxi partner in Goa — available 24×7 for every journey.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 id="story-heading" className="text-3xl md:text-4xl font-bold text-brand-navy mt-2 mb-6">
                Born in Goa, Built for Goa
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  EzyGoa Taxi Services was founded with one simple belief: every passenger deserves a comfortable, safe, and affordable ride through the beautiful state of Goa. Based in the heart of Mapusa, Bardez, we serve tourists, business travellers, and local residents with equal dedication.
                </p>
                <p>
                  Our drivers are experienced Goa locals who know every road — from the busy NH66 to the winding lanes of North Goa&rsquo;s villages. Whether you need an early-morning pickup from Mopa International Airport or a leisurely sunset sightseeing tour, EzyGoa is ready.
                </p>
                <p>
                  We operate a carefully maintained fleet of hatchbacks, sedans, MPVs, SUVs, and mini buses — giving you the right vehicle for any group size and any budget. All trips are available 24 hours a day, 7 days a week, 365 days a year.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '500+', label: 'Happy Passengers' },
                { value: '24/7', label: 'Always Available' },
                { value: '6', label: 'Vehicle Types' },
                { value: 'Goa', label: 'Full Coverage' },
              ].map((stat) => (
                <div key={stat.label} className="bg-brand-light rounded-2xl p-6 text-center">
                  <p className="text-4xl font-bold text-brand-navy">{stat.value}</p>
                  <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-brand-light" aria-labelledby="offer-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 id="offer-heading" className="text-3xl md:text-4xl font-bold text-brand-navy mt-2 mb-4">What We Offer</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From airport transfers to full-day tours, we provide a comprehensive range of taxi services across Goa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              'Airport Transfers – Mopa International (GOX) & Dabolim (GOI)',
              'Railway Transfers – Madgao, Vasco, Karmali, Thivim stations',
              'City & Sightseeing Tours across North and South Goa',
              'Point-to-Point Rides throughout the state',
              'Family Outings & Day Excursions',
              'Special Occasions – Weddings, Corporate Events, Anniversaries',
              'Tour Packages – Customised multi-day itineraries',
              'Hotel & Resort Pickups / Drop-offs',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-card">
                <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Our Promise</span>
            <h2 id="values-heading" className="text-3xl md:text-4xl font-bold text-brand-navy mt-2 mb-4">
              The EzyGoa Commitment
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              These aren&rsquo;t just words — they define every ride we provide.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-5xl mb-4" aria-hidden="true">{item.icon}</div>
                <h3 className="text-lg font-bold text-brand-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 bg-brand-dark" aria-labelledby="contact-block-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Find Us</span>
              <h2 id="contact-block-heading" className="text-3xl font-bold text-white mt-2 mb-6">Where We Are</h2>
              <address className="not-italic text-slate-300 space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <p>Bhatti Parra, Mapusa, Bardez, Goa 403510</p>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <a href="tel:+917406008393" className="hover:text-white transition-colors">+91-7406008393</a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <a href="mailto:ezygoataxiservices@gmail.com" className="hover:text-white transition-colors">ezygoataxiservices@gmail.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>Available 24 × 7, 365 days a year</span>
                </div>
              </address>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+917406008393"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-brand-navy font-bold rounded-xl hover:bg-brand-light transition-all flex-1 text-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call Us
              </a>
              <Link
                href="/contact/"
                className="btn-primary flex-1 text-center py-4"
              >
                Book a Taxi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
