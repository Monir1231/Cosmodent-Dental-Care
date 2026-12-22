import { clinic } from "../../constants/site.js";
import heroDentist from "../../assets/images/hero-dentist-team-patient.webp";
import {
  ArrowRight,
  CalendarIcon,
  ClockIcon,
  ToothIcon,
  WhatsAppIcon,
} from "../../assets/icons/icons.jsx";

const HeartIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 21s-7.5-4.6-9.8-9C.6 8.9 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.3 5c3.4 0 5.1 3.9 3.5 7-2.3 4.4-9.8 9-9.8 9Z" transform="scale(0.92) translate(1 0)" />
    <path d="M12 20.5C7 16.9 3.6 13.6 3.6 9.9 3.6 7.2 5.6 5 8.1 5c1.6 0 3 .8 3.9 2 .9-1.2 2.3-2 3.9-2 2.5 0 4.5 2.2 4.5 4.9 0 3.7-3.4 7-8.4 10.6Z" />
  </svg>
);

// Cute tooth mascot for the bottom-right corner, like the reference.
const ToothMascot = () => (
  <svg
    viewBox="0 0 120 110"
    className="h-20 w-20 shrink-0 drop-shadow-[0_10px_16px_rgba(8,38,83,0.35)] sm:h-24 sm:w-24"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mascotBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="75%" stopColor="#EAF5FF" />
        <stop offset="100%" stopColor="#C9E4FB" />
      </linearGradient>
    </defs>
    <path
      d="M38 12c-11 1-18 10-16.5 23 1 9 4.5 16 6.5 25 1.8 9.5 3.2 22 5.8 32.5C35.6 98.5 43 99.5 46 94c2.8-5.5 5.2-16.5 14-16.5s11.2 11 14 16.5c3 5.5 10.4 4.5 12.2-1.5 2.6-10.5 4-23 5.8-32.5 2-9 5.5-16 6.5-25C100 22 93 13 82 12c-8.5-.8-14 7-22 7S46.5 11.2 38 12Z"
      fill="url(#mascotBody)"
      stroke="#BFE0FA"
      strokeWidth="2.5"
    />
    <ellipse cx="44" cy="30" rx="8" ry="4.5" fill="#fff" opacity="0.95" transform="rotate(-18 44 30)" />
    <circle cx="47" cy="47" r="4.6" fill="#082653" />
    <circle cx="73" cy="47" r="4.6" fill="#082653" />
    <circle cx="48.6" cy="45.4" r="1.5" fill="#fff" />
    <circle cx="74.6" cy="45.4" r="1.5" fill="#fff" />
    <path d="M52 58c2.5 4 5 5.8 8 5.8s5.5-1.8 8-5.8c-2.6 1-5.3 1.5-8 1.5s-5.4-.5-8-1.5Z" fill="#082653" />
    <ellipse cx="38" cy="57" rx="5" ry="3" fill="#FFB3C7" opacity="0.8" />
    <ellipse cx="82" cy="57" rx="5" ry="3" fill="#FFB3C7" opacity="0.8" />
    <path d="M104 8l2 5.5L111.5 15 106 17l-2 5.5L102 17l-5.5-2L102 13.5 104 8Z" fill="#FFC93C" />
  </svg>
);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#DFF1FE] via-brand-light to-[#F4FAFF]"
    >
      {/* Monir supplied transparent cutout — BIG on the right, faces fully
          visible, blended into the hero gradient (no card/box) */}
      <div className="pointer-events-none absolute -right-24 top-16 hidden h-[520px] w-[620px] rounded-full bg-[#BFE3FC]/50 blur-3xl lg:block" aria-hidden="true" />
      <img
        src={heroDentist}
        alt="Dentist and assistant with a smiling patient"
        fetchPriority="high"
        decoding="async"
        data-testid="hero-image-desktop"
        className="pointer-events-none absolute right-0 bottom-20 z-[5] hidden w-1/2 max-w-[820px] select-none drop-shadow-[0_24px_32px_rgba(8,38,83,0.18)] lg:block"
      />
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-white/60 blur-3xl" />


      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 pt-6 sm:px-8 sm:pt-10 lg:min-h-[720px] lg:px-14 lg:pb-28 lg:pt-14 xl:min-h-[740px]">
        {/* supplied cutout — mobile/tablet: image FIRST, big full-width above
            content, whole image visible, no crop, faces large */}
        <img
          src={heroDentist}
          alt="Dentist and assistant with a smiling patient"
          fetchPriority="high"
          decoding="async"
          data-testid="hero-image-mobile"
          className="-mx-4 mb-6 h-auto w-[calc(100%+2rem)] max-w-none select-none drop-shadow-[0_18px_24px_rgba(8,38,83,0.16)] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:hidden"
        />
        <div className="relative z-10 w-full animate-fade-up lg:w-1/2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#CDE9FD] px-4 py-1.5 text-[13px] font-bold text-brand">
            <HeartIcon size={15} />
            Your Smile, Our Priority
          </span>

          <h1 className="mt-5 text-[40px] min-[380px]:text-[44px] font-extrabold leading-[1.02] tracking-tight text-brand-deep sm:text-6xl xl:text-[68px]">
            Dental Care in
            <span className="block text-brand">Dhanmondi</span>
          </h1>

          <p className="mt-4 max-w-xl py-1 font-bn text-lg font-bold leading-[1.75] text-brand-deep/90">
            হাসুন আত্মবিশ্বাসের সাথে — ধানমন্ডিতে যত্নশীল দাঁতের চিকিৎসা,
            শনিবার থেকে বৃহস্পতিবার সকাল ১০টা থেকে রাত ৯টা।
          </p>

          <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
            Welcome to Cosmodent Dental Care, your trusted destination for
            comprehensive and advanced dental treatment in Dhaka, Bangladesh —
            cosmetic dentistry, orthodontics, dental implants, root canal
            therapy and general dental care, combining cutting-edge technology
            with expert care for your best smile yet. Led by Prof. Dr. Haider
            Ali Khan — book your appointment on WhatsApp in one message.
          </p>

          <div data-testid="hero-hours" className="mt-6 inline-flex max-w-[calc(100%-4.75rem)] items-center gap-2 rounded-3xl bg-emerald-100 px-4 py-2 text-[13px] font-bold leading-snug text-emerald-700 sm:max-w-none sm:rounded-full">
            <ClockIcon size={15} />
            Open Sat–Thu, 10 AM – 9 PM · Friday closed
          </div>

          <div className="mt-6">
            <a
              href={clinic.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp"
              className="btn-whatsapp max-w-full !px-5 !py-3.5 text-center !text-[15px] sm:!px-7"
            >
              <WhatsAppIcon size={19} /> Book Appointment via WhatsApp{" "}
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* blue wave at the bottom */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-[6] h-24 w-full sm:h-32 lg:h-36"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#7CC4F7"
          opacity="0.55"
          d="M0,120 C240,60 480,150 760,110 C1040,70 1240,30 1440,55 L1440,180 L0,180 Z"
        />
        <path
          fill="#0875E1"
          d="M0,150 C260,95 520,175 820,140 C1100,108 1280,70 1440,90 L1440,180 L0,180 Z"
        />
        <path
          fill="#0563C4"
          d="M0,168 C300,125 620,185 920,160 C1170,140 1320,112 1440,125 L1440,180 L0,180 Z"
        />
      </svg>

      {/* white info card + tooth mascot overlapping the wave */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-end justify-center gap-2 px-4 pb-6 sm:px-6 lg:absolute lg:bottom-7 lg:right-[3%] lg:justify-end lg:px-0 lg:pb-0">
        <div className="flex items-center gap-4 rounded-[1.75rem] bg-white px-5 py-4 shadow-lift sm:gap-6 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand">
              <CalendarIcon size={22} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-brand-deep sm:text-base">
                SAT – THU
              </span>
              <span className="block text-sm font-bold text-brand-deep sm:text-base">
                10:00 AM – 9:00 PM
              </span>
            </span>
          </div>
          <span className="h-11 w-px bg-slate-200" aria-hidden="true" />
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-brand">
              <ToothIcon size={34} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold text-brand-deep sm:text-base">
                Expert Care
              </span>
              <span className="block text-sm font-bold text-brand-deep sm:text-base">
                Trusted Always
              </span>
            </span>
          </div>
        </div>
        <div className="hidden shrink-0 sm:block">
          <ToothMascot />
        </div>
      </div>
    </section>
  );
}
