import { Link } from 'react-router';
import { allDoctors, whyChooseUs } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import DoctorCard from '../cards/DoctorCard.jsx';
import { ClockIcon, PinIcon, WhatsAppIcon, ShieldCheckIcon, ArrowRight } from '../../assets/icons/icons.jsx';

const whyIcons = {
  clock: <ClockIcon size={26} />,
  pin: <PinIcon size={26} />,
  whatsapp: <WhatsAppIcon size={24} />,
  shield: <ShieldCheckIcon size={26} />,
};

export default function Doctor() {
  return (
    <section id="doctors" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Doctors" title="Meet All Our Doctors"
          sub="Tap any doctor card to see their full details." />

        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 xl:grid-cols-5">
          {allDoctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <h3 className="text-center text-2xl font-extrabold tracking-tight">Why Patients Choose Us</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {whyChooseUs.map((w) => (
              <article key={w.title}
                className="group rounded-3xl border border-brand-light bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-light text-brand transition group-hover:bg-brand group-hover:text-white">
                  {whyIcons[w.icon]}
                </span>
                <h4 className="mt-4 font-extrabold">{w.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{w.desc}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/appointment" className="inline-flex items-center gap-1.5 font-extrabold text-brand hover:gap-2.5 transition-all">
              Book your visit today <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
