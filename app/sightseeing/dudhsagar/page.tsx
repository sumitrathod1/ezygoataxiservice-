import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServicePageFAQ from '@/components/ServicePageFAQ';

const SITE = 'https://www.ezygoataxiservices.com';
const WA_URL =
  'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%2C%20I%20would%20like%20to%20book%20a%20Dudhsagar%20Waterfall%20full-day%20trip';

export const metadata: Metadata = {
  title: "Dudhsagar Waterfall Trip From Goa – Full-Day Taxi & Jeep Safari | EzyGoa",
  description:
    "Book a full-day Dudhsagar Waterfall trip from Goa by taxi. Includes drive to Mollem, jeep safari into the wildlife sanctuary, and return. Best visited June–October. Call +91-7406008393.",
  alternates: { canonical: `${SITE}/sightseeing/dudhsagar/` },
  openGraph: {
    title: "Dudhsagar Waterfall Trip From Goa – EzyGoa",
    description: "Full-day Dudhsagar trip: taxi from your hotel + jeep safari in Bhagwan Mahavir Wildlife Sanctuary. Book via WhatsApp.",
    url: `${SITE}/sightseeing/dudhsagar/`,
    images: [{ url: '/images/dudhsagar.jpg', alt: "Dudhsagar Waterfalls Goa cascading 310 metres in Bhagwan Mahavir Wildlife Sanctuary" }],
  },
};

const faqItems = [
  {
    q: "Can I reach Dudhsagar Waterfall by private car?",
    a: "No. Private cars are not permitted beyond the Mollem/Kulem checkpoint. From there, you must take an authorised jeep safari (arranged locally) into the Bhagwan Mahavir Wildlife Sanctuary to reach the waterfall base. Our taxi takes you from your hotel to Mollem, where the jeep transfer begins.",
  },
  {
    q: "When is the best time to visit Dudhsagar?",
    a: "Dudhsagar is most spectacular during and just after the monsoon season — July through October — when the falls are at full force and the surrounding jungle is intensely green. October and November offer a good balance of water volume and clear skies for photography. The falls are at their weakest in April–May (pre-monsoon) and are sometimes inaccessible from June–July due to high water or forest department closures.",
  },
  {
    q: "How long does the full-day Dudhsagar trip take?",
    a: "Plan for a full day — approximately 10–12 hours from departure to return. From Mapusa or Calangute, the one-way drive to Mollem takes about 2 to 2.5 hours. Add a 45-minute jeep safari each way, plus 1–2 hours at the waterfall base. Factor in stops for lunch and photo opportunities.",
  },
  {
    q: "Is the Dudhsagar trip accessible year-round?",
    a: "No. The Bhagwan Mahavir Wildlife Sanctuary and the jeep safari routes are subject to closure by the Goa Forest Department — typically during peak monsoon (June–July) when water levels are dangerous, and occasionally during forest fire season. We always verify accessibility before confirming the trip. If Dudhsagar is closed, we will suggest alternative itineraries.",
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
    { '@type': 'ListItem', position: 3, name: 'Dudhsagar Trip', item: `${SITE}/sightseeing/dudhsagar/` },
  ],
};

const itinerary = [
  { time: '6:00 – 7:00 AM', step: 'Pickup from your hotel in North Goa (Mapusa, Calangute, Panaji area). An early start beats the heat and the jeep queue.' },
  { time: '8:30 – 9:00 AM', step: 'Arrive at Mollem (Kulem checkpoint). Arrange your jeep safari tickets here. Our driver waits while you are on the jeep.' },
  { time: '9:00 – 9:45 AM', step: 'Jeep safari through Bhagwan Mahavir Wildlife Sanctuary — a thrilling off-road drive through dense forest.' },
  { time: '10:00 – 12:00 PM', step: 'Arrive at Dudhsagar base. Swim in the natural pool if conditions allow, explore the viewpoints, photograph the falls.' },
  { time: '12:00 – 12:45 PM', step: 'Return jeep to Mollem checkpoint. Optional lunch at a local restaurant near Mollem.' },
  { time: '1:00 – 3:30 PM', step: 'Optional stop at Castle Rock or Tambdi Surla Temple (Goa\'s oldest surviving temple) en route back north.' },
  { time: '4:30 – 5:30 PM', step: 'Return to your hotel in Goa.' },
];

export default function DudhsagarPage() {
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
            <span className="text-white" aria-current="page">Dudhsagar Waterfall Trip</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Dudhsagar Waterfall Trip From Goa – Full-Day Taxi &amp; Jeep Safari
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Experience one of India&rsquo;s most majestic waterfalls — a 310-metre cascade deep in the Bhagwan Mahavir Wildlife Sanctuary. A full-day adventure departing from any Goa hotel.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 space-y-8">
              <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden bg-slate-100">
                <Image
                  src="/images/dudhsagar.jpg"
                  alt="Dudhsagar Waterfalls cascading 310 metres in Bhagwan Mahavir Wildlife Sanctuary, Goa, during monsoon season"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  priority
                />
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-brand-navy">Dudhsagar – India&rsquo;s Sea of Milk</h2>
                <p className="text-slate-600 leading-relaxed">
                  The name Dudhsagar literally means &ldquo;Sea of Milk&rdquo; in Konkani — and when you see the falls in full monsoon flood, the name makes complete sense. A curtain of white water plunges 310 metres over four distinct tiers of rock, generating a perpetual mist and the roar of thousands of gallons per second. It is one of the tallest waterfalls in India and among the most photographed — yet reaching it remains an adventure that filters out casual visitors.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Located on the Goa–Karnataka border within the Bhagwan Mahavir Wildlife Sanctuary, Dudhsagar is inaccessible by private vehicle. The journey requires a jeep safari from the Mollem forest checkpoint — a thrilling off-road ride through the dense Western Ghats jungle. EzyGoa drives you from your hotel directly to Mollem, so you can focus on the experience rather than the logistics.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">What to Expect at the Waterfall</h2>
                <p className="text-slate-600 leading-relaxed">
                  The jeep drops you at a point within walking distance of the waterfall base. During peak months (August–October), the water volume is at its most impressive, and a natural pool forms at the base where visitors can swim. The surrounding forest is teeming with wildlife — Malabar giant squirrels, monkeys, various hornbills, and if you are very lucky, a glimpse of a gaur or leopard along the trail.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Bring waterproof bags for your camera and phone — the mist from the falls reaches the pool area even in dry weather. Wear footwear you do not mind getting wet. Carry enough water and snacks, as the facilities near the falls are basic.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">The Best Time to Visit</h2>
                <p className="text-slate-600 leading-relaxed">
                  Dudhsagar is most powerful during the monsoon (July–October) and the two months immediately following (October–December). The falls can be partly dry by March and may be nearly invisible by April or May. The jeep safari routes are sometimes closed during the height of monsoon (mid-June through July) due to flooding — we always verify current conditions before confirming your booking.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  For photography, November–January offers the ideal combination: still plenty of water, clearer skies, and the surrounding forest still lush after the rains. October through early December is when most dedicated travellers visit.
                </p>

                <h2 className="text-2xl font-bold text-brand-navy mt-8">Combining with Other Stops</h2>
                <p className="text-slate-600 leading-relaxed">
                  On the return journey, we can stop at the ancient Tambdi Surla Mahadeva Temple — Goa&rsquo;s oldest surviving stone temple, dating to the 12th century, set in a forest clearing near Bhagwan Mahavir Wildlife Sanctuary. The drive back also passes through beautiful spice plantation country near Ponda, where a late afternoon visit can round off the day beautifully.
                </p>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="text-xl font-bold text-brand-navy mb-5">Sample Day Itinerary</h2>
                <div className="space-y-3">
                  {itinerary.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-36 text-xs font-semibold text-brand-sky pt-0.5">{item.time}</div>
                      <div className="flex-1 pb-3 border-b border-slate-100 text-sm text-slate-700">{item.step}</div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">Times are approximate and depend on hotel location (Mapusa/Calangute used above) and traffic conditions.</p>
              </div>

              {/* What to carry */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                <h2 className="text-lg font-bold text-amber-900 mb-3">What to Carry</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    'Water (minimum 2 litres per person)',
                    'Snacks and light lunch (few options near falls)',
                    'Waterproof bags for phone and camera',
                    'Change of clothes (you will likely get wet)',
                    'Footwear you can wade in (sandals or sport shoes)',
                    'Sunscreen and insect repellent',
                    'Prescription medication if needed',
                    'Cash (jeep safari is usually cash-only)',
                  ].map(item => (
                    <div key={item} className="flex items-start gap-2 text-sm text-amber-800">
                      <svg className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking CTA */}
              <div className="bg-brand-light rounded-2xl p-6">
                <h2 className="text-xl font-bold text-brand-navy mb-2">Book Your Dudhsagar Trip</h2>
                <p className="text-slate-600 text-sm mb-4">
                  Our taxi takes you door-to-door, from your hotel to Mollem and back. <strong>Contact us for current rates</strong>. We verify waterfall accessibility before confirming and suggest alternatives if needed.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-sm">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Book Dudhsagar Trip on WhatsApp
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
                <h3 className="font-bold text-lg mb-1">Dudhsagar Full-Day Trip</h3>
                <p className="text-white/70 text-sm mb-4">Approx. 10–12 hours • Jeep safari separate</p>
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
                  {['Hotel-to-Mollem-to-hotel','Best Oct–Dec (peak season)','Accessibility verified before booking','AC vehicle for the drive','Contact for current rates'].map(f => (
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
                  <li><Link href="/sightseeing/south-goa/" className="text-brand-blue text-sm hover:underline">→ South Goa Sightseeing</Link></li>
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
