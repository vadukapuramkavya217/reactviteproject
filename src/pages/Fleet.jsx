import { Gauge, Package, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fleet } from '../assets/siteData.js';
import SectionTitle from '../components/SectionTitle.jsx';

export default function Fleet() {
  return (
    <>
      <section className="page-hero">
        <div className="relative min-h-[300px] overflow-hidden pt-16 sm:min-h-[360px] sm:pt-20">
          <img
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=85"
            alt="Fleet on highway"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="container-wide relative px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-200">Fleet & transport</p>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Reliable Vehicles for Full Load and Cargo Movement
            </h1>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              [Truck, 'Dedicated Fleet'],
              [Gauge, 'Fast Dispatch'],
              [Package, 'Load Safety'],
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-md border border-line p-5 shadow-sm">
                <Icon className="text-roadRed" size={25} />
                <p className="mt-3 text-sm font-extrabold text-ink">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {fleet.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-md border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                <img src={item.image} alt={item.title} className="h-52 w-full object-cover sm:h-60" />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-roadRed">{item.meta}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
                  <Link to="/quote" className="btn-primary mt-6">Book Vehicle</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
