import { clinic, timeSlots } from '../constants/site.js';
import { todayInDhaka } from '../utils/format.js';
export function validateBooking(v) {
  const errors = {};
  if (!v.name || v.name.trim().length < 2) errors.name = 'Please enter the patient name.';
  const phone = (v.phone || '').replace(/[\s-]/g, '');
  if (!/^(?:\+?880|0)1[3-9]\d{8}$/.test(phone)) errors.phone = 'Enter a valid Bangladeshi mobile number, e.g. 01XXXXXXXXX.';
  if (!v.service) errors.service = 'Please select a dental service.';
  if (!v.doctor) errors.doctor = 'Please select a preferred doctor.';
  if (!v.date) errors.date = 'Please pick an appointment date.';
  else if (v.date < todayInDhaka()) errors.date = 'Date cannot be in the past.';
  else if (new Date(`${v.date}T00:00:00Z`).getUTCDay() === 5) errors.date = 'The clinic is closed on Fridays — please choose Saturday to Thursday.';
  if (!v.time) errors.time = 'Please select an appointment time.';
  else if (!timeSlots.includes(v.time)) errors.time = 'Please pick a time between 10:00 AM and 9:00 PM.';
  return errors;
}
export function whatsappBookingMessage(v) {
  return ['Hello Cosmodent Dental Care,','','I would like to book a dental appointment.','',
    `Patient Name: ${v.name}`,`Phone: ${v.phone}`,`Service: ${v.service}`,`Doctor: ${v.doctor}`,
    `Date: ${v.date}`,`Time: ${v.time}`,`Message: ${v.message?.trim() ? v.message.trim() : 'None'}`,'',
    'Please confirm my appointment. Thank you.'].join('\n');
}
export function whatsappBookingUrl(v) {
  return `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(whatsappBookingMessage(v))}`;
}
export const appointmentService = { validateBooking, whatsappBookingMessage, whatsappBookingUrl };
export default appointmentService;
