import { clinic } from '../../constants/site.js';
import { WhatsAppIcon } from '../../assets/icons/icons.jsx';

// Floating WhatsApp booking button — bottom-right on every view.
// On mobile it sits above the bottom Call/WhatsApp/Book bar so the
// two never overlap.
export default function FloatingWhatsApp() {
  return (
    <a
      href={clinic.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="floating-whatsapp"
      aria-label="Book appointment via WhatsApp"
      className="group fixed bottom-24 right-4 z-50 flex items-center gap-0 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,.75)] transition duration-300 hover:-translate-y-1 hover:bg-[#1EBE5B] sm:right-6 lg:bottom-6"
    >
      <span className="animate-wa-ping pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/60" aria-hidden="true" />
      <span className="relative max-w-0 overflow-hidden whitespace-nowrap text-sm font-extrabold transition-all duration-300 group-hover:mr-2 group-hover:max-w-47.5">
        Book on WhatsApp
      </span>
      <span className="relative">
        <WhatsAppIcon size={27} />
      </span>
    </a>
  );
}
