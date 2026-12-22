import { clinic } from '../../constants/site.js';
import { WhatsAppIcon } from '../../assets/icons/icons.jsx';
export default function WhatsAppButton({ children = 'Book Appointment via WhatsApp', href = clinic.whatsappHref, className = '', ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn-whatsapp ${className}`} {...rest}>
      <WhatsAppIcon size={18} /> {children}
    </a>
  );
}
