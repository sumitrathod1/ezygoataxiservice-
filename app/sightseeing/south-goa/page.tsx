import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20book%20a%20South%20Goa%20sightseeing%20tour';

export const metadata: Metadata = {
  title: 'South Goa Sightseeing Tour – Churches, Beaches & Spice Farms by Cab | EzyGoa',
  description:
    'Book a South Goa sightseeing tour by taxi: Basilica of Bom Jesus, Se Cathedral, Colva Beach, Palolem, and spice plantations. Full-day cab hire from Panaji or North Goa. Call +91-7406008393.',
  alternates: { canonical: `${SITE}/sightseeing/south-goa/` },
  openGraph: {
    title: 'South Goa Sightseeing Tour – EzyGoa',
    description: 'Full-day South Goa sightseeing by cab. Old Goa churches, serene beaches, spice farms — all in one comfortable tour.',
    url: `${SITE}/sightseeing/south-goa/`,
    images: [{ url: '/images/south-goa.jpg', alt: 'Basilica of Bom Jesus in Old Goa and South Goa beaches during cab tour' }],
  },
};

const faqItems = [
  {
    q: 'Can we combine Old Goa churches and South Goa beaches in one day?',
    a: "Yes, this is actually a classic combination. Old Goa (which is technically in Central Goa near Panaji) is conveniently en route when driving south. A typical South Goa day starts in Old Goa at the Basilica of Bom Jesus and Se Cathedral, then continues south to Colva, Benaulim, and — if you have time — Palolem. Budget 10–11 hours for this route.",
  },
  {
    q: 'Is Palolem Beach worth visiting from North Goa?',
    a: "Absolutely, but the drive from North Goa to Palolem is long (approximately 65–70 km, around 90 minutes each way). If you are based in North Goa and want to see Palolem, we recommend an early start and dedicating a full day purely to South Goa. Alternatively, consider visiting the closer South Goa beaches like Colva or Benaulim.",
  },
  {
    q: 'What is the best time to visit the Basilica of Bom Jesus?',
    a: "The Basilica is open daily from 9 AM to 6:30 PM (closed between 12–3 PM on weekdays in some seasons). Morning visits (9–11 AM) are less crowded. The feast day of St. Francis Xavier on 3 December draws massive crowds — plan around this if you prefer quieter sightseeing. The basilica is UNESCO-listed and free to enter.",
  },
  {
    q: 'Can we visit a spice plantation on a South Goa day tour?',
    a: "Yes. Goa has several spice plantation tours (around Ponda, which is between Panaji and Margao) that are easy to include in a South Goa day. Tours typically run from 10 AM to 2 PM and include a plantation walk, elephant interaction (at some farms), and a traditional Goan lunch. Let us know your interest and we will route the day accordingly.",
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

const spots = [
  { name: 'Basilica of Bom Jesus (UNESCO)', desc: "One of the finest examples of baroque architecture in India. Houses the mortal remains of St. Francis Xavier, revered by Catholics worldwide. A must-see in Old Goa.", tip: 'Combine with Se Cathedral — they are 500 m apart.' },
  { name: 'Se Cathedral', desc: "The largest church in Asia, dedicated to St. Catherine of Alexandria. Its massive Golden Bell is famous across the Christian world. Located in Old Goa.", tip: 'Allow 30–45 minutes to explore the interiors.' },
  { name: 'Church of St. Cajetan', desc: 'Built in 1651 by Italian monks, this church is modelled on St. Peter\'s Basilica in Rome and features beautiful Corinthian columns and frescoed interiors.', tip: 'Free to enter — often less crowded than the Basilica.' },
  { name: 'Colva Beach', desc: "South Goa's longest beach (8 km), wide, white-sanded and far less crowded than Calangute. The village of Colva has an old-world Goan charm.", tip: 'Best for swimming early morning or late afternoon.' },
  { name: 'Benaulim Beach', desc: "One of the quietest and most pristine beaches in Goa. Favoured by long-staying visitors who appreciate the relaxed pace and lack of crowds.", tip: 'Excellent fresh seafood restaurants line the beach road.' },
  { name: 'Palolem Beach', desc: "A crescent-shaped beach sheltered by headlands — frequently listed among the most beautiful in Asia. Popular with backpackers, yoga practitioners, and water sport enthusiasts.", tip: 'Silent Disco nights at some beach shacks — check local listings.' },
  { name: 'Spice Plantation Tour', desc: 'Ponda taluka is home to several working spice farms offering guided tours through pepper, cardamom, vanilla, nutmeg, and cashew plants with traditional Goan lunch.', tip: 'Book in advance — tours are usually morning-only.' },
  { name: 'Shantadurga Temple', desc: "Goa's most visited Hindu temple, dedicated to Goddess Shantadurga. A serene, important pilgrimage site set among forested hills in Ponda.", tip: 'Remove shoes and dress modestly before entering.' },
];

export default function SouthGoaSightseeingPage() {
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
            <span className="text-white" aria-current="page">South Goa Tour</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            South Goa Sightseeing Tour – Churches, Beaches &amp; Spice Farms
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Experience the quieter, more spiritual side of Goa — UNESCO-listed basilicas in Old Goa, serene South Goa beaches, working spice plantations, and ancient temples.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-8">
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/south-goa.jpg"
                  alt="Basilica of Bom Jesus in Old Goa and tranquil South Goa beach during sightseeing cab tour"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">A Different Face of Goa</h2>
                <p className="text-slate-600 leading-relaxed">
                  While North Goa draws visitors with its beaches and nightlife, South Goa offers a more contemplative experience. Here, you will find UNESCO World Heritage churches that date back to the 16th century, pristine beaches that have not been overrun by beach shacks, working spice plantations fragrant with cardamom and pepper, and ancient Hindu temples set among wooded hills.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Our South Goa sightseeing tour covers the essential highlights of this region — from the Old Goa churches at the tour&rsquo;s midpoint to the long sandy beaches of Colva, Benaulim, and Palolem in the south. Your EzyGoa driver will guide you through the history and culture of each site, making this a genuinely enriching day out.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Old Goa – The Heritage Heart</h2>
                <p className="text-slate-600 leading-relaxed">
                  Any South Goa tour must begin in Old Goa, the former capital of the Portuguese Estado da India and now a UNESCO World Heritage Site. The Basilica of Bom Jesus — completed in 1605 — contains the body of St. Francis Xavier, preserved for over 400 years and displayed to pilgrims every 10 years. Adjacent to it stands the imposing Se Cathedral, the largest church in Asia, its Golden Bell audible from across the river.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Old Goa can be explored in two to three hours. After the churches, the tour continues south along the NH366 through Margao, Goa&rsquo;s bustling commercial capital, and onward to the beaches.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">South Goa Beaches – Space and Serenity</h2>
                <p className="text-slate-600 leading-relaxed">
                  Unlike the packed beaches of North Goa, Colva, Benaulim, and Palolem offer wide, relatively uncrowded shores where you can actually find a quiet patch of sand. Colva, stretching for 8 km, is the most accessible from Margao. Benaulim, just south of Colva, is even quieter, with excellent seafood restaurants and a relaxed village feel. Palolem — the furthest south — is arguably the most beautiful beach in all of Goa, its crescent shape sheltered by palms and headlands.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  For those who want to venture even further, we can extend the tour to include Agonda (ideal for a quiet swim or yoga session) or even Butterfly Beach (accessible by boat from Palolem).
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Spice Farms &amp; Temples</h2>
                <p className="text-slate-600 leading-relaxed">
                  Goa&rsquo;s spice plantations — mostly concentrated in the Ponda taluka between Panaji and Margao — offer a fascinating insight into tropical agriculture. A guided plantation walk covers pepper vines, vanilla orchids, cardamom bushes, cashew trees, and jackfruit, followed by a traditional Goan lunch served on banana leaves. We can include a spice farm visit as the first stop on the South Goa tour (10 AM slots are common).
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Ponda also houses the famous Shantadurga Temple, Mangeshi Temple, and several other important Hindu shrines that offer insight into Goa&rsquo;s pre-colonial religious heritage.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Vehicles &amp; Pricing</h2>
                <p className="text-slate-600 leading-relaxed">
                  Choose from the Maruti Dzire (1–4 passengers), Ertiga MPV (up to 6), Innova Crysta (up to 7), or a <Link href="/services/tempo-traveller-hire/" className="text-brand-blue hover:underline">Tempo Traveller</Link> for larger groups. Day-hire rates cover an 8–10 hour window. <strong>Contact us for current rates</strong> — we quote upfront before confirmation.
                </p>
              </div>

              {/* Spots grid */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">South Goa Sightseeing Highlights</h2>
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
                <h2 className="text-xl font-bold text-brand-navy mb-2">Book Your South Goa Sightseeing Taxi</h2>
                <p className="text-slate-600 text-sm mb-4">
                  Ready to explore? WhatsApp us your dates, hotel location, and group size. We confirm your South Goa tour booking within minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Book South Goa Tour on WhatsApp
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
                <h3 className="font-bold text-lg mb-1">South Goa Day Tour</h3>
                <p className="text-white/70 text-sm mb-4">Full-day cab hire • 8–11 hours</p>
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
                  {['Old Goa + beaches in one day','Flexible itinerary','Spice farm option available','AC vehicle from your hotel','Contact for current rates'].map(f => (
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
                  <li><Link href="/sightseeing/north-goa/" className="text-brand-blue text-sm hover:underline">→ North Goa Sightseeing</Link></li>
                  <li><Link href="/sightseeing/dudhsagar/" className="text-brand-blue text-sm hover:underline">→ Dudhsagar Waterfall Trip</Link></li>
                  <li><Link href="/services/dabolim-airport-taxi/" className="text-brand-blue text-sm hover:underline">→ Dabolim Airport Taxi</Link></li>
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
