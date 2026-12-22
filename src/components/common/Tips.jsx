import { articles, clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import ArticleCard from '../cards/ArticleCard.jsx';
import { WhatsAppIcon } from '../../assets/icons/icons.jsx';
export default function Tips() {
  return (
    <section id="tips" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Dental Care Tips" title="Keep Your Smile Healthy" sub="Simple, practical tips from general dental guidance — prevention is always easier than treatment." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {articles.map((a) => <ArticleCard key={a.id} article={a} />)}
        </div>
        <div className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-deep to-brand p-7 text-white shadow-lift sm:p-9">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
            <div className="max-w-xl">
              <h3 className="text-2xl font-extrabold">Get Dental Tips on WhatsApp</h3>
              <p className="mt-1.5 text-white/80">Questions about caring for your teeth? Message us on WhatsApp — you can book your appointment there too.</p>
            </div>
            <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1FAA55] px-7 py-3.5 text-[15px] font-extrabold text-white shadow-lift transition hover:bg-[#178a44] hover:-translate-y-0.5">
              <WhatsAppIcon size={19} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
