import { Link, useParams } from "react-router";
import PageHero from "../../components/common/PageHero.jsx";
import { articles } from "../../constants/site.js";
import { ArrowRight } from "../../assets/icons/icons.jsx";
export default function BlogDetails() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);
  if (!article)
    return (
      <>
        <PageHero
          eyebrow="Blog"
          title="Article Not Found"
          sub="We could not find that article."
        />
        <div className="pb-16 text-center">
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </>
    );
  return (
    <>
      <PageHero eyebrow={article.tag} title={article.title} />
      <article className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <img
          src={article.image}
          alt={article.title}
          className="h-72 w-full rounded-3xl object-cover shadow-card"
        />
        <p className="mt-7 text-lg leading-relaxed text-slate-600">
          {article.body}
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          Have a question about your teeth? Message Cosmodent Dental Care on
          WhatsApp, or book a check-up — open Sat – Thu 10:00 AM – 9:00 PM in
          Dhanmondi.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/appointment" className="btn-primary">
            Book a Check-up <ArrowRight size={15} />
          </Link>
          <Link to="/blog" className="btn-outline">
            All Articles
          </Link>
        </div>
      </article>
    </>
  );
}
