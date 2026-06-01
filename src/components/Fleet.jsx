import { ArrowRight, Gauge, Package, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fleet } from '../assets/siteData.js';

export default function Fleet({ compact = false }) {
  return (
    <section id="fleet" className="section-pad bg-white">
      <div className="container-wide">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Fleet & transport</p>
            <h2 className="section-title">Right vehicle for the route, load, and timeline</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              [Truck, 'Dedicated Fleet'],
              [Gauge, 'Fast Dispatch'],
              [Package, 'Load Safety'],
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-md border border-line p-4">
                <Icon className="text-roadRed" size={25} />
                <p className="mt-3 text-sm font-extrabold text-ink">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {fleet.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-md border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
              <img src={item.image} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-roadRed">{item.meta}</p>
                <h3 className="mt-2 text-xl font-extrabold text-ink">{item.title}</h3>
                {!compact && <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>}
                <Link to="/quote" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-roadRed">
                  Book Vehicle <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
