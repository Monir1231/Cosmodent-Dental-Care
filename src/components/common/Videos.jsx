import { clinic } from '../../constants/site.js';
import clinicBanner from '../../assets/images/official/clinic-banner.jpg';
import SectionHeading from './SectionHeading.jsx';
import { SocialIcon, PlayIcon, ArrowRight } from '../../assets/icons/icons.jsx';

// Custom link-out card (no Facebook iframe embed — it is often blocked).
export default function Videos() {
  return (
    <section id="videos" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Watch"
          title="Facebook Videos & Updates"
          sub="Dental tips, clinic updates and videos from Prof. Dr. Haider Ali Khan — straight from the clinic’s Facebook page."
        />

        <div className="mx-auto mt-10 grid max-w-5xl items-start gap-6 lg:grid-cols-[1fr_500px]">
          <div className="rounded-3xl border border-brand-light bg-brand-soft p-6 shadow-card sm:p-8">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-card">
              <PlayIcon size={22} />
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight">হাসুন আত্মবিশ্বাসের সাথে</h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              Smile with confidence. Follow the clinic on Facebook for oral-care tips
              (including Ramadan tips), opening-hour updates and new videos — and
              message the page any time to book your serial.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={clinic.facebookVideos} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#1877F2] hover:!bg-[#1463cc]">
                <PlayIcon size={15} /> Watch Videos on Facebook <ArrowRight size={15} />
              </a>
              <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <SocialIcon name="facebook" size={16} /> Visit Facebook Page
              </a>
            </div>
            <p className="mt-4 text-[13px] font-semibold text-slate-400">
              Videos and updates open on the clinic's official Facebook page.
            </p>
          </div>

          <a href={clinic.facebookVideos} target="_blank" rel="noopener noreferrer" data-testid="facebook-video-card"
            className="group relative block overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card">
            <img src={clinicBanner} alt="Cosmodent Dental Care" loading="lazy" decoding="async" className="h-[320px] w-full object-cover transition duration-300 group-hover:scale-[1.03] lg:h-[420px]" />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1877F2] text-white shadow-lift transition group-hover:scale-110">
              <PlayIcon size={26} />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5 text-white">
              <span className="block text-lg font-extrabold">Watch clinic videos on Facebook</span>
              <span className="mt-1 block text-sm text-white/85">Dental tips and updates from Cosmodent Dental Care</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
