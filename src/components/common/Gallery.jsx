import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLightboxIndex } from '../../redux/slices/uiSlice.js';
import { galleryImages, facebookPosts, clinic } from '../../constants/site.js';
import SectionHeading from './SectionHeading.jsx';
import { CloseIcon, ChevronLeft, ChevronRight, SocialIcon, ArrowRight, WhatsAppIcon } from '../../assets/icons/icons.jsx';

// "Say Goodbye to Tooth Pain" — campaign headline from the
// clinic's Facebook post (7 Sep 2026).
export function PainBanner() {
  return (
    <section aria-label="Tooth pain relief" className="px-4 sm:px-6">
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-brand-deep via-brand-dark to-brand p-7 text-white shadow-lift sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <p className="font-bn text-sm font-bold uppercase tracking-widest text-sky-200">দাঁতে ব্যথা?</p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Say Goodbye to Tooth Pain</h2>
          <p className="mt-2 text-white/85">
            Tooth pain rarely gets better on its own. Message us on WhatsApp today — open Saturday to Thursday, 10:00 AM – 9:00 PM in Dhanmondi.
          </p>
        </div>
        <a href={clinic.whatsappHref} target="_blank" rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#1FAA55] px-7 py-3.5 text-[15px] font-extrabold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#178a44]">
          <WhatsAppIcon size={19} /> Get Relief on WhatsApp <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

export default function Gallery() {
  const dispatch = useDispatch();
  const index = useSelector((s) => s.ui.lightboxIndex);
  const setIndex = useCallback((v) => dispatch(setLightboxIndex(typeof v === 'function' ? v(index) : v)), [dispatch, index]);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d) => setIndex((i) => (i === null ? i : (i + d + galleryImages.length) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (index === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [index, close, step]);

  const current = index === null ? null : galleryImages[index];

  return (
    <section id="gallery" className="bg-brand-soft py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Clinic Gallery"
          title={<>Our Clinic <span className="font-bn">/ আমাদের ক্লিনিক</span></>}
          sub="A look at our clinic and dental treatments. Tap any photo to see it big."
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {galleryImages.map((img, i) => (
            <button key={img.caption + i} type="button" onClick={() => setIndex(i)}
              aria-label={`View photo: ${img.caption}`}
              className={`group relative overflow-hidden rounded-3xl shadow-card focus:outline-none focus:ring-4 focus:ring-brand/40 ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
              <img src={img.src} alt={`${img.caption} — ${img.note}`} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${i === 0 ? 'h-full min-h-[340px] sm:min-h-[460px]' : 'h-52 sm:h-64 lg:h-72'}`} />
              {img.tag && (
                <span className="absolute left-3 top-3 rounded-full bg-brand-deep/70 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                  {img.tag}
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/30 to-transparent px-4 pb-3 pt-10 text-left">
                <span className="block text-sm font-extrabold text-white">{img.caption}</span>
                <span className="block text-[11px] font-semibold text-white/70">{img.note}</span>
              </span>
            </button>
          ))}
        </div>

        <h3 className="mt-12 text-center text-2xl font-extrabold tracking-tight">
          Follow Us on <span className="text-brand">Facebook</span>
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-600">
          Clinic updates, patient guidance and dental tips — straight from our official Facebook page.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facebookPosts.map((post) => (
            <a key={post.href} href={post.href} target="_blank" rel="noopener noreferrer"
              className="group rounded-3xl border border-brand-light bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1877F2] text-white">
                <SocialIcon name="facebook" size={20} />
              </span>
              <h4 className="mt-3.5 font-extrabold leading-snug">{post.title}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{post.desc}</p>
              <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-brand group-hover:gap-2.5 transition-all">
                See on Facebook <ArrowRight size={14} />
              </span>
            </a>
          ))}
        </div>
      </div>

      {current && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-brand-deep/90 p-4" role="dialog" aria-modal="true"
          aria-label={`Photo: ${current.caption}`} onClick={close}>
          <figure className="w-full max-w-5xl animate-fade-up" onClick={(e) => e.stopPropagation()}>
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-lift">
              <img src={current.src} alt={`${current.caption} (${current.note})`}
                className="max-h-[80vh] w-full object-cover" />
              <button type="button" onClick={close} aria-label="Close photo"
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-brand-deep/70 text-white transition hover:bg-brand-deep">
                <CloseIcon size={19} />
              </button>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-brand-deep/70 text-white transition hover:bg-brand">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-brand-deep/70 text-white transition hover:bg-brand">
                <ChevronRight size={20} />
              </button>
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-white">
              <span className="font-extrabold">{current.caption}</span>
              <span className="text-sm font-semibold text-white/70">
                {current.note} · {index + 1} / {galleryImages.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
