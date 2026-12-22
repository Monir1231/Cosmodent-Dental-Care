import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { services, doctors, timeSlots, clinic } from '../../constants/site.js';
import SectionHeading from '../common/SectionHeading.jsx';
import { WhatsAppIcon, CheckIcon, PhoneIcon, ClockIcon, PinIcon } from '../../assets/icons/icons.jsx';
import { validateBooking, whatsappBookingUrl } from '../../services/appointmentService.js';
import { setSelectedService, setSelectedDoctor } from '../../redux/slices/appointmentSlice.js';
import { todayInDhaka } from '../../utils/format.js';

export default function BookingForm() {
  const dispatch = useDispatch();
  const service = useSelector((s) => s.appointment.selectedService);
  const selectedDoctor = useSelector((s) => s.appointment.selectedDoctor);
  const setService = (v) => dispatch(setSelectedService(v));
  const [searchParams] = useSearchParams();
  const preselectedDoctor = doctors.includes(searchParams.get('doctor')) ? searchParams.get('doctor') : doctors[0];
  const [form, setForm] = useState({ name: '', phone: '', doctor: preselectedDoctor, date: '', time: '', message: '' });
  useEffect(() => { if (selectedDoctor && doctors.includes(selectedDoctor)) setForm((f) => ({ ...f, doctor: selectedDoctor })); }, [selectedDoctor]);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const [preview, setPreview] = useState(null);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }); setPreview(null); };

  const submit = (e) => {
    e.preventDefault();
    const values = { ...form, service };
    const errs = validateBooking(values);
    setErrors(errs);
    if (Object.keys(errs).length) { setDone(null); setPreview(null); return; }
    setPreview(values);
  };

  const confirmBooking = () => {
    if (!preview) return;
    window.open(whatsappBookingUrl(preview), '_blank', 'noopener,noreferrer');
    setDone(preview);
    setPreview(null);
  };
  const isFriday = form.date && new Date(`${form.date}T00:00:00Z`).getUTCDay() === 5;

  const field = (label, key, input, wide = false) => (
    <label className={`grid gap-1.5 text-sm font-bold ${wide ? 'sm:col-span-2' : ''}`}>
      {label}
      {input}
      {errors[key] && <span className="text-[13px] font-semibold text-red-500" role="alert">{errors[key]}</span>}
    </label>
  );
  const cls = (key) => `input ${errors[key] ? 'input-error' : ''}`;

  return (
    <section id="booking" className="bg-brand-soft py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Appointment" title="Book Your Serial Online"
          sub="Fill in the form — it opens WhatsApp with your appointment details ready to review and send to the clinic. No account needed." />
        <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
          <form onSubmit={submit} noValidate data-testid="booking-form" className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {field('Patient Name *', 'name',
                <input type='text' className={cls('name')} placeholder="e.g. Rahim Uddin" value={form.name} onChange={set('name')} autoComplete="name" />)}
              {field('Phone Number *', 'phone',
                <input type='number' className={cls('phone')} placeholder="01XXXXXXXXX" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" />)}
              {field('Select Dental Service *', 'service',
                <select className={cls('service')} value={service} onChange={(e) => { setService(e.target.value); setErrors({ ...errors, service: undefined }); }}>
                  <option value="">— Choose a service —</option>
                  {services.map((s) => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>)}
              {field('Preferred Doctor *', 'doctor',
                <select className={cls('doctor')} value={form.doctor} onChange={(e) => { set('doctor')(e); dispatch(setSelectedDoctor(e.target.value)); }}>
                  {doctors.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>)}
              {field('Preferred Appointment Date *', 'date',
                <input type="date" min={todayInDhaka()} className={cls('date')} value={form.date} onChange={set('date')} />)}
              {field('Preferred Appointment Time *', 'time',
                <select className={cls('time')} value={form.time} onChange={set('time')}>
                  <option value="">— Choose a time —</option>
                  {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>)}
              {field('Additional Message', 'message',
                <textarea className={`${cls('message')} min-h-[96px] resize-y`} placeholder="Tell us about your problem (e.g. tooth pain since yesterday)"
                  value={form.message} onChange={set('message')} />, true)}
            </div>
            <p className="mt-5 rounded-2xl bg-brand-soft px-4 py-3 text-sm font-semibold text-slate-600">
              Clinic hours: Saturday to Thursday, 10:00 AM – 9:00 PM. <span className="font-extrabold text-brand-deep">Closed on Friday.</span> Your preferred time is a request — the clinic confirms on WhatsApp.
            </p>
            {isFriday && (
              <p role="alert" className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-800">
                That date is a Friday and the clinic is closed. Please choose Saturday to Thursday.
              </p>
            )}
            <button type="submit" data-testid="booking-submit" className="btn-whatsapp mt-6 w-full !py-4 !text-base">
              <WhatsAppIcon size={20} /> Review Booking
            </button>
            {preview && (
              <div data-testid="booking-preview" className="mt-5 rounded-2xl border border-brand-light bg-brand-soft p-5 animate-fade-up" role="status">
                <h3 className="font-extrabold text-brand-deep">Please check your booking</h3>
                <dl className="mt-3 grid gap-1.5 text-sm text-slate-700">
                  <div><dt className="inline font-bold">Patient: </dt><dd className="inline">{preview.name} · {preview.phone}</dd></div>
                  <div><dt className="inline font-bold">Service: </dt><dd className="inline">{preview.service}</dd></div>
                  <div><dt className="inline font-bold">Doctor: </dt><dd className="inline">{preview.doctor}</dd></div>
                  <div><dt className="inline font-bold">When: </dt><dd className="inline">{preview.date} at {preview.time}</dd></div>
                  {preview.message?.trim() && <div><dt className="inline font-bold">Message: </dt><dd className="inline">{preview.message.trim()}</dd></div>}
                </dl>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" data-testid="booking-confirm" onClick={confirmBooking} className="btn-whatsapp !px-6 !py-3">
                    <WhatsAppIcon size={18} /> Confirm &amp; Open WhatsApp
                  </button>
                  <button type="button" onClick={() => setPreview(null)} className="btn-outline !px-6 !py-3">Edit Details</button>
                </div>
              </div>
            )}
            {done && (
              <div className="mt-5 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 animate-fade-up" role="status">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"><CheckIcon size={15} /></span>
                <div className="text-sm leading-relaxed">
                  <p className="font-extrabold">Thank you, {done.name}! WhatsApp is opening with your booking request.</p>
                  <p>{done.service} with {done.doctor} · {done.date} at {done.time} · Review the message and press Send in WhatsApp to confirm.</p>
                </div>
              </div>
            )}
          </form>

          <aside className="flex flex-col gap-5">
            <div className="rounded-3xl bg-brand-deep p-6 text-white shadow-card">
              <h3 className="flex items-center gap-2 font-extrabold"><ClockIcon size={18} /> Opening Hours</h3>
              <ul className="mt-4 grid gap-3 text-sm">
                {clinic.hours.map((h) => (
                  <li key={h.days} className="grid gap-1 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-white/80">{h.days}</span><span className="font-bold">{h.time}</span>
                  </li>
                ))}
              </ul>
              <a href={clinic.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-start gap-2.5 text-sm font-semibold text-white/85 hover:text-sky-300 transition">
                <span className="mt-0.5"><PinIcon size={16} /></span> {clinic.address}
              </a>
              <a href={clinic.directionsHref} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-extrabold text-brand-deep transition hover:-translate-y-0.5 hover:bg-brand-light">
                <PinIcon size={14} /> Get Directions
              </a>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-card">
              <h3 className="font-extrabold">Need help booking?</h3>
              <p className="mt-1.5 text-sm text-slate-600">Prefer to talk first? Message or call us — we will help you choose the right doctor and time.</p>
              <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" data-testid="booking-whatsapp" className="btn-whatsapp mt-4 w-full">
                <WhatsAppIcon size={17} /> Chat on WhatsApp
              </a>
              <a href={clinic.phoneHref} className="btn-outline mt-2.5 w-full"><PhoneIcon size={16} /> {clinic.phoneDisplay}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
