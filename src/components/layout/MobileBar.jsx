import { Link } from 'react-router';
import { clinic } from '../../constants/site.js';
import { PhoneIcon, WhatsAppIcon, CalendarIcon } from '../../assets/icons/icons.jsx';

// Mobile bottom action bar: Call / WhatsApp / Book Serial.
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-light bg-white/97 shadow-[0_-8px_30px_-12px_rgba(8,38,83,.25)] backdrop-blur lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="block bg-rose-50 py-1.5 text-center text-[12px] font-extrabold text-rose-600">
        Severe tooth pain? Message us on WhatsApp
      </a>
      <div className="grid grid-cols-3">
        <a href={clinic.phoneHref} className="flex flex-col items-center gap-1 py-3 text-[13px] font-extrabold text-brand-deep active:bg-brand-light">
          <PhoneIcon size={20} /> Call
        </a>
        <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 bg-[#1FAA55] py-3 text-[13px] font-extrabold text-white active:bg-[#178a44]">
          <WhatsAppIcon size={20} /> WhatsApp
        </a>
        <Link to="/appointment" className="flex flex-col items-center gap-1 py-3 text-[13px] font-extrabold text-brand-deep active:bg-brand-light">
          <CalendarIcon size={20} /> Book Serial
        </Link>
      </div>
    </div>
  );
}
