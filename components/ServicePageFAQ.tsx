'use client';

import { useState } from 'react';

export interface FAQItem {
  q: string;
  a: string;
}

export default function ServicePageFAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3" role="list">
      {items.map((item, i) => (
        <div key={i} className="border border-slate-200 rounded-xl overflow-hidden" role="listitem">
          <button
            type="button"
            className="w-full flex items-center justify-between gap-4 p-4 md:p-5 text-left hover:bg-brand-light transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-semibold text-brand-navy text-sm md:text-base">{item.q}</span>
            <svg
              className={`w-5 h-5 text-brand-blue flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {open === i && (
            <div className="px-4 md:px-5 pb-4 md:pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
