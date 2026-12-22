import { Link, useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { clinic, services } from '../../constants/site.js';
import { setSelectedService } from '../../redux/slices/appointmentSlice.js';
import { Logo } from '../navbar/Navbar.jsx';
import { PhoneIcon, PinIcon, ClockIcon, SocialRow, ArrowRight, WhatsAppIcon } from '../../assets/icons/icons.jsx';

const quickLinks = [
  { label: 'Home', href: '/' }, { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' }, { label: 'Doctors', href: '/doctors' },
  { label: 'Blog', href: '/blog' }, { label: 'Contact', href: '/contact' },
  { label: 'Book Serial', href: '/appointment' },
];

export default function Footer() {
  const dispatch = useDispatch(); const navigate = useNavigate();
  const onSelect = (name) => { dispatch(setSelectedService(name)); navigate('/appointment'); };
  return (
    <footer className="bg-brand-deep pb-32 text-white lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 xl:grid-cols-[1.3fr_.8fr_1fr_1.1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 text-sm font-semibold text-white/70">{clinic.tagline}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
            Complete, gentle dental care in Dhanmondi — check-ups, implants, braces,
            cosmetic dentistry and more, led by Prof. Dr. Haider Ali Khan.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-extrabold">Quick Links</h3>
          <ul className="mt-4 grid gap-2.5 text-sm text-white/75">
            {quickLinks.map((l) => (
              <li key={l.label}><Link to={l.href} className="transition hover:text-sky-300">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-extrabold">Our Services</h3>
          <ul className="mt-4 grid gap-2.5 text-sm text-white/75">
            {services.map((s) => (
              <li key={s.name}>
                <button type="button" onClick={() => onSelect(s.name)} className="text-left transition hover:text-sky-300">
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-extrabold">Contact Us</h3>
          <ul className="mt-4 grid gap-3 text-sm text-white/80">
            <li><a href={clinic.phoneHref} className="flex items-center gap-2.5 hover:text-sky-300 transition"><PhoneIcon size={15} /> {clinic.phoneDisplay}</a></li>
            <li><a href={clinic.phone2Href} className="flex items-center gap-2.5 hover:text-sky-300 transition"><PhoneIcon size={15} /> {clinic.phone2Display}</a></li>
            <li><a href={clinic.landlineHref} className="flex items-center gap-2.5 hover:text-sky-300 transition"><PhoneIcon size={15} /> {clinic.landlineDisplay}</a></li>
            <li><a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-sky-300 transition"><span className="text-[#25D366]"><WhatsAppIcon size={15} /></span> WhatsApp: {clinic.whatsappDisplay}</a></li>
            <li>
              <a href={clinic.mapsHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-sky-300 transition">
                <span className="mt-0.5"><PinIcon size={15} /></span> {clinic.address}
              </a>
            </li>
            <li>
              <a href={clinic.directionsHref} target="_blank" rel="noopener noreferrer" data-testid="footer-directions"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[13px] font-extrabold text-[#06351F] transition hover:-translate-y-0.5 hover:bg-white">
                <PinIcon size={14} /> Get Directions
              </a>
            </li>
          </ul>
          <SocialRow className="mt-5" facebook={clinic.facebook} />
        </div>

        <div>
          <h3 className="font-extrabold">Opening Hours</h3>
          <ul className="mt-4 grid gap-3 text-sm text-white/80">
            {clinic.hours.map((h) => (
              <li key={h.days} className="flex items-start gap-2.5">
                <span className="mt-0.5"><ClockIcon size={15} /></span>
                <span>{h.days}:<br />{h.time}</span>
              </li>
            ))}
          </ul>
          <Link to="/appointment" className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-6 py-3 text-sm font-extrabold transition hover:border-white hover:bg-white hover:text-brand-deep">
            Book Appointment <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-[13px] text-white/60 sm:px-6">
          <p>© 2026 Cosmodent Dental Care, Dhanmondi. Demo concept — not the official website yet.</p>
          <p>Designed with <span className="text-red-400">♥</span> by Monir</p>
        </div>
      </div>
    </footer>
  );
}
