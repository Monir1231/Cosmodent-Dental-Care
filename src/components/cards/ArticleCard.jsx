import { Link } from 'react-router';
import { ArrowRight } from '../../assets/icons/icons.jsx';
export default function ArticleCard({ article }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-brand-light bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="overflow-hidden"><img src={article.image} alt={article.title} loading="lazy" decoding="async" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" /></div>
      <div className="p-5">
        <p className="text-[12px] font-extrabold uppercase tracking-widest text-brand">{article.tag}</p>
        <h3 className="mt-1.5 font-extrabold leading-snug">{article.title}</h3>
        <Link to={`/blog/${article.id}`} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-brand hover:gap-2.5 transition-all">Read More <ArrowRight size={14} /></Link>
      </div>
    </article>
  );
}
