import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <article className="group overflow-hidden rounded-md border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:border-roadRed/30 hover:shadow-card">
      <div className="relative">
        <img src={service.image} alt={service.title} className="h-48 w-full object-cover" />
        <Link
          to={`/services/${service.slug}`}
          className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-roadRed text-white shadow-soft transition group-hover:bg-roadRedDark"
          aria-label={`View ${service.title}`}
        >
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-ink">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
      </div>
    </article>
  );
}
