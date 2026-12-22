import { useState } from 'react';
import { faqs, clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import { ChevronDown, WhatsAppIcon } from '../../assets/icons/icons.jsx';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-gradient-to-b from-brand-light/70 via-brand-soft to-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions"
          sub="Answers about booking, opening hours and finding the clinic." />
        <div className="mx-auto mt-10 grid max-w-3xl gap-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card">
                <button type="button" data-testid={`faq-button-${i}`} onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-extrabold text-brand-deep transition hover:text-brand">
                  {f.q}
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-light text-brand transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown size={18} />
                  </span>
                </button>
                {isOpen && (
                  <p id={`faq-panel-${i}`} role="region" className="animate-fade-up px-6 pb-6 leading-relaxed text-slate-600">{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center font-semibold text-slate-600">
          Still have a question?{' '}
          <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-extrabold text-[#178a44] hover:underline">
            <WhatsAppIcon size={16} /> Ask us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
