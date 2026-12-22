import { Link, useParams } from "react-router";
import PageHero from "../../components/common/PageHero.jsx";
import DoctorCard from "../../components/cards/DoctorCard.jsx";
import { doctorService } from "../../services/doctorService.js";
import { clinic, whatsappLink } from "../../constants/site.js";
import {
  SocialIcon,
  ArrowRight,
  WhatsAppIcon,
  PhoneIcon,
  ClockIcon,
  PinIcon,
  CheckIcon,
} from "../../assets/icons/icons.jsx";

export default function DoctorDetails() {
  const { id } = useParams();
  const doctor = doctorService.getDoctorById(id);
  if (!doctor) {
    return (
      <>
        <PageHero eyebrow="Doctors" title="Doctor Not Found" sub="We could not find that doctor profile." />
        <div className="pb-16 text-center">
          <Link to="/doctors" className="btn-primary">Back to Doctors</Link>
        </div>
      </>
    );
  }
  const others = doctorService.getDoctors().filter((d) => d.id !== doctor.id);
  const waHref = whatsappLink(
    `Assalamu alaikum, ami Cosmodent Dental Care e ${doctor.name} er kache ekta serial nite chai.`
  );
  return (
    <>
      <PageHero eyebrow="Doctor Profile" title={doctor.name} sub={`${doctor.role} · Dhanmondi, Dhaka`} />
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link to="/doctors" data-testid="back-to-doctors" className="mb-6 inline-flex items-center gap-1.5 font-extrabold text-brand hover:gap-2.5 transition-all">
            ← Back to All Doctors
          </Link>
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <article className="overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card self-start">
              {doctor.image ? (
                <img src={doctor.image} alt={doctor.name} className="w-full h-fit" />
              ) : (
                <div aria-label={doctor.name} className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-brand to-brand-deep">
                  <span className="grid h-28 w-28 place-items-center rounded-full bg-white/15 text-4xl font-extrabold text-white ring-4 ring-white/30">{doctor.initials}</span>
                </div>
              )}
              <div className="p-6 text-center">
                <h2 className="text-xl font-extrabold">{doctor.name}</h2>
                <p className="mt-1 text-sm font-bold text-brand">{doctor.role}</p>
                <div className="mt-5 grid gap-2.5">
                  <a href={waHref} target="_blank" rel="noopener noreferrer" data-testid="doctor-details-whatsapp" className="btn-whatsapp w-full">
                    <WhatsAppIcon size={17} /> Book on WhatsApp
                  </a>
                  <a href={clinic.phoneHref} className="btn-outline w-full">
                    <PhoneIcon size={16} /> Call {clinic.phoneDisplay}
                  </a>
                  <Link to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`} className="btn-primary w-full">
                    Book Serial Online <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>

            <div className="rounded-3xl border border-brand-light bg-white p-7 shadow-card">
              <h2 className="text-2xl font-extrabold">About {doctor.name}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{doctor.about}</p>
              {doctor.quote && (
                <blockquote className="mt-5 rounded-2xl bg-brand-light px-5 py-4">
                  <p className="font-semibold italic text-brand-deep">“{doctor.quote}”</p>
                  <cite className="mt-1.5 block text-[12px] font-bold not-italic text-brand">— {doctor.name}</cite>
                </blockquote>
              )}

              <h3 className="mt-7 text-lg font-extrabold">Qualifications &amp; Expertise</h3>
              {doctor.qualifications?.length ? (
                <ul className="mt-3 grid gap-2.5">
                  {doctor.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2.5 text-sm font-semibold text-slate-600">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-light text-brand"><CheckIcon size={12} /></span>
                      {q}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-slate-600">
                  Qualifications to be confirmed with the clinic. Please call or WhatsApp {clinic.phoneDisplay} for details about {doctor.name}.
                </p>
              )}

              <h3 className="mt-7 text-lg font-extrabold">Clinic &amp; Visiting Hours</h3>
              <ul className="mt-3 grid gap-2.5 text-sm font-semibold text-slate-600">
                <li className="flex items-start gap-2.5"><PinIcon size={16} /> Cosmodent Dental Care, {clinic.address}</li>
                <li className="flex items-start gap-2.5"><ClockIcon size={16} /> Saturday – Thursday: 10:00 AM – 9:00 PM · Friday: Closed</li>
                <li className="flex items-start gap-2.5"><PhoneIcon size={16} /> {clinic.phoneDisplay} · {clinic.phone2Display} · {clinic.landlineDisplay}</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={clinic.directionsHref} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <PinIcon size={15} /> Get Directions
                </a>
                <a href={doctor.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <SocialIcon name="facebook" size={16} /> Facebook
                </a>
              </div>
            </div>
          </div>

          <h3 className="mt-14 text-center text-2xl font-extrabold tracking-tight">Other Doctors</h3>
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {others.map((d) => (
              <DoctorCard key={d.id} doctor={d} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
