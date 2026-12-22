import { clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import { PinIcon, PhoneIcon, ClockIcon, WhatsAppIcon, ArrowRight } from '../../assets/icons/icons.jsx';

// Google Maps section: embedded map pinned to the clinic's exact
// address (from src/data/site.js) + Get Directions + contact card.
export default function MapSection() {
  return (
    <section id="contact" className="bg-brand-soft py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Find Us"
          title="Clinic Location"
          sub="Zigatola Bus Stand, Dhanmondi — tap Get Directions and Google Maps will guide you here."
        />
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[380px_1fr]">
          <div className="flex flex-col rounded-3xl bg-white p-6 shadow-card sm:p-7">
            <h3 className="flex items-center gap-2 text-lg font-extrabold">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-light text-brand">
                <PinIcon size={20} />
              </span>
              Clinic Location
            </h3>
            <address className="mt-4 text-[15px] font-semibold not-italic leading-relaxed text-slate-700">
              Cosmodent Dental Care<br />
              {clinic.address}
            </address>

            <ul className="mt-5 grid gap-3.5 text-sm font-semibold text-slate-700">
              <li className="flex items-center gap-2.5">
                <span className="text-brand"><ClockIcon size={17} /></span>
                Saturday – Thursday · 10:00 AM – 9:00 PM (Friday closed)
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-brand"><PhoneIcon size={16} /></span>
                <a href={clinic.phoneHref} className="hover:text-brand transition">{clinic.phoneDisplay}</a>
                <a
                  href={clinic.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-110"
                >
                  <WhatsAppIcon size={15} />
                </a>
              </li>
            </ul>

            <div className="mt-auto grid gap-2.5 pt-7">
              <a
                href={clinic.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="get-directions"
                className="btn-primary w-full !py-3.5 !text-[15px]"
              >
                <PinIcon size={17} /> Get Directions <ArrowRight size={15} />
              </a>
              <a
                href={clinic.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full !py-3.5 !text-[15px]"
              >
                <WhatsAppIcon size={18} /> Book Appointment via WhatsApp
              </a>
            </div>
          </div>

          <div className="relative h-[340px] overflow-hidden rounded-3xl bg-brand-light shadow-card ring-1 ring-brand-light lg:h-[460px]">
            <iframe
              title="Cosmodent Dental Care location on Google Maps — Zigatola Bus Stand, Dhanmondi, Dhaka-1209"
              src={clinic.mapsEmbedHref}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              data-testid="google-map"
            />
            <a
              href={clinic.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-extrabold text-brand shadow-card ring-1 ring-brand-light transition hover:bg-brand hover:text-white"
            >
              <PinIcon size={14} /> Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
