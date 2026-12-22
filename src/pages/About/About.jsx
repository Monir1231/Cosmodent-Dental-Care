import PageHero from "../../components/common/PageHero.jsx";
import AboutSection from "../../components/common/About.jsx";
import Doctor from "../../components/common/Doctor.jsx";
import Gallery from "../../components/common/Gallery.jsx";
import { missionVision } from "../../constants/site.js";
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Preventing Problems, Preserving Smiles"
        sub="Cosmodent Dental Care, Dhanmondi — led by Prof. Dr. Haider Ali Khan."
      />
      <AboutSection />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-4 sm:px-6 md:grid-cols-2">
        {missionVision.map((m) => (
          <article key={m.title} className="rounded-3xl border border-brand-light bg-white p-7 shadow-card">
            <h2 className="text-2xl font-extrabold tracking-tight">{m.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{m.text}</p>
          </article>
        ))}
      </section>

      <Gallery />
    </>
  );
}
