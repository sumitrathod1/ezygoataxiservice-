'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

function push(data: Record<string, unknown>) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}

/**
 * Pushes Google Ads conversion events to the GTM dataLayer.
 * Listeners are delegated on window (capture phase), so they cover links added later
 * and run before React's onSubmit — i.e. before the booking form opens WhatsApp.
 * Nothing calls preventDefault, so navigation is never blocked.
 */
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const page_path = window.location.pathname;

      if (href.startsWith('tel:')) {
        push({ event: 'call_click', link_url: link.href, page_path });
      } else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(link.href)) {
        push({ event: 'whatsapp_click', link_url: link.href, page_path });
      }
    };

    // Form submits are tracked via the submit event so Enter-key submits count too.
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement) || !form.matches('[data-track="booking-form"]')) return;
      const vehicle = form.elements.namedItem('vehicle') as HTMLSelectElement | null;
      push({
        event: 'booking_form_submit',
        vehicle_type: vehicle?.value || '',
        page_path: window.location.pathname,
      });
    };

    window.addEventListener('click', onClick, true);
    window.addEventListener('submit', onSubmit, true);
    return () => {
      window.removeEventListener('click', onClick, true);
      window.removeEventListener('submit', onSubmit, true);
    };
  }, []);

  return null;
}
