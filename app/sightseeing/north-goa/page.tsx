import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20book%20a%20North%20Goa%20sightseeing%20tour';

export const metadata: Metadata = {
  title: 'North Goa Sightseeing Tour – Beaches, Forts & Markets by Cab | EzyGoa',
  description:
    'Book a North Goa sightseeing tour by taxi: Fort Aguada, Calangute, Baga, Anjuna, Chapora Fort, Vagator & Panaji. Full-day cab hire with experienced local driver. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/sightseeing/north-goa/` },
  openGraph: {
    title: 'North Goa Sightseeing Tour – EzyGoa',
    description: 'Full-day North Goa tour by taxi. Cover beaches, forts, markets and more with a knowledgeable local driver.',
    url: `${SITE}/sightseeing/north-goa/`,
    images: [{ url: '/images/north-goa.jpg', alt: 'North Goa sightseeing tour: Calangute Beach and Fort Aguada view' }],
  },
};

const faqItems = [
  {
    q: 'How many spots can we cover in a North Goa day tour?',
    a: "A well-paced full-day North Goa tour (8–10 hours, starting around 9 AM) can comfortably cover 6–8 major spots: Fort Aguada, Sinquerim Beach, Calangute, Baga, Anjuna, Vagator/Chapora Fort, and a sunset viewpoint. Your driver will suggest an optimal sequence to avoid backtracking.",
  },
  {
    q: 'When is the Anjuna Flea Market open?',
    a: "The Anjuna Flea Market operates every Wednesday from approximately 9 AM to sunset, during the tourist season (October to May). If your tour falls on a Wednesday, we strongly recommend including it — it is one of Goa's most colourful and iconic markets. Saturday Night Bazaar at Arpora is another option for evening visits.",
  },
  {
    q: 'Can we combine North and South Goa in one day?',
    a: "It is possible to combine highlights from both regions in a long day, but you will need an early start (6–7 AM) and will not be able to linger at each spot. We generally recommend dedicating a separate day to each region for a relaxed experience. Let us know your interests and we will plan accordingly.",
  },
  {
    q: 'What time should we start the North Goa sightseeing tour?',
    a: "We recommend starting by 8:30–9:00 AM to beat the midday heat and the tourist crowds at popular beaches. This also gives you time to end the day at a sunset viewpoint — Chapora Fort or Vagator are perfect for this. Our driver can pick you up directly from your hotel.",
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
    { '@type': 'ListItem', position: 3, name: 'North Goa Sightseeing', item: `${SITE}/sightseeing/north-goa/` },
  ],
};

const spots = [
  { name: 'Fort Aguada', desc: 'A magnificent 17th-century Portuguese fort at the mouth of the Mandovi River, commanding sweeping views of the Arabian Sea and the Goa coast.', tip: 'Best in morning light — visit first to beat crowds.' },
  { name: 'Sinquerim Beach', desc: 'A quieter, protected beach at the base of Fort Aguada, popular for water sports including jet skiing and parasailing.', tip: 'Combine with Fort Aguada — they are steps apart.' },
  { name: 'Calangute Beach', desc: "Dubbed the 'Queen of Beaches,' Calangute is North Goa's longest beach, stretching 7 km. Lively, packed with shacks, water sports, and souvenir stalls.", tip: 'Great for a quick dip and lunch at a beach shack.' },
  { name: 'Baga Beach', desc: "Adjacent to Calangute, Baga is famous for its buzzing nightlife, beach clubs, and watersports. Tito's Lane is the epicentre of Goa's party scene.", tip: 'Best explored in the late afternoon into evening.' },
  { name: 'Anjuna Beach & Market', desc: 'Anjuna is known for its rocky, dramatic coastline and the legendary Wednesday Flea Market — Goa\'s most colourful open-air shopping experience.', tip: 'Visit on a Wednesday for the flea market (Oct–May).' },
  { name: 'Chapora Fort', desc: "Made famous by the Bollywood film 'Dil Chahta Hai,' Chapora Fort sits on a clifftop overlooking Vagator Beach and the Chapora River estuary.", tip: 'Perfect for a golden-hour sunset — arrive by 5:30 PM.' },
  { name: 'Vagator Beach', desc: 'A stunning two-part beach split by dramatic red laterite cliffs. Little Vagator (Ozran Beach) is a hidden gem popular with backpackers and yoga enthusiasts.', tip: 'Ozran Beach is a short walk down the cliff path.' },
  { name: 'Panaji (Panjim)', desc: "Goa's charming capital, featuring the Latin Quarter of Fontainhas, the iconic Church of Our Lady of the Immaculate Conception, and Portuguese-era architecture.", tip: 'Visit the Church of Our Lady — striking white baroque facade.' },
];

export default function NorthGoaSightseeingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/sightseeing/" className="hover:text-white transition-colors">Sightseeing</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">North Goa Tour</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            North Goa Sightseeing Tour – Beaches, Forts &amp; Markets by Cab
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Discover the best of North Goa in a comfortable AC taxi — from the majestic Fort Aguada and the famous Anjuna Market to sunset at Chapora Fort and the buzzing Baga strip.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-8">
              {/* Hero Image */}
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/north-goa.jpg"
                  alt="Aerial view of North Goa beaches and Fort Aguada during a sightseeing cab tour"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">The North Goa Experience</h2>
                <p className="text-slate-600 leading-relaxed">
                  North Goa is the most visited part of the state, and with good reason. It packs an extraordinary variety of experiences into a relatively compact area: golden beaches with lively beach shacks, imposing 400-year-old Portuguese forts with sea views, colourful weekly markets overflowing with silver jewellery, handicrafts, and spices, and a bohemian nightlife scene that has drawn travellers from around the world since the 1960s.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our North Goa sightseeing cab hire pairs you with an experienced local driver who navigates the sometimes narrow and winding roads with ease, while offering insights into each spot — from the history of Chapora Fort to the best shack on Calangute for a cold King&rsquo;s beer. You set the pace, you choose the stops, and you relax while we handle the driving.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">A Flexible Itinerary</h2>
                <p className="text-slate-600 leading-relaxed">
                  A typical North Goa day tour starts at your hotel between 8:30 and 9:00 AM. We generally suggest beginning at Fort Aguada — the views are best in morning light before the heat peaks. From there, the tour flows naturally southward through Sinquerim to Calangute, with a beach-shack lunch break, then up through Baga to Anjuna and across to Vagator and Chapora Fort for a memorable sunset. If you have specific interests — watersports, shopping, or photography — we build the route around those.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  If a Wednesday visit coincides with your stay, the Anjuna Flea Market is an unmissable addition. Over 2,000 stalls spread across a hillside above the beach, selling everything from Tibetan artefacts and Kashmiri shawls to Goa-printed clothing and fresh coconuts. Similarly, the Saturday Night Market at Arpora draws enormous crowds for an evening of food, live music, and shopping.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Vehicles for Your North Goa Tour</h2>
                <p className="text-slate-600 leading-relaxed">
                  For couples or solo travellers, the comfortable Maruti Dzire sedan provides a smooth, fuel-efficient ride. Families of 4–6 should consider the spacious Ertiga MPV or the premium Innova Crysta. For larger groups, a <Link href="/services/tempo-traveller-hire/" className="text-brand-blue hover:underline">Tempo Traveller</Link> keeps everyone together. <strong>Contact us for current day-hire rates</strong> based on your group size and vehicle choice.
                </p>
              </div>

              {/* Spots grid */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">What to See – North Goa Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {spots.map((spot) => (
                    <div key={spot.name} className="card p-5">
                      <h3 className="font-bold text-brand-navy mb-2">{spot.name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-2">{spot.desc}</p>
                      <p className="text-xs text-brand-sky font-medium">💡 {spot.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking CTA */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-2">Book Your North Goa Sightseeing Taxi</h2>
                <p className="text-slate-600 text-sm mb-4">
                  Book a full-day North Goa tour via WhatsApp or phone. Tell us your dates, hotel location, group size, and any must-see spots — we confirm the booking within minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Book North Goa Tour on WhatsApp
                  </a>
                  <a href="tel:+917406008393" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-navy text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                    Call +91-7406008393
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
                <h3 className="font-bold text-lg mb-1">North Goa Day Tour</h3>
                <p className="text-white/70 text-sm mb-4">Full-day cab hire • 8–10 hours</p>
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
                  {['Hotel pickup included','Flexible itinerary','Local driver-guide','AC vehicle','Contact for current rates'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-brand-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-5">
                <h3 className="font-bold text-brand-navy mb-3 text-sm uppercase tracking-wide">More Tours</h3>
                <ul className="space-y-2">
                  <li><Link href="/sightseeing/south-goa/" className="text-brand-blue text-sm hover:underline">→ South Goa Sightseeing</Link></li>
                  <li><Link href="/sightseeing/dudhsagar/" className="text-brand-blue text-sm hover:underline">→ Dudhsagar Waterfall Trip</Link></li>
                  <li><Link href="/services/tempo-traveller-hire/" className="text-brand-blue text-sm hover:underline">→ Tempo Traveller for Groups</Link></li>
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
