import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20hire%20a%20Tempo%20Traveller%20in%20Goa';

export const metadata: Metadata = {
  title: 'Tempo Traveller Hire in Goa – 12, 17, 20 Seater & Urbania | EzyGoa',
  description:
    'Hire a Tempo Traveller in Goa for groups, families & corporate trips. 12-seater, 17-seater, 20-seater & Force Urbania available with AC. Airport runs, sightseeing & outstation. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/services/tempo-traveller-hire/` },
  openGraph: {
    title: 'Tempo Traveller Hire in Goa – Groups & Events',
    description: 'AC Tempo Travellers (12, 17, 20 seater) and Force Urbania for hire in Goa. Groups, weddings, corporate & sightseeing.',
    url: `${SITE}/services/tempo-traveller-hire/`,
    images: [{ url: '/images/tempo-traveller-17.jpg', alt: 'EzyGoa 17-seater Tempo Traveller for hire in Goa' }],
  },
};

const faqItems = [
  {
    q: 'What is a Tempo Traveller and how many people can it seat?',
    a: "A Tempo Traveller is a large air-conditioned passenger van built for group travel. We offer three seating configurations: 12-seater (ideal for medium groups or families), 17-seater (the most popular choice for group tours), and 20-seater (for larger gatherings). The Force Urbania is a premium variant with push-back seats, reading lights, and USB charging ports.",
  },
  {
    q: 'Can I hire a Tempo Traveller for a full day of sightseeing?',
    a: "Yes — day hire is our most popular use case. A Tempo Traveller can be booked for an 8–10 hour day with an experienced driver who knows Goa's roads and popular spots. You set the itinerary; we handle the logistics. Ideal for groups wanting to cover North Goa or South Goa in one go.",
  },
  {
    q: 'Is there enough space for luggage in a Tempo Traveller?',
    a: "Yes. Tempo Travellers have a dedicated luggage area at the rear of the vehicle. For larger groups with substantial baggage (e.g., airport runs), please mention this when booking so we can advise on the best vehicle configuration. The 20-seater and Urbania have the most cargo capacity.",
  },
  {
    q: 'Can I book a Tempo Traveller for a multi-day trip or outstation travel?',
    a: "Absolutely. Multi-day and outstation hire is available. Whether you are on a 3-day Goa tour or need to travel to Bengaluru, Pune, or other cities, we can arrange a comfortable Tempo Traveller with an experienced driver. Contact us with your itinerary for a customised quote.",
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
    { '@type': 'ListItem', position: 3, name: 'Tempo Traveller Hire', item: `${SITE}/services/tempo-traveller-hire/` },
  ],
};

const vehicles = [
  {
    name: '12-Seater Tempo Traveller',
    seats: 12,
    luggage: 'Moderate',
    image: '/images/tempo-traveller-12.jpg',
    ideal: 'Medium family groups, small corporate teams',
    features: ['Full AC', 'Reclining seats', 'Large windows', 'Luggage boot'],
  },
  {
    name: '17-Seater Tempo Traveller',
    seats: 17,
    luggage: 'Large',
    image: '/images/tempo-traveller-17.jpg',
    ideal: 'Tour groups, school trips, pilgrimages',
    features: ['Full AC', 'Overhead storage', 'Music system', 'Comfortable ride'],
  },
  {
    name: '20-Seater Tempo Traveller',
    seats: 20,
    luggage: 'Extra large',
    image: '/images/tempo-traveller-20.jpg',
    ideal: 'Large wedding parties, corporate events',
    features: ['Full AC', 'Maximum capacity', 'Ample boot space', 'Experienced driver'],
  },
  {
    name: 'Force Urbania (Luxury)',
    seats: 17,
    luggage: 'Large',
    image: '/images/urbania.jpg',
    ideal: 'Premium group travel, VIP transfers',
    features: ['Push-back seats', 'USB charging', 'Reading lights', 'Superior comfort'],
    badge: 'Premium',
  },
];

const useCases = [
  { icon: '✈️', title: 'Group Airport Transfers', desc: 'Pick up or drop off a group of 8–20 at Mopa or Dabolim Airport in one comfortable vehicle.' },
  { icon: '🏖️', title: 'Sightseeing Day Tours', desc: 'Cover multiple North or South Goa spots in a single day with your whole group together.' },
  { icon: '💒', title: 'Wedding & Events', desc: 'Transfer wedding guests, baraat parties, or event attendees between venues with ease.' },
  { icon: '🏢', title: 'Corporate Travel', desc: 'Employee shuttles, team offsite transfers, conference pickups — we handle group logistics.' },
  { icon: '🛕', title: 'Pilgrimage Tours', desc: 'Visit Goa\'s famous temples and churches in an organised group with a professional driver.' },
  { icon: '🗺️', title: 'Outstation Trips', desc: 'Multi-day journeys to Bangalore, Pune, Mumbai, Mangalore, or Hubli from Goa.' },
];

export default function TempoTravellerHirePage() {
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
            <span className="text-white" aria-current="page">Tempo Traveller Hire</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Tempo Traveller Hire in Goa – 12, 17 &amp; 20 Seater + Force Urbania
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Group travel made comfortable. Hire an AC Tempo Traveller in Goa for sightseeing, airport runs, weddings, corporate trips, and outstation journeys.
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
                  src="/images/tempo-traveller-17.jpg"
                  alt="EzyGoa 17-seater Tempo Traveller AC vehicle available for hire in Goa for group tours and events"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">The Smart Choice for Group Travel in Goa</h2>
                <p className="text-slate-600 leading-relaxed">
                  When you are travelling with 8 or more people, booking individual taxis becomes a logistical headache — coordination, different arrival times, split bills. A Tempo Traveller solves all of this. It is a purpose-built passenger van that keeps your entire group together in one air-conditioned, comfortable vehicle, with ample luggage space and a professional driver who knows Goa.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  EzyGoa Taxi Services operates a fleet of well-maintained Tempo Travellers in three seating configurations — 12, 17, and 20 seats — along with the premium Force Urbania, a luxury variant designed for travellers who want extra comfort. All vehicles are fully air-conditioned, regularly serviced, and driven by experienced, courteous drivers.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Sightseeing Tours &amp; Day Hire</h2>
                <p className="text-slate-600 leading-relaxed">
                  Our most popular Tempo Traveller booking is the full-day sightseeing hire, where a group books the vehicle and driver for 8–10 hours to explore North Goa or South Goa at their own pace. Want to cover Fort Aguada, Calangute, Anjuna Market, Chapora Fort, and a sunset spot in one day? Your Tempo Traveller makes it possible without the group getting separated.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  For the Dudhsagar waterfall trip, a Tempo Traveller is the ideal vehicle for the long drive to Mollem — spacious enough to keep the group energised for the hike ahead. Read more about our <Link href="/sightseeing/dudhsagar/" className="text-brand-blue hover:underline">Dudhsagar full-day trip</Link>.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Airport &amp; Railway Station Group Transfers</h2>
                <p className="text-slate-600 leading-relaxed">
                  Arriving as a group on the same flight or train? A single Tempo Traveller is far more economical than multiple individual cabs. We offer group airport transfers from both <Link href="/services/mopa-airport-taxi/" className="text-brand-blue hover:underline">Mopa Airport</Link> and <Link href="/services/dabolim-airport-taxi/" className="text-brand-blue hover:underline">Dabolim Airport</Link>, as well as group pickups from all four Goa railway stations. Luggage for a group of 12–17 people fits comfortably in the dedicated boot area.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Outstation &amp; Multi-Day Hire</h2>
                <p className="text-slate-600 leading-relaxed">
                  Need to travel from Goa to Bangalore, Pune, Hubli, Mangalore, or another city? Our Tempo Travellers are available for outstation journeys with experienced long-distance drivers. For multi-day packages, we provide overnight accommodation arrangements for the driver (included in the quote). Contact us with your full itinerary for a detailed, transparent quote.
                </p>
              </div>

              {/* Vehicle grid */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Choose Your Tempo Traveller</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  {vehicles.map((v) => (
                    <div key={v.name} className="card overflow-hidden">
                      <div className="relative h-44 bg-slate-100">
                        <Image
                          src={v.image}
                          alt={`EzyGoa ${v.name} available for hire in Goa`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 50vw"
                        />
                        {v.badge && (
                          <span className="absolute top-2 left-2 bg-brand-gold text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                            {v.badge}
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-brand-navy mb-1">{v.name}</h3>
                        <p className="text-xs text-slate-500 mb-3">{v.ideal}</p>
                        <div className="flex gap-4 text-xs text-slate-600 mb-3">
                          <span>👤 {v.seats} seats</span>
                          <span>🧳 {v.luggage} boot</span>
                        </div>
                        <ul className="space-y-1">
                          {v.features.map(f => (
                            <li key={f} className="flex items-center gap-1.5 text-xs text-slate-700">
                              <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">Images are representative. Actual vehicle may vary in colour and exact specification.</p>
              </div>

              {/* Use cases */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Popular Uses for Tempo Traveller Hire</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {useCases.map((u) => (
                    <div key={u.title} className="flex items-start gap-3 p-4 bg-brand-light rounded-xl">
                      <span className="text-2xl flex-shrink-0" aria-hidden="true">{u.icon}</span>
                      <div>
                        <h3 className="font-semibold text-brand-navy text-sm">{u.title}</h3>
                        <p className="text-xs text-slate-600 mt-1">{u.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-2">Pricing</h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Tempo Traveller hire rates depend on the vehicle type (12/17/20-seater or Urbania), duration (half-day, full-day, multi-day), and distance. Toll and state-border charges, where applicable, are additional. <strong>Contact us for current rates and a customised quote</strong> for your group size and itinerary. We confirm all fares upfront.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Get a Group Quote on WhatsApp
                  </a>
                  <a href="tel:+917406008393" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                    Call for Group Booking
                  </a>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Frequently Asked Questions</h2>
                <ServicePageFAQ items={faqItems} />
              </div>
            </article>

            <aside className="space-y-6">
              <div className="bg-brand-navy rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-bold text-lg mb-4">Book a Tempo Traveller</h3>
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
                  {['12, 17, 20-seater + Urbania','Full AC in all vehicles','Groups from 8 to 20','Day hire & multi-day options','Outstation journeys covered'].map(f => (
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
                  <li><Link href="/services/mopa-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Mopa Airport Group Transfer</Link></li>
                  <li><Link href="/services/dabolim-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Dabolim Airport Group Transfer</Link></li>
                  <li><Link href="/sightseeing/north-goa/" className="text-brand-blue text-sm hover:underline">→ North Goa Group Tour</Link></li>
                  <li><Link href="/sightseeing/dudhsagar/" className="text-brand-blue text-sm hover:underline">→ Dudhsagar Group Trip</Link></li>
                  <li><Link href="/fleet/" className="text-brand-blue text-sm hover:underline">→ View All Vehicles</Link></li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
