export default function PageHero({ eyebrow, title, sub }) {
  return (
    <section className="bg-gradient-to-b from-brand-light via-brand-soft to-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <p className="text-sm font-extrabold uppercase tracking-widest text-brand">{eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {sub && <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600">{sub}</p>}
      </div>
    </section>
  );
}
