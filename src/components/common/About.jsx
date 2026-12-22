import { Link } from 'react-router';
import { aboutImage, aboutPoints, clinic } from '../../constants/site.js';
import { CheckIcon, ArrowRight, CalendarIcon, PhoneIcon, PinIcon, ClockIcon, WhatsAppIcon, BigTooth } from '../../assets/icons/icons.jsx';

export default function About() {
  return (
    <section id="about" className="pb-16 pt-12 lg:pb-20 lg:pt-16">
      <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr_1fr]">
        <img src={aboutImage} alt="Inside Cosmodent Dental Care clinic in Dhanmondi, Dhaka" loading="lazy" decoding="async"
          className="h-full min-h-[420px] w-full lg:min-h-[520px] rounded-3xl object-cover shadow-card" />

        <div className="flex flex-col justify-center py-2">
          <p className="text-sm font-extrabold uppercase tracking-widest text-brand">About Cosmodent Dental Care</p>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight">
            A Dhanmondi Dental Clinic<br />You Can Trust
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            {clinic.description} We believe <strong>preventing problems, preserving smiles</strong> —
            most people wait until tooth pain forces a visit, but a regular check-up catches small
            problems early, before they become big and costly.
          </p>
          <p className="mt-3 font-bn font-semibold text-brand-deep/80">
            হাসুন আত্মবিশ্বাসের সাথে — ব্যথা হওয়ার আগেই চেক-আপ করুন।
          </p>
          <ul className="mt-5 grid gap-2.5">
            {aboutPoints.map((p) => (
              <li key={p} className="flex items-center gap-2.5 font-semibold">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white"><CheckIcon size={11} /></span>
                {p}
              </li>
            ))}
          </ul>
          <Link to="/doctors" className="btn-primary mt-6 self-start">Meet Our Doctors<ArrowRight size={15} /></Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-light to-sky-100 p-6 shadow-card">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-card">
            <CalendarIcon size={24} />
          </span>
          <h3 className="mt-4 text-[22px] font-extrabold leading-tight">Book Your Serial Online</h3>
          <p className="mt-1 text-sm text-slate-600">Fill in the form — it opens WhatsApp with your appointment details ready to send.</p>
          <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full !bg-[#1FAA55] hover:!bg-[#178a44] !py-3.5 !text-[15px]">
            <WhatsAppIcon size={18} /> Book on WhatsApp <ArrowRight size={16} />
          </a>
          <div className="relative z-10 mt-6 grid gap-3 text-[15px] font-bold">
            <span className="flex items-center gap-2.5">
              <a href={clinic.phoneHref} className="flex items-center gap-2.5 hover:text-brand transition">
                <span className="text-brand"><PhoneIcon size={18} /></span> {clinic.phoneDisplay}
              </a>
              <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
                className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white transition hover:scale-110">
                <WhatsAppIcon size={15} />
              </a>
            </span>
            <p className="flex items-center gap-2.5">
              <span className="text-brand"><ClockIcon size={18} /></span> Sat – Thu: 10:00 AM – 9:00 PM · Fri Closed
            </p>
            <a href={clinic.mapsHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-brand transition">
              <span className="mt-0.5 text-brand"><PinIcon size={18} /></span> {clinic.address}
            </a>
          </div>
          <BigTooth className="animate-floaty pointer-events-none absolute -bottom-4 right-2 w-24 opacity-90" />
        </div>
      </div>
    </section>
  );
}
