import type { Metadata } from 'next';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import GoogleReviews from '@/components/GoogleReviews';

export const metadata: Metadata = {
  title: 'Contact Us – Book a Taxi in Goa | EzyGoa Taxi Services',
  description:
    'Contact EzyGoa Taxi Services to book a taxi in Goa. Call +91-7406008393, WhatsApp us, or use our online booking form. Based in Mapusa, available 24×7 across Goa.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/contact/',
  },
  openGraph: {
    title: 'Contact EzyGoa Taxi Services – Book a Goa Taxi',
    description:
      'Book a taxi in Goa via phone, WhatsApp, or our online form. 24×7 service, based in Mapusa.',
    url: 'https://www.ezygoataxiservices.com/contact/',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ezygoataxiservices.com/' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.ezygoataxiservices.com/contact/' },
  ],
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'TaxiService'],
  name: 'EzyGoa Taxi Services',
  telephone: '+91-7406008393',
  email: 'ezygoataxiservices@gmail.com',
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
  url: 'https://www.ezygoataxiservices.com',
  sameAs: [
    'https://www.instagram.com/ezygoataxiservices',
    'https://www.google.com/maps/search/EzyGoa+Taxi+Services+Mapusa+Goa',
  ],
};

const contactMethods = [
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
    ),
    title: 'Call Us',
    detail: '+91-7406008393',
    sub: 'Available 24×7',
    href: 'tel:+917406008393',
    color: 'bg-brand-blue',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    title: 'WhatsApp',
    detail: '917406008393',
    sub: 'Fastest response',
    href: 'https://wa.me/917406008393?text=Hello%20EzyGoa%20Taxi%20Services%20I%20would%20like%20to%20book%20a%20taxi',
    color: 'bg-green-500',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
      </svg>
    ),
    title: 'Email',
    detail: 'ezygoataxiservices@gmail.com',
    sub: 'We reply within a few hours',
    href: 'mailto:ezygoataxiservices@gmail.com',
    color: 'bg-brand-gold',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Our Location',
    detail: 'Bhatti Parra, Mapusa',
    sub: 'Bardez, Goa 403510',
    href: 'https://www.google.com/maps/search/EzyGoa+Taxi+Services+Mapusa+Goa',
    color: 'bg-red-500',
  },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Contact</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Book a taxi, ask a question, or just say hello. We&rsquo;re available 24×7 for all your Goa travel needs.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white" aria-labelledby="contact-methods-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="contact-methods-heading" className="sr-only">Contact Methods</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="card p-6 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {method.icon}
                </div>
                <h3 className="font-bold text-brand-navy mb-1">{method.title}</h3>
                <p className="text-sm text-slate-700 font-medium break-all">{method.detail}</p>
                <p className="text-xs text-slate-500 mt-1">{method.sub}</p>
              </a>
            ))}
          </div>

          {/* Booking Form + Info */}
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-brand-navy mb-2">Book Your Taxi</h2>
              <p className="text-slate-600 text-sm mb-6">
                Fill in the form below. On submit, WhatsApp will open with your details pre-filled — confirm by sending the message.
              </p>
              <BookingForm />
            </div>

            {/* Info Sidebar */}
            <aside className="space-y-6">
              {/* Hours */}
              <div className="card p-6">
                <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Operating Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Mon – Sun</span>
                    <span className="font-semibold text-brand-navy">24 Hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Public Holidays</span>
                    <span className="font-semibold text-green-600">Open</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    We never close. Book any time, day or night.
                  </p>
                </div>
              </div>

              {/* Payment */}
              <div className="card p-6">
                <h3 className="font-bold text-brand-navy mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-brand-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  Payment Methods
                </h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> Cash (INR)
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> UPI (GPay, PhonePe, Paytm)
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500">✓</span> Bank Transfer (advance booking)
                  </div>
                </div>
              </div>

              {/* Quick Call */}
              <div className="bg-brand-navy rounded-2xl p-6 text-white">
                <h3 className="font-bold mb-3">Need Immediate Help?</h3>
                <p className="text-sm text-white/80 mb-4">
                  For urgent bookings or last-minute changes, call us directly.
                </p>
                <a
                  href="tel:+917406008393"
                  className="flex items-center justify-center gap-2 bg-brand-gold text-white font-bold py-3 rounded-xl hover:bg-brand-amber transition-colors w-full"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  +91-7406008393
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="py-16 bg-white" aria-labelledby="contact-reviews-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-brand-sky font-semibold text-sm uppercase tracking-wider">Google Reviews</span>
            <h2 id="contact-reviews-heading" className="text-3xl font-bold text-brand-navy mt-2 mb-3">
              Trusted by Travellers
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              See what our customers say about EzyGoa on Google.
            </p>
          </div>
          <GoogleReviews />
        </div>
      </section>

      {/* Google Map */}
      <section className="py-10 bg-brand-light" aria-labelledby="map-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="map-heading" className="text-2xl font-bold text-brand-navy mb-6 text-center">Find Us on the Map</h2>
          <div className="rounded-2xl overflow-hidden shadow-card">
            <iframe
              title="EzyGoa Taxi Services location in Mapusa, Goa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3842.9!2d73.8091!3d15.5957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDM1JzQ0LjUiTiA3M8KwNDgnMzIuOCJF!5e0!3m2!1sen!2sin!4v1!"
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-center text-sm text-slate-500 mt-3">
            Bhatti Parra, Mapusa, Bardez, Goa 403510 &mdash;{' '}
            <a
              href="https://www.google.com/maps/search/EzyGoa+Taxi+Services+Mapusa+Goa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-blue hover:underline"
            >
              Open in Google Maps
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
