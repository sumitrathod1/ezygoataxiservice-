'use client';

import { useState, FormEvent } from 'react';

const vehicles = [
  'Hatchback',
  'Sedan (Maruti Dzire)',
  'SUV (Innova Crysta)',
  'MPV (Ertiga)',
  'Mini Bus',
  'Bus',
];

const locations = [
  'Mopa Airport',
  'Dabolim Airport',
  'Madgao Railway Station',
  'Vasco Railway Station',
  'Karmali Railway Station',
  'Thivim Railway Station',
  'Panjim',
  'Calangute',
  'Candolim',
  'Baga',
  'Anjuna',
  'Vagator',
  'Saligao',
  'Arpora',
  'Nagoa',
  'Assagaon',
  'Mapusa',
  'Parra',
  'Nerul',
  'Miramar',
  'Dona Paula',
];

const passengers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '10+'];

interface FormData {
  name: string;
  phone: string;
  email: string;
  pickupDate: string;
  vehicle: string;
  passengers: string;
  pickupSpot: string;
  dropSpot: string;
  message: string;
}

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  pickupDate: '',
  vehicle: '',
  passengers: '',
  pickupSpot: '',
  dropSpot: '',
  message: '',
};

function buildWhatsAppMessage(data: FormData): string {
  const lines = [
    `Hello EzyGoa Taxi Services, I would like to book a taxi.`,
    ``,
    `*Name:* ${data.name}`,
    `*Phone:* ${data.phone}`,
    `*Email:* ${data.email || 'N/A'}`,
    `*Pickup Date:* ${data.pickupDate}`,
    `*Vehicle:* ${data.vehicle}`,
    `*Passengers:* ${data.passengers}`,
    `*Pickup:* ${data.pickupSpot}`,
    `*Drop:* ${data.dropSpot}`,
    ...(data.message ? [`*Message:* ${data.message}`] : []),
  ];
  return encodeURIComponent(lines.join('\n'));
}

export default function BookingForm({ compact = false }: { compact?: boolean }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = buildWhatsAppMessage(formData);
    window.open(`https://wa.me/917406008393?text=${msg}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const today = new Date().toISOString().split('T')[0];

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-green-800 mb-2">Opening WhatsApp…</h3>
        <p className="text-green-700 text-sm">
          Your booking details have been pre-filled. Complete the booking by sending the message.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Taxi booking form">
      <div className={`grid gap-4 ${compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
        {/* Name */}
        <div>
          <label htmlFor="name" className="label">
            Full Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="input-field"
            autoComplete="name"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="label">
            Phone <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+91 98765 43210"
            className="input-field"
            autoComplete="tel"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@email.com"
            className="input-field"
            autoComplete="email"
          />
        </div>

        {/* Pickup Date */}
        <div>
          <label htmlFor="pickupDate" className="label">
            Pickup Date <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="date"
            id="pickupDate"
            name="pickupDate"
            value={formData.pickupDate}
            onChange={handleChange}
            required
            min={today}
            className="input-field"
          />
        </div>

        {/* Vehicle */}
        <div>
          <label htmlFor="vehicle" className="label">
            Vehicle Type <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="vehicle"
            name="vehicle"
            value={formData.vehicle}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Select vehicle</option>
            {vehicles.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* Passengers */}
        <div>
          <label htmlFor="passengers" className="label">
            No. of Passengers <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="passengers"
            name="passengers"
            value={formData.passengers}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Select count</option>
            {passengers.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        {/* Pickup Spot */}
        <div>
          <label htmlFor="pickupSpot" className="label">
            Pickup Location <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="pickupSpot"
            name="pickupSpot"
            value={formData.pickupSpot}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Select pickup</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Drop Spot */}
        <div>
          <label htmlFor="dropSpot" className="label">
            Drop Location <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="dropSpot"
            name="dropSpot"
            value={formData.dropSpot}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Select drop</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className={compact ? 'sm:col-span-2' : 'sm:col-span-2 lg:col-span-1'}>
          <label htmlFor="message" className="label">Additional Notes</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            placeholder="Flight number, special requests, etc."
            className="input-field resize-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <button
          type="submit"
          className="btn-whatsapp w-full sm:w-auto text-base py-3.5 px-8 rounded-xl"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Book via WhatsApp
        </button>
        <p className="mt-2 text-xs text-slate-500">
          Opens WhatsApp with your details pre-filled. No app needed on desktop.
        </p>
      </div>
    </form>
  );
}
