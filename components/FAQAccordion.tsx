'use client';

import { useState } from 'react';
import { faqs } from '@/lib/faqData';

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
