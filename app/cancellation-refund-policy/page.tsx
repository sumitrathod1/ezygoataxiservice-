import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cancellation & Refund Policy | EzyGoa Taxi Services',
  description:
    'Read the Cancellation and Refund Policy of EzyGoa Taxi Services. Understand our cancellation charges, refund process, and how to cancel or modify a booking.',
  alternates: {
    canonical: 'https://www.ezygoataxiservices.com/cancellation-refund-policy/',
  },
  robots: { index: false, follow: false },
};

export default function CancellationRefundPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-hero-gradient pt-32 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/70 text-sm mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white" aria-current="page">Cancellation &amp; Refund Policy</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Cancellation &amp; Refund Policy</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm text-slate-600 space-y-0">

            <div className="bg-brand-light rounded-2xl p-6 mb-8">
              This Cancellation and Refund Policy applies to all bookings made with <strong>EzyGoa Taxi Services</strong>, Bhatti Parra, Mapusa, Bardez, Goa 403510, India. By making a booking, you agree to this policy.
            </div>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-4">Cancellation Schedule</h2>

            {/* Cancellation table */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-brand-navy text-white">
                    <th className="text-left p-3 rounded-tl-lg">Time Before Pickup</th>
                    <th className="text-left p-3">Cancellation Fee</th>
                    <th className="text-left p-3 rounded-tr-lg">Refund (if advance paid)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-green-50 border-b border-slate-200">
                    <td className="p-3 font-medium text-green-800">12 hours or more</td>
                    <td className="p-3 text-green-700">No charge</td>
                    <td className="p-3 text-green-700">100% refund</td>
                  </tr>
                  <tr className="bg-amber-50 border-b border-slate-200">
                    <td className="p-3 font-medium text-amber-800">4 – 12 hours</td>
                    <td className="p-3 text-amber-700">25% of fare</td>
                    <td className="p-3 text-amber-700">75% refund</td>
                  </tr>
                  <tr className="bg-red-50 border-b border-slate-200">
                    <td className="p-3 font-medium text-red-800">Less than 4 hours</td>
                    <td className="p-3 text-red-700">50% of fare</td>
                    <td className="p-3 text-red-700">50% refund</td>
                  </tr>
                  <tr className="bg-red-100">
                    <td className="p-3 font-medium text-red-900 rounded-bl-lg">No-show / No call</td>
                    <td className="p-3 text-red-900">50% of fare</td>
                    <td className="p-3 text-red-900 rounded-br-lg">50% refund</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">1. How to Cancel a Booking</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Call us at <a href="tel:+917406008393" className="text-brand-blue hover:underline">+91-7406008393</a> or send a WhatsApp message to the same number.</li>
              <li>Provide your name, booking date, and pickup details for identification.</li>
              <li>You will receive a cancellation confirmation message from us. If you do not receive confirmation within 30 minutes, please follow up.</li>
              <li>Cancellation requests not confirmed by our team will not be treated as valid.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">2. Refund Process</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>Refunds are processed within <strong>5–7 business days</strong> of a confirmed cancellation.</li>
              <li>Refunds are issued via the same payment method used for the advance payment (UPI, bank transfer).</li>
              <li>Cash bookings where no advance was collected have no refund applicable — cancellation fees are waived for rides that have not yet commenced.</li>
              <li>Refund requests beyond 30 days of the original booking date will not be entertained.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">3. Modifications to Bookings</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>You may request a modification to your pickup time, location, or vehicle type by contacting us as early as possible.</li>
              <li>Modifications are accommodated subject to vehicle availability and may result in a fare adjustment.</li>
              <li>A modification resulting in a lower fare is not automatically refunded — the difference may be applied as credit toward a future booking, at our discretion.</li>
              <li>Route changes during a journey are permitted but may attract additional fare, which must be agreed with the driver before the change is made.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">4. Cancellations by EzyGoa Taxi Services</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>In exceptional circumstances (vehicle breakdown, severe weather, force majeure events), we may need to cancel a confirmed booking.</li>
              <li>In such cases, we will notify you as early as possible and offer a full refund of any advance payment or an alternative vehicle/service.</li>
              <li>The Company&rsquo;s liability in such circumstances is limited to the refund of the advance paid.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">5. Multi-Day & Package Bookings</h2>
            <ul className="space-y-2 mb-6 list-disc pl-5">
              <li>For multi-day packages, cancellation fees are calculated on the total package value, not the per-day fare.</li>
              <li>If a Customer cancels after commencement of a multi-day package, fees for days already serviced are non-refundable, and the remaining days are subject to the standard cancellation schedule above.</li>
              <li>No-shows on any day of a confirmed multi-day package attract the no-show fee for that day.</li>
            </ul>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">6. Disputes</h2>
            <p className="mb-6">Any dispute regarding cancellations or refunds should be raised within 7 days of the cancellation date by emailing <a href="mailto:ezygoataxiservices@gmail.com" className="text-brand-blue hover:underline">ezygoataxiservices@gmail.com</a>. Disputes are governed by the laws of India, with jurisdiction in the courts of Panaji, Goa.</p>

            <h2 className="text-xl font-bold text-brand-navy mt-8 mb-3">7. Contact</h2>
            <address className="not-italic space-y-1">
              <p><strong>EzyGoa Taxi Services</strong></p>
              <p>Bhatti Parra, Mapusa, Bardez, Goa 403510, India</p>
              <p>Email: <a href="mailto:ezygoataxiservices@gmail.com" className="text-brand-blue hover:underline">ezygoataxiservices@gmail.com</a></p>
              <p>Phone: <a href="tel:+917406008393" className="text-brand-blue hover:underline">+91-7406008393</a></p>
            </address>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
              <Link href="/privacy-policy/" className="text-brand-blue hover:underline">Privacy Policy</Link>
              <Link href="/terms-and-conditions/" className="text-brand-blue hover:underline">Terms &amp; Conditions</Link>
              <Link href="/contact/" className="text-brand-blue hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
