import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { ArrowRight, CalendarIcon } from '../../assets/icons/icons.jsx';
import { setSelectedDoctor } from '../../redux/slices/appointmentSlice.js';

// Doctor card: View Details -> /doctors/:id, Book Now -> booking form
// with this doctor auto-selected as Preferred Doctor.
export default function DoctorCard({ doctor: d }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bookNow = () => {
    dispatch(setSelectedDoctor(d.name));
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate('/appointment');
  };
  return (
    <article
      data-testid={`doctor-card-${d.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <Link to={`/doctors/${d.id}`} aria-label={`View details of ${d.name}`} className="block focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40">
        {d.image ? (
          <img src={d.image} alt={d.name} loading="lazy" decoding="async" className="aspect-[4/4.3] w-full object-cover object-top" />
        ) : (
          <div aria-label={d.name} className="grid aspect-[4/4.3] w-full place-items-center bg-gradient-to-br from-brand to-brand-deep">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-white/15 text-2xl font-extrabold text-white ring-4 ring-white/30">{d.initials}</span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-3 text-center sm:p-4">
        <h4 className="font-extrabold leading-snug">{d.name}</h4>
        <p className="mt-1 text-[13px] font-bold text-brand">{d.role}</p>
        {d.short && <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{d.short}</p>}
        <div className="mt-auto flex flex-col items-stretch justify-center gap-1.5 pt-4 min-[480px]:flex-row min-[480px]:flex-nowrap min-[480px]:items-center">
          <Link
            to={`/doctors/${d.id}`}
            data-testid={`doctor-details-${d.id}`}
            className="inline-flex items-center gap-1.5 justify-center whitespace-nowrap rounded-full border-2 border-brand min-h-11 px-1.5 py-2.5 text-[11px] sm:px-2.5 sm:text-[12px] font-extrabold text-brand transition hover:bg-brand hover:text-white"
          >
            View Details <ArrowRight size={14} />
          </Link>
          <button
            type="button"
            onClick={bookNow}
            data-testid={`doctor-book-${d.id}`}
            aria-label={`Book appointment with ${d.name}`}
            className="inline-flex items-center gap-1.5 justify-center whitespace-nowrap rounded-full bg-[#25D366] min-h-11 px-1.5 py-2.5 text-[11px] sm:px-2.5 sm:text-[12px] font-extrabold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#128C4B]"
          >
            <CalendarIcon size={14} /> Book Now
          </button>
        </div>
      </div>
    </article>
  );
}
