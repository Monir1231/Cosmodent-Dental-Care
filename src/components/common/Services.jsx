import { useState } from 'react';
import { services } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import ServiceCard from '../cards/ServiceCard.jsx';

const INITIAL_COUNT = 8; // desktop; mobile shows first 4 (CSS below)

export default function Services() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? services : services.slice(0, INITIAL_COUNT);

  return (
    <section id="services" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Services" title="Dental Care Services" sub="From routine check-ups to advanced treatment — tap a service card to select it in the booking form." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-testid="services-grid">
          {visible.map((s, i) => (
            <div key={s.name} className={`${i >= INITIAL_COUNT ? 'animate-fade-up ' : ''}${!expanded && i >= 4 ? 'hidden lg:block ' : ''}h-full`}>
              <ServiceCard service={s} />
            </div>
          ))}
        </div>
        {services.length > INITIAL_COUNT && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              data-testid="services-view-more"
              className="btn-primary !px-8 !py-3.5 !text-[15px]"
            >
              {expanded ? 'View Less' : (<><span className="lg:hidden">View More ({services.length - 4} more services)</span><span className="hidden lg:inline">View More ({services.length - INITIAL_COUNT} more services)</span></>)}
              <span aria-hidden="true" className={`inline-block transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}>▾</span>
            </button>
          </div>
        )}
        <p className="mt-6 text-center text-[12px] font-semibold text-slate-400">Not sure? Consult first — describe your problem on WhatsApp and we will guide the next step.</p>
      </div>
    </section>
  );
}
