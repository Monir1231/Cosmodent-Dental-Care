import blog1 from '../assets/images/blog-1.jpg';
import blog2 from '../assets/images/blog-2.jpg';
import blog3 from '../assets/images/blog-3.jpg';
// Real official photos downloaded from cosmodentdental.com
import clinicMap from '../assets/images/clinic-map.jpg';
import heroTeam from '../assets/images/hero-team.jpg';
import heroTeamSm from '../assets/images/hero-team-sm.jpg';
import clinic03 from '../assets/images/official/clinic-03.jpg';
import clinicBanner from '../assets/images/official/clinic-banner.jpg';
import drHaider from '../assets/images/official/dr-haider-ali-khan.jpg';
import drSwapnil from '../assets/images/official/dr-swapnil-mitra.jpg';
import drTaslima from '../assets/images/official/dr-taslima-pervin.jpg';
import drRiazu from '../assets/images/official/dr-riazuzzamanna-riazu.jpg';
import drRudaina from '../assets/images/official/dr-rudaina-mahbub.jpg';
import svcImplants from '../assets/images/official/service-dental-implants.jpg';
import svcCrown from '../assets/images/official/service-cap-crown.jpg';
import svcBridges from '../assets/images/official/service-dental-bridges.jpg';
// Generic dental images already in the repo — illustrative only,
// never presented as Cosmodent's own clinic/patients.
import galTreatment from '../assets/images/gallery-treatment.jpg';
import galXray from '../assets/images/gallery-xray.jpg';
import galTools from '../assets/images/gallery-tools.jpg';
import galAligner from '../assets/images/gallery-aligner.jpg';
import galConsult from '../assets/images/gallery-consult.jpg';
import galInterior from '../assets/images/gallery-interior-1.jpg';
// Clinic info: Google Sheet 1st client (Lead ID DHK-2026-001) +
// official website cosmodentdental.com. Blog images are generic.

const PHONE_INTL = '8801611957515';
const WHATSAPP_INTL = '8801711957515';
const ADDRESS = '146/G Satmasjid Road, Zigatola Bus Stand, Dhanmondi, Dhaka-1209 (3rd floor of BATA & Sultan Dines, opposite Zigatola Ibn Sina)';

export const clinic = {
  name: 'Cosmodent',
  nameAccent: 'Dental Care',
  suffix: 'Dhanmondi, Dhaka',
  tagline: 'Best Dental Treatment in Dhaka Bangladesh',
  description: 'Cosmodent Dental Care is a modern and trusted dental clinic in Dhanmondi, Dhaka, led by Prof. Dr. Haider Ali Khan. We provide complete dental treatment — from routine check-ups to implants, braces and cosmetic dentistry.',
  facebookVideos: 'https://www.facebook.com/cosmodentdhaka/videos',
  phoneDisplay: '+8801611-957515',
  phoneHref: `tel:+${PHONE_INTL}`,
  phone2Display: '+8801711-957515',
  phone2Href: 'tel:+8801711957515',
  landlineDisplay: '+8802-226687515',
  landlineHref: 'tel:+8802226687515',
  whatsapp: WHATSAPP_INTL,
  whatsappDisplay: '+8801711-957515',
  whatsappHref: `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent('Assalamu alaikum, ami Cosmodent Dental Care e ekta serial nite chai.')}`,
  // Email found in earlier research is unverified/personal-looking — not displayed until clinic confirms an official email.
  email: null,
  address: ADDRESS,
  addressShort: '146/G Satmasjid Road, Zigatola Bus Stand, Dhanmondi, Dhaka-1209',
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Cosmodent Dental Care, ${ADDRESS}`)}`,
  // Embedded map pin + directions use the clinic's exact address above.
  // Coordinate pin (23.738926, 90.3752 — Zigatola) + maps.google.com
  // host: most reliable no-API-key embed, exact clinic location.
  mapsEmbedHref: 'https://maps.google.com/maps?q=23.738926,90.3752&z=16&output=embed',
  mapImage: clinicMap,
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Cosmodent Dental Care, 146/G Satmasjid Road, Zigatola Bus Stand, Dhanmondi, Dhaka-1209')}`,
  facebook: 'https://www.facebook.com/cosmodentdhaka',
  website: 'https://cosmodentdental.com/',
  hours: [
    { days: 'Saturday – Thursday', time: '10:00 AM – 9:00 PM' },
    { days: 'Friday', time: 'Closed' },
  ],
  openHour: 10,
  closeHour: 21,
  closedDay: 'Fri',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const heroImage = heroTeam;
export const heroImageSm = heroTeamSm;
export const aboutImage = clinic03;

export const heroTrust = [
  { icon: 'clock', value: 'Sat – Thu', label: '10:00 AM – 9:00 PM · Fri Closed' },
  { icon: 'pin', value: 'Dhanmondi, Dhaka', label: 'Zigatola Bus Stand' },
  { icon: 'whatsapp', value: 'WhatsApp Booking', label: 'Serial in one message' },
];

export const services = [
  { icon: 'checkup', name: 'General Check-ups', desc: 'Full mouth check-up and honest treatment advice' },
  { icon: 'cleaning', name: 'Teeth Cleaning, Scaling & Polishing', desc: 'Remove plaque, tartar and stains for a fresh, healthy smile' },
  { icon: 'rootCanal', name: 'Root Canal Treatment', desc: 'Save your natural tooth and stop deep tooth pain' },
  { icon: 'filling', name: 'Dental Fillings', desc: 'Natural-looking filling for cavities and chipped teeth' },
  { icon: 'crown', image: svcCrown, name: 'Dental Crowns / Caps', desc: 'Restore damaged teeth with strong, natural-looking crowns' },
  { icon: 'bridge', image: svcBridges, name: 'Dental Bridges', desc: 'Replace missing teeth with a fixed, natural-looking bridge' },
  { icon: 'braces', name: 'Orthodontics (Braces)', desc: 'Straighten teeth and correct bite problems with braces' },
  { icon: 'implant', image: svcImplants, name: 'Dental Implants', desc: 'Permanent, natural-feeling replacement for missing teeth' },
  { icon: 'smileDesign', name: 'Cosmetic Dentistry / Smile Design', desc: 'Improve your smile with personalized cosmetic treatment' },
  { icon: 'whitening', name: 'Teeth Whitening', desc: 'Brighten stained teeth for a whiter smile' },
  { icon: 'veneers', name: 'Veneers', desc: 'Correct chipped, stained or gapped teeth with veneers' },
  { icon: 'pediatric', name: 'Child Dentistry', desc: 'Gentle dental care for children of all ages' },
  { icon: 'pain', name: 'Surgical Dentistry / Wisdom Tooth', desc: 'Safe oral surgery and wisdom tooth removal' },
  { icon: 'preventive', name: 'Preventive Care', desc: 'Prevent dental problems before they become big' },
];

export const aboutPoints = [
  'Open Saturday to Thursday, 10 AM – 9 PM',
  'Easy WhatsApp serial booking',
  'Convenient Zigatola Bus Stand location',
  'Modern technology and patient-focused care',
];

// All doctors — real photos from cosmodentdental.com matched by name.
// Dr. Swapnil Mitra cropped from the official team photo (rightmost doctor).
// Only Prof. Dr. Haider Ali Khan has verified qualifications/role on the
// official website; others show a confirm-with-clinic note (no invented info).
export const allDoctors = [
  {
    id: 'haider-ali-khan',
    name: 'Prof. Dr. Haider Ali Khan',
    image: drHaider,
    initials: 'HA',
    role: 'Professor & Head, Dept. of Dental Public Health, Dhaka Dental College',
    short: 'Lead doctor at Cosmodent Dental Care, Dhanmondi.',
    qualifications: [
      'BDS (Dhaka)',
      'MPH, MPhil — Bangabandhu Sheikh Mujib Medical University (BSMMU)',
      'BCS (Health)',
      'TCTP (Sri Lanka)',
      'PGT (Japan)',
      'Advanced Training in Dental Implantology (USA)',
      'Advanced Training in Orthodontics (Sri Lanka)',
    ],
    about: 'Prof. Dr. Haider Ali Khan is the lead doctor at Cosmodent Dental Care, Dhanmondi. He is Professor & Head of the Department of Dental Public Health at Dhaka Dental College, with advanced training in dental implantology and orthodontics.',
    note: 'Lead doctor at Cosmodent Dental Care, Dhanmondi. Qualifications: BDS (Dhaka), MPH, MPhil (BSMMU), BCS (Health), TCTP (Sri Lanka), PGT (Japan), Advanced Training in Dental Implantology (USA), Advanced Training in Orthodontics (Sri Lanka).',
    quote: 'A confident smile can change everything — advanced technology with compassionate, expert care.',
    facebook: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    id: 'taslima-pervin',
    name: 'Dr. Taslima Pervin',
    image: drTaslima,
    initials: 'TP',
    role: 'Doctor at Cosmodent Dental Care',
    short: 'Profile details to be confirmed with the clinic.',
    qualifications: [],
    about: 'Dr. Taslima Pervin is a doctor at Cosmodent Dental Care, Dhanmondi. Message on WhatsApp or call to book your serial with her.',
    facebook: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    id: 'riazuzzanna-riazu',
    name: 'Dr. Riazuzzanna Riazu',
    image: drRiazu,
    initials: 'RR',
    role: 'Doctor at Cosmodent Dental Care',
    short: 'Profile details to be confirmed with the clinic.',
    qualifications: [],
    about: 'Dr. Riazuzzanna Riazu is a doctor at Cosmodent Dental Care, Dhanmondi. Message on WhatsApp or call to book your serial with him.',
    facebook: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    id: 'rudaina-mahbub',
    name: 'Dr. Rudaina Mahbub',
    image: drRudaina,
    initials: 'RM',
    role: 'Doctor at Cosmodent Dental Care',
    short: 'Profile details to be confirmed with the clinic.',
    qualifications: [],
    about: 'Dr. Rudaina Mahbub is a doctor at Cosmodent Dental Care, Dhanmondi. Message on WhatsApp or call to book your serial with her.',
    facebook: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    id: 'swapnil-mitra',
    name: 'Dr. Swapnil Mitra',
    image: drSwapnil,
    initials: 'SM',
    role: 'Doctor at Cosmodent Dental Care',
    short: 'Profile details to be confirmed with the clinic.',
    qualifications: [],
    about: 'Dr. Swapnil Mitra is a doctor at Cosmodent Dental Care, Dhanmondi. Message on WhatsApp or call to book your serial with him.',
    facebook: 'https://www.facebook.com/cosmodentdhaka',
  },
];

export const doctor = allDoctors[0];
export const doctorTeam = allDoctors.slice(1);

export const missionVision = [
  { title: 'Our Mission', text: 'Our mission is to provide world-class dental treatment at an affordable cost in Bangladesh. We aim to improve oral health awareness and ensure that every patient receives personalized care based on their needs.' },
  { title: 'Our Vision', text: 'We aim to become one of the most trusted dental care providers in Bangladesh by offering high-quality treatment, modern facilities, and excellent patient services.' },
];

export const whyChooseUs = [
  { icon: 'clock', title: 'Open Sat – Thu', desc: 'Saturday to Thursday, 10:00 AM – 9:00 PM (Friday closed), so treatment fits your schedule.' },
  { icon: 'whatsapp', title: 'Serial on WhatsApp', desc: 'No waiting on hold. Send one WhatsApp message and your serial request is done.' },
  { icon: 'pin', title: 'Easy to Reach', desc: 'At Zigatola Bus Stand, Dhanmondi — 3rd floor of BATA & Sultan Dines, opposite Zigatola Ibn Sina.' },
  { icon: 'shield', title: 'Experienced Leadership', desc: 'Led by Prof. Dr. Haider Ali Khan, Professor & Head, Dept. of Dental Public Health, Dhaka Dental College.' },
];

export const faqs = [
  {
    q: 'How do I book an appointment?',
    a: 'Send a WhatsApp message to +8801711-957515, or fill in the booking form on this page — it opens WhatsApp with your details ready to send to the clinic. You can also call +8801611-957515 or +8801711-957515.',
  },
  {
    q: 'What are the opening hours?',
    a: 'Cosmodent Dental Care is open Saturday to Thursday, 10:00 AM to 9:00 PM. The clinic is closed on Friday.',
  },
  {
    q: 'Where is the clinic located?',
    a: '146/G Satmasjid Road, Zigatola Bus Stand, Dhanmondi, Dhaka-1209 (3rd floor of BATA & Sultan Dines, opposite Zigatola Ibn Sina). Tap the "Get Directions" button on this page to open the location in Google Maps.',
  },
  {
    q: 'Can I walk in without an appointment?',
    a: 'Yes, you can visit during opening hours. Booking ahead on WhatsApp usually means less waiting when you arrive.',
  },
  {
    q: 'I have tooth pain — what should I do?',
    a: 'Do not wait with severe pain. Message or call the clinic on WhatsApp and try to be seen the same day during opening hours (Saturday to Thursday, 10:00 AM – 9:00 PM). Masking pain with medicine alone can let the problem get worse.',
  },
];

export const articles = [
  {
    id: "1",
    title: '5 Daily Habits for Healthy Teeth',
    slug: '5-daily-habits-for-healthy-teeth',
    tag: 'Dental Tips',
    image: blog1,
    body: 'Brush twice a day with fluoride toothpaste, floss daily, limit sugary drinks, drink plenty of water, and visit your dentist every six months. Small daily habits prevent most dental problems before they start.',
  },
  {
    id: "2",
    title: 'How to Prevent Tooth Decay',
    slug: 'how-to-prevent-tooth-decay',
    tag: 'Dental Tips',
    image: blog2,
    body: 'Tooth decay starts when plaque bacteria turn sugar into acid. Reduce frequent snacking, brush after meals, use fluoride toothpaste, and get regular check-ups so early decay can be treated with a small filling instead of a root canal.',
  },
  {
    id: "3",
    title: 'Dental Care for Children',
    slug: 'dental-care-for-children',
    tag: 'Dental Tips',
    image: blog3,
    body: 'Start brushing as soon as the first tooth appears, use a pea-sized amount of fluoride toothpaste for young children, avoid putting babies to sleep with a milk bottle, and bring your child for a friendly first dental visit by age one.',
  },
  {
    id: "4",
    title: 'Ramadan Oral Care Tips',
    slug: 'ramadan-oral-care-tips',
    tag: 'Dental Tips',
    image: blog1,
    body: 'During Ramadan, brush after sehri and after iftar, clean your tongue, drink enough water between iftar and sehri, and go easy on very sugary iftar items. If tooth pain starts, do not wait for Eid — message us on WhatsApp.',
  },
];

// Gallery ("Our Clinic"): clinic interior, treatment/service images and
// clearly-labelled illustrative dental images. Doctor portraits live in
// the doctor cards/details only — not in this gallery (Monir, 22 Dec 2026).
const OFFICIAL_PHOTO = 'Official photo — cosmodentdental.com';
const ILLUSTRATIVE = 'Illustrative dental image';
export const galleryImages = [
  { src: clinic03, caption: 'Clinic Interior', note: OFFICIAL_PHOTO, tag: 'Clinic' },
  { src: svcImplants, caption: 'Dental Implants', note: OFFICIAL_PHOTO, tag: 'Treatment' },
  { src: svcCrown, caption: 'Dental Crowns / Caps', note: OFFICIAL_PHOTO, tag: 'Treatment' },
  { src: svcBridges, caption: 'Dental Bridges', note: OFFICIAL_PHOTO, tag: 'Treatment' },
  { src: clinicBanner, caption: 'Cosmodent Dental Care', note: OFFICIAL_PHOTO, tag: 'Clinic' },
  { src: galTreatment, caption: 'Gentle Dental Treatment', note: ILLUSTRATIVE, tag: 'Treatment' },
  { src: galXray, caption: 'Digital Dental X-Ray', note: ILLUSTRATIVE, tag: 'Technology' },
  { src: galTools, caption: 'Sterile Dental Instruments', note: ILLUSTRATIVE, tag: 'Technology' },
  { src: galAligner, caption: 'Braces & Clear Aligners', note: ILLUSTRATIVE, tag: 'Treatment' },
  { src: galConsult, caption: 'Dental Check-up & Consultation', note: ILLUSTRATIVE, tag: 'Check-up' },
  { src: galInterior, caption: 'Modern Dental Clinic', note: ILLUSTRATIVE, tag: 'Clinic' },
];

// Clinic Facebook page (facebook.com/cosmodentdhaka).
export const facebookPosts = [
  {
    title: 'Cosmodent Dental Care on Facebook',
    desc: 'Clinic updates, offers and dental tips from the official Facebook page.',
    href: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    title: 'Open Sat – Thu, 10 AM – 9 PM',
    desc: 'Visiting hours: Saturday to Thursday, Friday closed.',
    href: 'https://www.facebook.com/cosmodentdhaka',
  },
  {
    title: 'Best Dental Treatment in Dhaka',
    desc: 'Implants, root canal, braces, cosmetic dentistry and more under one roof.',
    href: 'https://cosmodentdental.com/',
  },
  {
    title: 'Book Your Serial on WhatsApp',
    desc: 'Message +8801711-957515 to book your appointment serial.',
    href: 'https://www.facebook.com/cosmodentdhaka',
  },
];

// Doctors from the official website + a no-preference option.
export const doctors = [...allDoctors.map((d) => d.name), 'No Preference'];

// Build a WhatsApp Click-to-Chat link with a prefilled message.
export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(text)}`;

export const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM',
];
