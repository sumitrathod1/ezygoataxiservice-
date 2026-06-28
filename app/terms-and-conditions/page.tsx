import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms and Conditions | EzyGoa Taxi Services',
  description:
    'Read the Terms and Conditions of EzyGoa Taxi Services. These terms govern the use of our taxi and tour services in Goa, India.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/terms-and-conditions/',
  },
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Terms &amp; Conditions</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Terms and Conditions</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none text-sm text-slate-600">

            <div className="bg-brand-light rounded-2xl p-6 mb-8">
              Please read these Terms and Conditions carefully before using the taxi and related services provided by <strong>EzyGoa Taxi Services</strong>, Bhatti Parra, Mapusa, Bardez, Goa 403510, India. By booking our services, you agree to be bound by these terms.
            </div>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">1. Definitions</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li><strong>&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;</strong> refers to EzyGoa Taxi Services.</li>
              <li><strong>&ldquo;Customer&rdquo;, &ldquo;you&rdquo;, &ldquo;your&rdquo;</strong> refers to the person booking or using our services.</li>
              <li><strong>&ldquo;Services&rdquo;</strong> refers to all taxi, transfer, sightseeing, and tour services provided by us.</li>
              <li><strong>&ldquo;Booking&rdquo;</strong> refers to a confirmed reservation for our services communicated via WhatsApp, phone, or our website.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">2. Booking & Confirmation</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>A booking is confirmed only upon receipt of written confirmation (WhatsApp or email) from EzyGoa Taxi Services.</li>
              <li>By booking our services, you confirm that the information provided (name, contact, pickup/drop details) is accurate.</li>
              <li>We reserve the right to refuse or cancel any booking at our sole discretion, in which case any advance payment will be refunded in full.</li>
              <li>The Company is not responsible for errors arising from incorrect information provided by the Customer.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">3. Fares & Payment</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Fares are quoted in Indian Rupees (INR) and are inclusive of driver charges and fuel unless stated otherwise.</li>
              <li>Toll charges, state border taxes, and parking fees are payable by the Customer and will be intimated in advance where possible.</li>
              <li>Payment may be made in cash (INR) or via UPI at the end of the journey unless a different arrangement is made in writing.</li>
              <li>The Company does not accept foreign currency. Currency conversion is the Customer&rsquo;s responsibility.</li>
              <li>For multi-day packages, a partial advance payment may be required to confirm the booking.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">4. Pickup & Waiting Time</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Drivers will wait for a maximum of 60 minutes beyond the confirmed pickup time for airport and railway transfers (flight/train delay accommodated at no extra charge).</li>
              <li>For non-airport/station pickups, the driver will wait up to 15 minutes. After that, a waiting charge of ₹100 per 15 minutes may apply.</li>
              <li>If you are unable to locate the driver, please call immediately. The Company is not liable for missed rides due to failure to contact the driver.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">5. Cancellation</h2>
            <p className="mb-3">Please refer to our <Link href="/cancellation-refund-policy/" className="text-brand-blue hover:underline">Cancellation &amp; Refund Policy</Link> for full details. In summary:</p>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Cancellations 12+ hours before pickup: No charge.</li>
              <li>Cancellations 4–12 hours before pickup: 25% of fare.</li>
              <li>Cancellations less than 4 hours or no-show: 50% of fare.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">6. Passenger Conduct</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Passengers must not smoke, consume alcohol, or use illegal substances inside the vehicle.</li>
              <li>Passengers must wear seatbelts at all times where fitted.</li>
              <li>Abusive, threatening, or violent behaviour towards the driver will result in immediate termination of the service without refund and may be reported to law enforcement.</li>
              <li>Damage to the vehicle caused by passengers will be charged to the Customer at cost.</li>
              <li>The driver has the right to refuse service if a passenger appears to be intoxicated or poses a safety risk.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">7. Luggage & Personal Belongings</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>The Company accepts no liability for loss, theft, or damage to luggage or personal belongings.</li>
              <li>Passengers are advised to keep valuables with them and not in the boot of the vehicle.</li>
              <li>Found items are held for 7 days; the Customer must arrange collection at their cost.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">8. Vehicle & Driver</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Vehicles shown on our website are representative. The actual vehicle may vary in model or colour but will be of equivalent specification and capacity.</li>
              <li>The Company reserves the right to substitute a vehicle with one of equivalent or superior specification without prior notice.</li>
              <li>All drivers hold valid Indian driving licences and are trained for safe passenger transport.</li>
              <li>The driver&rsquo;s decision on road safety matters is final.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">9. Liability</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>The Company shall not be liable for delays caused by traffic congestion, road closures, adverse weather, or other events beyond our reasonable control (force majeure).</li>
              <li>The Company&rsquo;s maximum liability to any Customer is limited to the amount paid for the relevant booking.</li>
              <li>The Company is not liable for indirect or consequential losses including missed flights, trains, or other connections.</li>
              <li>The Customer is responsible for ensuring all passengers have appropriate travel insurance.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">10. Governing Law & Jurisdiction</h2>
            <p className="mb-6">These Terms and Conditions are governed by the laws of India. Any dispute arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Panaji, Goa, India.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">11. Amendments</h2>
            <p className="mb-6">The Company reserves the right to amend these Terms and Conditions at any time. The current version will always be available on our website. Continued use of our services after any changes constitutes acceptance of the updated terms.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">12. Contact</h2>
            <address className="not-italic space-y-1">
              <p><strong>EzyGoa Taxi Services</strong></p>
              <p>Bhatti Parra, Mapusa, Bardez, Goa 403510, India</p>
              <p>Email: <a href="mailto:ezygoataxiservices@gmail.com" className="text-brand-blue hover:underline">ezygoataxiservices@gmail.com</a></p>
              <p>Phone: <a href="tel:+917406008393" className="text-brand-blue hover:underline">+91-7406008393</a></p>
            </address>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
              <Link href="/privacy-policy/" className="text-brand-blue hover:underline">Privacy Policy</Link>
              <Link href="/cancellation-refund-policy/" className="text-brand-blue hover:underline">Cancellation &amp; Refund Policy</Link>
              <Link href="/contact/" className="text-brand-blue hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
