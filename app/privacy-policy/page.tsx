import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | EzyGoa Taxi Services',
  description:
    'Read the Privacy Policy of EzyGoa Taxi Services. We are committed to protecting your personal information in compliance with applicable Indian law.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/privacy-policy/',
  },
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Privacy Policy</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">

            <div className="bg-brand-light rounded-2xl p-6 mb-8 text-sm text-slate-600">
              This Privacy Policy explains how <strong>EzyGoa Taxi Services</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), operating from Bhatti Parra, Mapusa, Bardez, Goa 403510, India, collects, uses, and protects your personal information when you use our website or services.
            </div>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">1. Information We Collect</h2>
            <p className="text-slate-600 mb-3 text-sm">We collect the following categories of personal information:</p>
            <ul className="text-slate-600 text-sm space-y-2 mb-6 list-disc pl-5">
              <li><strong>Identity & Contact:</strong> Full name, phone number, email address.</li>
              <li><strong>Booking Details:</strong> Pickup and drop location, travel date, vehicle preference, number of passengers.</li>
              <li><strong>Communication:</strong> Messages, queries, or feedback you send us via WhatsApp, email, or our website form.</li>
              <li><strong>Technical Data:</strong> IP address, browser type, pages visited, and time spent on our website (collected via standard server logs).</li>
            </ul>
            <p className="text-slate-600 text-sm mb-6">We do <strong>not</strong> collect payment card details. Payments are made in cash or via UPI directly to the driver or through third-party UPI apps — no card data passes through our systems.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">2. How We Use Your Information</h2>
            <ul className="text-slate-600 text-sm space-y-2 mb-6 list-disc pl-5">
              <li>To confirm and fulfil your taxi booking.</li>
              <li>To communicate booking details, driver information, and pick-up reminders.</li>
              <li>To respond to queries and provide customer support.</li>
              <li>To improve our services and website experience.</li>
              <li>To comply with legal and regulatory obligations under Indian law.</li>
            </ul>
            <p className="text-slate-600 text-sm mb-6">We do <strong>not</strong> sell, rent, or trade your personal information to third parties for their own marketing purposes.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">3. WhatsApp Communication</h2>
            <p className="text-slate-600 text-sm mb-6">Our booking system redirects you to WhatsApp (operated by Meta Platforms, Inc.) with pre-filled booking details. Once you send a WhatsApp message, your communication is also subject to <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">WhatsApp&rsquo;s Privacy Policy</a>. We store booking records received via WhatsApp only as long as necessary for service delivery.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">4. Data Sharing</h2>
            <p className="text-slate-600 text-sm mb-3">We may share your information with:</p>
            <ul className="text-slate-600 text-sm space-y-2 mb-6 list-disc pl-5">
              <li><strong>Our drivers:</strong> Name and phone number are shared with the assigned driver to facilitate pickup.</li>
              <li><strong>Law enforcement:</strong> If required by Indian law, court order, or government authority.</li>
              <li><strong>Service providers:</strong> Third-party tools used to operate our website (e.g., hosting providers), who are bound by confidentiality obligations.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">5. Data Retention</h2>
            <p className="text-slate-600 text-sm mb-6">We retain booking records for a maximum of 2 years after the date of service, after which they are deleted. Technical log data is retained for up to 90 days.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">6. Cookies</h2>
            <p className="text-slate-600 text-sm mb-6">Our website may use essential cookies to ensure core functionality. We do not use tracking cookies or third-party advertising cookies. No cookie consent banner is required for strictly necessary cookies under applicable Indian law.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">7. Your Rights</h2>
            <p className="text-slate-600 text-sm mb-3">Under applicable Indian law (including the Digital Personal Data Protection Act, 2023, as it comes into force), you have the right to:</p>
            <ul className="text-slate-600 text-sm space-y-2 mb-6 list-disc pl-5">
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request erasure of your data (subject to legal retention requirements).</li>
              <li>Withdraw consent for data processing at any time.</li>
            </ul>
            <p className="text-slate-600 text-sm mb-6">To exercise any of these rights, contact us at <a href="mailto:ezygoataxiservices@gmail.com" className="text-brand-blue hover:underline">ezygoataxiservices@gmail.com</a>.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">8. Data Security</h2>
            <p className="text-slate-600 text-sm mb-6">We take reasonable technical and organisational measures to protect your personal information from unauthorised access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">9. Children&rsquo;s Privacy</h2>
            <p className="text-slate-600 text-sm mb-6">Our services are not directed to children under 18 years of age. We do not knowingly collect personal data from minors. If you believe a minor has provided us with personal data, please contact us immediately.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">10. Changes to This Policy</h2>
            <p className="text-slate-600 text-sm mb-6">We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this page will reflect the most recent revision. Continued use of our services after changes constitutes acceptance of the updated policy.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">11. Contact Us</h2>
            <p className="text-slate-600 text-sm mb-2">For any privacy-related questions or requests:</p>
            <address className="not-italic text-sm text-slate-600 space-y-1">
              <p><strong>EzyGoa Taxi Services</strong></p>
              <p>Bhatti Parra, Mapusa, Bardez, Goa 403510, India</p>
              <p>Email: <a href="mailto:ezygoataxiservices@gmail.com" className="text-brand-blue hover:underline">ezygoataxiservices@gmail.com</a></p>
              <p>Phone: <a href="tel:+917406008393" className="text-brand-blue hover:underline">+91-7406008393</a></p>
            </address>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
              <Link href="/terms-and-conditions/" className="text-brand-blue hover:underline">Terms &amp; Conditions</Link>
              <Link href="/cancellation-refund-policy/" className="text-brand-blue hover:underline">Cancellation &amp; Refund Policy</Link>
              <Link href="/contact/" className="text-brand-blue hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
