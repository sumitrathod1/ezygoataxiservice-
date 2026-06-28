'use client';

import { useState } from 'react';

export const faqs = [
  {
    category: 'Booking',
    questions: [
      {
        q: 'How do I book a taxi with EzyGoa?',
        a: 'You can book a taxi in three easy ways: (1) Use our online booking form on the Contact or Home page — it opens WhatsApp with your details pre-filled. (2) WhatsApp us directly at +91-7406008393. (3) Call us at +91-7406008393, available 24×7.',
      },
      {
        q: 'How far in advance should I book?',
        a: 'We recommend booking at least 2–3 hours in advance for local rides. For airport or railway transfers, book 12–24 hours ahead to guarantee vehicle availability. Last-minute bookings are welcome subject to availability.',
      },
      {
        q: 'Will I receive a confirmation after booking?',
        a: 'Yes. Once you send your booking request via WhatsApp, our team will confirm it within a few minutes, including driver name and vehicle details, usually sent the night before or a few hours before pickup.',
      },
      {
        q: 'Can I pre-book a taxi for early morning or late-night rides?',
        a: 'Absolutely. We operate 24 hours a day, 7 days a week, including late nights, early mornings, and public holidays. There is no extra surcharge for odd-hour rides.',
      },
    ],
  },
  {
    category: 'Payment',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept cash (INR), UPI payments (Google Pay, PhonePe, Paytm, BHIM), and bank transfers for advance bookings. We do not charge any convenience fee for digital payments.',
      },
      {
        q: 'Do I need to pay anything in advance?',
        a: 'For standard bookings, payment is made at the end of the trip — no advance payment is required. For multi-day packages or large vehicle bookings, we may request a partial advance to confirm the booking.',
      },
      {
        q: 'Are there any hidden charges?',
        a: 'No. The fare quoted at the time of booking is the fare you pay. Tolls (if applicable) and parking fees are extra and will be clearly communicated. There are no hidden charges, fuel surcharges, or night charges unless specified.',
      },
    ],
  },
  {
    category: 'Airport & Railway Transfers',
    questions: [
      {
        q: 'Which airports do you serve?',
        a: 'We serve both Mopa International Airport (GOX) in North Goa and Dabolim Airport (GOI) in South Goa. We offer pickup and drop-off services for both terminals.',
      },
      {
        q: 'Which railway stations do you cover?',
        a: 'We cover all four major railway stations in Goa: Madgao (Margao), Vasco da Gama, Karmali (Old Goa), and Thivim (Mapusa Road). We also serve smaller stations on request.',
      },
      {
        q: 'What if my flight or train is delayed?',
        a: 'We monitor your flight and train arrivals in real time. If your flight or train is delayed, our driver will wait — there is no extra charge for the first 60 minutes of waiting. After that, a nominal waiting charge applies.',
      },
      {
        q: 'Do you provide a meet-and-greet service at the airport?',
        a: "Yes. For airport pickups, our driver will be waiting at the arrivals hall with a name board displaying your name, so you can find us easily even if it's your first time at Mopa or Dabolim.",
      },
    ],
  },
  {
    category: 'Areas & Coverage',
    questions: [
      {
        q: 'Which areas of Goa do you cover?',
        a: 'We cover all of Goa — North Goa (Mapusa, Calangute, Baga, Anjuna, Vagator, Candolim, Panjim, Porvorim, Aldona), South Goa (Margao, Colva, Benaulim, Vasco, Palolem, Agonda), and Central Goa (Old Goa, Ponda). We can also arrange transfers to neighbouring Karnataka and Maharashtra on request.',
      },
      {
        q: 'Can I hire a cab for a full day of sightseeing?',
        a: 'Yes! Our day-hire option lets you book a vehicle and driver for 8–10 hours to explore Goa at your own pace. You can customise your itinerary, and the driver will guide you to local gems. Contact us for daily hire rates.',
      },
      {
        q: 'Do you offer outstation services beyond Goa?',
        a: 'Yes, we can arrange outstation transfers to destinations in neighbouring states, including Belagavi (Belgaum), Hubli, Mangalore, Mumbai, and Pune. Contact us for outstation quotes.',
      },
    ],
  },
  {
    category: 'Vehicles & Seating',
    questions: [
      {
        q: 'What types of vehicles do you have?',
        a: 'Our fleet includes: Hatchback (4 seats), Sedan – Maruti Dzire (4 seats), MPV – Ertiga (6 seats), SUV – Innova Crysta (6–7 seats), Mini Bus (up to 12 seats), and Bus (20+ seats). All vehicles are air-conditioned.',
      },
      {
        q: 'Can I request a specific vehicle?',
        a: 'Yes. When booking, simply mention the vehicle type you prefer. We will confirm availability and provide a quote. For the Innova Crysta and larger vehicles, advance booking is recommended.',
      },
      {
        q: 'Is the vehicle air-conditioned?',
        a: 'Yes, all our vehicles are fully air-conditioned. The AC will be running throughout your journey at no extra cost.',
      },
    ],
  },
  {
    category: 'Cancellation & Refunds',
    questions: [
      {
        q: 'What is your cancellation policy?',
        a: 'Cancellations made 12 or more hours before pickup are free of charge. Cancellations between 4–12 hours attract a 25% cancellation fee. Cancellations less than 4 hours before pickup or no-shows are charged 50% of the fare. Please refer to our Cancellation & Refund Policy page for full details.',
      },
      {
        q: 'How do I cancel a booking?',
        a: 'To cancel, call us at +91-7406008393 or send a WhatsApp message with your booking reference. Cancellations via WhatsApp are accepted but require confirmation from our team.',
      },
      {
        q: 'What if I need to change my pickup time or location?',
        a: 'Contact us as soon as possible and we will do our best to accommodate the change. Last-minute changes are handled on a best-effort basis depending on driver availability.',
      },
    ],
  },
  {
    category: 'Group Travel',
    questions: [
      {
        q: 'Do you offer group discounts?',
        a: 'Yes. For groups of 8 or more, or for bookings of multiple vehicles, we offer preferential group rates. Contact us with your requirements and we will provide a customised quote.',
      },
      {
        q: 'Can you handle a large group like a wedding party or corporate team?',
        a: 'Absolutely. We regularly handle large group transfers for weddings, corporate events, conference groups, and tour parties. We can deploy multiple vehicles simultaneously. Advance notice of at least 48 hours is appreciated for large bookings.',
      },
    ],
  },
];

function AccordionItem({
  q,
  a,
  isOpen,
  onToggle,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-brand-light transition-colors"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-brand-navy text-sm md:text-base pr-2">{q}</span>
        <svg
          className={`w-5 h-5 text-brand-blue flex-shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
          <p className="pt-4">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<string | null>('0-0');

  return (
    <div className="space-y-12">
      {faqs.map((category, catIdx) => (
        <div key={category.category}>
          <h2 className="text-xl font-bold text-brand-navy mb-4 flex items-center gap-3">
            <span className="w-8 h-8 bg-brand-sky/10 rounded-lg flex items-center justify-center text-brand-sky text-sm font-bold">
              {catIdx + 1}
            </span>
            {category.category}
          </h2>
          <div className="space-y-3">
            {category.questions.map((item, qIdx) => {
              const key = `${catIdx}-${qIdx}`;
              return (
                <AccordionItem
                  key={key}
                  q={item.q}
                  a={item.a}
                  isOpen={openIndex === key}
                  onToggle={() => setOpenIndex(openIndex === key ? null : key)}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
