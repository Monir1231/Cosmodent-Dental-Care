// Inline SVG icons. Every dental icon is built on ONE accurate molar
// outline — crown with two cusps + centre dip, tapering into two
// separate rounded roots — so it reads as a real tooth at any size.
const stroke = {
  fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round',
};

const TOOTH_PATH =
  'M6.8 3.6C5 3.8 3.9 5.4 4.1 7.6c.2 2 .9 3.4 1.3 5.2.4 2 .7 4.6 1.2 6.8' +
  '.4 1.3 2 1.5 2.6.3.6-1.4 1.1-3.5 2.8-3.5s2.2 2.1 2.8 3.5c.6 1.2 2.2 1 2.6-.3' +
  '.5-2.2.8-4.8 1.2-6.8.4-1.8 1.1-3.2 1.3-5.2.2-2.2-.9-3.8-2.7-4' +
  'C15.4 3.4 14 5 12 5S8.6 3.4 6.8 3.6Z';
const TOOTH_GROOVE = 'M7.2 7.6c1.5.9 3.1 1.3 4.8 1.3s3.3-.4 4.8-1.3';

const ToothShape = ({ groove = true }) => (
  <>
    <path d={TOOTH_PATH} />
    {groove && <path d={TOOTH_GROOVE} strokeWidth="1.5" opacity="0.55" />}
  </>
);
const ToothSmall = () => (
  <g transform="translate(-1.1 0.9) scale(0.86)" strokeWidth="2.2"><ToothShape groove={false} /></g>
);
const Badge = ({ children }) => (
  <><circle cx="18.3" cy="17.9" r="4.4" fill="rgba(0,0,0,0.22)" stroke="none" />{children}</>
);
const Sparkle = ({ cx, cy, r }) => (
  <path d={`M${cx} ${cy - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28}-${r * 0.72} ${r * 0.28}-${r * 0.28} ${r * 0.72}-${r * 0.28}-${r * 0.72}-${r * 0.72}-${r * 0.28} ${r * 0.72}-${r * 0.28}Z`} fill="currentColor" stroke="none" />
);
const Svg = ({ size = 28, children, width = 1.9 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth={width} aria-hidden="true">{children}</svg>
);

export const ToothIcon = ({ size = 36 }) => <Svg size={size}><ToothShape /></Svg>;

// Clinic logo mark, echoing their Facebook logo: stylized tooth
// outline in teal/blue gradient encircled by a gold ring.
export const LogoMark = ({ size = 48 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="logoTooth" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#14A89D" />
        <stop offset="100%" stopColor="#0875E1" />
      </linearGradient>
      <linearGradient id="logoGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E7C46B" />
        <stop offset="55%" stopColor="#C9962E" />
        <stop offset="100%" stopColor="#E7C46B" />
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="21.5" fill="#fff" stroke="url(#logoGold)" strokeWidth="3" />
    <g transform="translate(12 11.5) scale(1.04)" fill="none" stroke="url(#logoTooth)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={TOOTH_PATH} />
      <path d={TOOTH_GROOVE} strokeWidth="1.4" opacity="0.55" />
    </g>
  </svg>
);

// Big glossy tooth graphic (hero / booking card), like the reference.
export const BigTooth = ({ className = '' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="toothGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="70%" stopColor="#DCEEFF" />
        <stop offset="100%" stopColor="#A9D4F7" />
      </linearGradient>
    </defs>
    <path d={TOOTH_PATH} fill="url(#toothGrad)" stroke="#BFE0FA" strokeWidth="0.5" />
    <ellipse cx="8.6" cy="6.4" rx="1.7" ry="1" fill="#fff" opacity="0.9" transform="rotate(-18 8.6 6.4)" />
  </svg>
);

export const serviceIcons = {
  general: <Svg><ToothShape /></Svg>,
  cosmetic: (
    <Svg>
      <g transform="translate(-1.4 1.1) scale(0.88)" strokeWidth="2.15"><ToothShape groove={false} /></g>
      <Sparkle cx={19.2} cy={5.4} r={3.4} /><Sparkle cx={20.6} cy={11.6} r={1.9} />
    </Svg>
  ),
  braces: (
    <Svg>
      <ToothShape groove={false} />
      <path d="M4.4 10.6c5 1.7 10.2 1.7 15.2 0" />
      <rect x="6.1" y="9.5" width="2.3" height="2.5" rx="0.6" fill="#fff" />
      <rect x="10.85" y="10.2" width="2.3" height="2.5" rx="0.6" fill="#fff" />
      <rect x="15.6" y="9.5" width="2.3" height="2.5" rx="0.6" fill="#fff" />
    </Svg>
  ),
  implant: (
    <Svg>
      <path d="M6.8 3.4C5 3.6 3.9 5.2 4.1 7.4c.2 2 .9 3.4 1.3 5 .2.9 1.2 1.3 2 .9 1.4-.7 3-1 4.6-1s3.2.3 4.6 1c.8.4 1.8 0 2-.9.4-1.6 1.1-3 1.3-5 .2-2.2-.9-3.8-2.7-4C15.4 3.2 14 4.7 12 4.7S8.6 3.2 6.8 3.4Z" />
      <path d="M9 14.3h6l-.7 6c-.1 1.1-3.5 1.1-3.6 0l-.7-6Z" />
      <path d="M9.35 16.3h5.3M9.65 18.3h4.7" strokeWidth="1.6" />
    </Svg>
  ),
  rootCanal: (
    <Svg>
      <ToothShape groove={false} />
      <path d="M9.5 8c.8-.6 1.6-.9 2.5-.9s1.7.3 2.5.9" strokeWidth="1.6" />
      <path d="M10.3 8.4c-.4 2.7-.8 5.6-1.2 8.7M13.7 8.4c.4 2.7.8 5.6 1.2 8.7" strokeWidth="1.6" />
    </Svg>
  ),
  pediatric: (
    <Svg>
      <ToothSmall />
      <Badge><path d="M16.4 16.6c.5.9 1.1 1.3 1.9 1.3s1.4-.4 1.9-1.3" /><path d="M16.3 15.2h.01M20.3 15.2h.01" strokeWidth="2.4" /></Badge>
    </Svg>
  ),
  checkup: (
    <Svg>
      <ToothSmall />
      <Badge><path d="m15.9 18 1.7 1.7 3.2-3.6" /></Badge>
    </Svg>
  ),
  cleaning: (
    <Svg>
      <g transform="translate(-1.4 1.1) scale(0.88)" strokeWidth="2.15"><ToothShape groove={false} /></g>
      <Sparkle cx={19.2} cy={5.4} r={3.4} /><Sparkle cx={20.6} cy={11.6} r={1.9} />
    </Svg>
  ),
  filling: (
    <Svg>
      <ToothShape groove={false} />
      <path d="M8.2 5.2c1.2.7 2.5 1 3.8 1s2.6-.3 3.8-1l-.7 3.2c-1 .5-2 .8-3.1.8s-2.1-.3-3.1-.8l-.7-3.2Z" fill="currentColor" stroke="none" opacity="0.85" />
    </Svg>
  ),
  pain: (
    <Svg>
      <ToothSmall />
      <Badge><path d="M18.3 15.4v5M15.8 17.9h5" /></Badge>
    </Svg>
  ),
  consult: (
    <Svg>
      <ToothSmall />
      <Badge><path d="M16.9 16.2a1.6 1.6 0 1 1 2.3 1.4c-.6.3-.9.7-.9 1.4" /><path d="M18.3 20.6h.01" strokeWidth="2.4" /></Badge>
    </Svg>
  ),
  crown: (
    <Svg>
      <path d="M5 8.5 3.8 4.8l4 2.6L12 3.6l4.2 3.8 4-2.6L19 8.5c-.3 2.6-.7 5.2-1.2 7.6-.3 1.4-1.9 1.6-2.6.3-.6-1.3-1.5-3-3.2-3s-2.6 1.7-3.2 3c-.7 1.3-2.3 1.1-2.6-.3C5.7 13.7 5.3 11.1 5 8.5Z" />
      <path d="M5.6 10.8c2 .8 4.2 1.2 6.4 1.2s4.4-.4 6.4-1.2" strokeWidth="1.5" opacity="0.55" />
    </Svg>
  ),
  bridge: (
    <Svg>
      <g transform="translate(-3.4 1.6) scale(0.72)" strokeWidth="2.4"><ToothShape groove={false} /></g>
      <g transform="translate(8.6 1.6) scale(0.72)" strokeWidth="2.4"><ToothShape groove={false} /></g>
      <path d="M8.6 9.2c2.2-.9 4.6-.9 6.8 0" />
    </Svg>
  ),
  smileDesign: (
    <Svg>
      <path d="M4 9c2.4 5.4 5.2 8 8 8s5.6-2.6 8-8c-2.6 1-5.3 1.5-8 1.5S6.6 10 4 9Z" />
      <path d="M7.4 12.6c1.4 1.9 2.9 2.9 4.6 2.9s3.2-1 4.6-2.9" strokeWidth="1.5" opacity="0.55" />
      <Sparkle cx={19.6} cy={4.6} r={2.6} />
    </Svg>
  ),
  whitening: (
    <Svg>
      <g transform="translate(-1.4 1.4) scale(0.86)" strokeWidth="2.2"><ToothShape groove={false} /></g>
      <circle cx="18.6" cy="6" r="2.5" /><path d="M18.6 1.8v1.4M18.6 8.8v1.4M14.4 6h1.4M21.4 6h1.4M15.6 3l1 1M20.6 8l1 1M21.6 3l-1 1" strokeWidth="1.6" />
    </Svg>
  ),
  veneers: (
    <Svg>
      <ToothShape groove={false} />
      <path d="M7 5.4c1.6.8 3.3 1.2 5 1.2s3.4-.4 5-1.2c.5 2.8.2 5.6-.8 8.2" strokeWidth="1.5" opacity="0.6" />
      <path d="M8.6 8.2c.2 2.4.9 4.7 2 6.8" strokeWidth="1.5" opacity="0.6" />
    </Svg>
  ),
  preventive: (
    <Svg>
      <g transform="translate(-1.8 0.6) scale(0.82)" strokeWidth="2.3"><ToothShape groove={false} /></g>
      <path d="M18.3 13.2l3.4 1.3v2.6c0 2.3-1.4 3.9-3.4 4.9-2-1-3.4-2.6-3.4-4.9v-2.6l3.4-1.3Z" fill="rgba(0,0,0,0.22)" />
      <path d="m16.7 17.5 1.2 1.2 2.2-2.4" />
    </Svg>
  ),
};

/* ---------- general UI icons ---------- */
export const PhoneIcon = ({ size = 16 }) => (
  <Svg size={size} width={2}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 1.9Z" /></Svg>
);
export const MailIcon = ({ size = 16 }) => (
  <Svg size={size} width={2}><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7L22 7" /></Svg>
);
export const PinIcon = ({ size = 16 }) => (
  <Svg size={size} width={2}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Svg>
);
export const ClockIcon = ({ size = 16 }) => (
  <Svg size={size} width={2}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
);
export const CalendarIcon = ({ size = 18 }) => (
  <Svg size={size} width={2}><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></Svg>
);
export const CheckIcon = ({ size = 14 }) => (
  <Svg size={size} width={3}><path d="M20 6 9 17l-5-5" /></Svg>
);
export const ArrowRight = ({ size = 16 }) => (
  <Svg size={size} width={2.2}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
);
export const PlayIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
);
export const StarIcon = ({ size = 16, className = 'text-amber-400' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true"><path d="m12 2 3 6.6 7.2.8-5.3 4.9 1.4 7.1L12 17.9l-6.3 3.5 1.4-7.1L1.8 9.4 9 8.6 12 2Z" /></svg>
);
export const UsersIcon = ({ size = 26 }) => (
  <Svg size={size} width={2}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5" /><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.3c2 .6 3.3 2.1 3.8 4.7" /></Svg>
);
export const ShieldCheckIcon = ({ size = 26 }) => (
  <Svg size={size} width={2}><path d="M12 2.5 20 5.5v5.7c0 5-3.4 8.6-8 10.3-4.6-1.7-8-5.3-8-10.3V5.5l8-3Z" /><path d="m8.8 11.8 2.3 2.3 4.2-4.6" /></Svg>
);
export const MenuIcon = ({ size = 26 }) => (
  <Svg size={size} width={2.2}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
);
export const CloseIcon = ({ size = 22 }) => (
  <Svg size={size} width={2.2}><path d="M6 6l12 12M18 6 6 18" /></Svg>
);
export const ChevronLeft = ({ size = 20 }) => (
  <Svg size={size} width={2.4}><path d="m14.5 5.5-6.5 6.5 6.5 6.5" /></Svg>
);
export const ChevronRight = ({ size = 20 }) => (
  <Svg size={size} width={2.4}><path d="m9.5 5.5 6.5 6.5-6.5 6.5" /></Svg>
);
export const SendIcon = ({ size = 20 }) => (
  <Svg size={size} width={2}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" /></Svg>
);

export const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>
);
export const ChevronDown = ({ size = 20 }) => (
  <Svg size={size} width={2.4}><path d="m5.5 9.5 6.5 6.5 6.5-6.5" /></Svg>
);

const socialPaths = {
  facebook: 'M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z',
  youtube: 'M23 12s0-3.9-.5-5.6a2.9 2.9 0 0 0-2-2C18.7 4 12 4 12 4s-6.7 0-8.5.4a2.9 2.9 0 0 0-2 2C1 8.1 1 12 1 12s0 3.9.5 5.6a2.9 2.9 0 0 0 2 2c1.8.4 8.5.4 8.5.4s6.7 0 8.5-.4a2.9 2.9 0 0 0 2-2c.5-1.7.5-5.6.5-5.6ZM9.8 15.5v-7l6 3.5-6 3.5Z',
  linkedin: 'M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.4v6.3ZM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1ZM7.1 20.4H3.6V9h3.5v11.4Z',
  instagram: 'M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.9A6.1 6.1 0 1 0 18.1 12 6.1 6.1 0 0 0 12 5.9Zm0 10.1A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm7.8-10.4a1.4 1.4 0 1 1-2.9 0 1.4 1.4 0 0 1 2.9 0Z',
};
export const SocialIcon = ({ name, size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialPaths[name]} /></svg>
);
export const SocialRow = ({ className = '', iconClass = 'bg-white/15 hover:bg-brand text-white', facebook = 'https://www.facebook.com/cosmodentdhaka' }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Cosmodent Dental Care on Facebook"
      className={`grid h-8 w-8 place-items-center rounded-full transition hover:-translate-y-0.5 ${iconClass}`}>
      <SocialIcon name="facebook" size={15} />
    </a>
  </div>
);
