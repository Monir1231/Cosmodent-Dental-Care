import { clinic } from '../constants/site.js';
export const whatsappLink = (text) => `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;
export const serviceWhatsappLink = (service) => whatsappLink(`Hello Cosmodent Dental Care,\n\nI would like to book an appointment for ${service}. Please let me know the available time.`);
