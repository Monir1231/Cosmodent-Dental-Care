import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router";
import { setSelectedService } from "../../redux/slices/appointmentSlice.js";
import { serviceWhatsappLink } from "../../utils/whatsapp.js";
import {
  serviceIcons,
  ArrowRight,
  WhatsAppIcon,
} from "../../assets/icons/icons.jsx";
// Colored logo badge per service — consistent 56px circle, white icon.
const badgeColors = {
  checkup: 'from-sky-500 to-blue-600',
  cleaning: 'from-teal-400 to-emerald-600',
  rootCanal: 'from-indigo-500 to-violet-600',
  filling: 'from-cyan-500 to-sky-600',
  crown: 'from-amber-400 to-orange-500',
  bridge: 'from-blue-500 to-indigo-600',
  braces: 'from-fuchsia-500 to-purple-600',
  implant: 'from-slate-600 to-slate-800',
  smileDesign: 'from-pink-500 to-rose-500',
  whitening: 'from-yellow-400 to-amber-500',
  veneers: 'from-violet-500 to-fuchsia-600',
  pediatric: 'from-orange-400 to-pink-500',
  pain: 'from-red-500 to-rose-600',
  preventive: 'from-emerald-500 to-teal-600',
};

function ServiceLogo({ service, className = '' }) {
  return (
    <span
      data-testid="service-logo"
      aria-hidden="true"
      className={`grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br ${badgeColors[service.icon] || 'from-sky-500 to-blue-600'} text-white shadow-lift ring-4 ring-white transition duration-300 group-hover:scale-110 ${className}`}
    >
      {serviceIcons[service.icon] || serviceIcons.general}
    </span>
  );
}

export default function ServiceCard({ service }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const select = () => {
    dispatch(setSelectedService(service.name));
    const el = document.getElementById("booking");
    if (location.pathname === "/" && el)
      el.scrollIntoView({ behavior: "smooth" });
    else navigate("/appointment");
  };
  return (
    <article onClick={select} data-testid={`service-card-${service.name}`} className="group flex h-full cursor-pointer flex-col rounded-3xl border border-brand-light bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <ServiceLogo service={service} />
      <h3 className="mt-4 font-extrabold leading-snug">{service.name}</h3>
      <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate-500">
        {service.desc}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="button"
          onClick={select}
          className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-brand hover:gap-2.5 transition-all"
        >
          Learn More <ArrowRight size={14} />
        </button>
        <a
          onClick={(e) => e.stopPropagation()}
          href={serviceWhatsappLink(service.name)}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="service-whatsapp"
          aria-label={`Book ${service.name} via WhatsApp`}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-3 py-1.5 text-[13px] font-extrabold text-[#128C4B] transition hover:bg-[#25D366] hover:text-white hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={14} /> WhatsApp
        </a>
      </div>
    </article>
  );
}
