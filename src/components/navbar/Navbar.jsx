import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { setMobileMenuOpen } from '../../redux/slices/uiSlice.js';
import { clinic, navLinks } from '../../constants/site.js';
import { LogoMark, CalendarIcon, ArrowRight, MenuIcon, CloseIcon } from '../../assets/icons/icons.jsx';

export const Logo = ({ light = false }) => (
  <Link to="/" className="flex items-center gap-2.5 shrink-0">
    <LogoMark size={48} />
    <span className="leading-tight">
      <span className={`block whitespace-nowrap text-[17px] font-extrabold leading-tight tracking-tight sm:text-[21px] ${light ? 'text-white' : 'text-brand-deep'}`}>
        {clinic.name} <span className={light ? 'text-sky-300' : 'text-brand'}>{clinic.nameAccent}</span>
      </span>
      <span className={`block text-[12px] font-semibold tracking-wide ${light ? 'text-white/70' : 'text-slate-500'}`}>
        {clinic.suffix}
      </span>
    </span>
  </Link>
);

export default function Navbar() {
  const dispatch = useDispatch();
  const open = useSelector((s) => s.ui.mobileMenuOpen);
  const setOpen = (v) => dispatch(setMobileMenuOpen(v));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-card' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <NavLink key={l.label} to={l.href} end={l.href === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/appointment" className="btn-primary hidden sm:inline-flex">
            <CalendarIcon size={17} /> Book Appointment <ArrowRight size={15} />
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-brand-deep lg:hidden">
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden animate-fade-up" aria-label="Mobile">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navLinks.map((l) => (
              <NavLink key={l.label} to={l.href} end={l.href === '/'} onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-xl px-4 py-3 font-semibold transition hover:bg-brand-light hover:text-brand ${isActive ? 'bg-brand-light text-brand' : 'text-brand-deep'}`}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/appointment" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
              <CalendarIcon size={17} /> Book Appointment
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
