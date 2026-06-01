import { ArrowRight, CheckCircle2, MapPin, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroImage =
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1100&q=85';

export default function Hero() {
  return (
    <section id="home" className="relative bg-white pt-20 sm:pt-28 lg:pt-32">
      <div className="absolute inset-0 bg-hero-grid bg-[length:42px_42px] opacity-70" />
      <div className="container-wide relative grid items-center gap-10 px-5 pb-12 pt-8 sm:px-8 sm:pb-16 lg:grid-cols-[1fr_0.92fr] lg:px-12 lg:pb-24">
        <div className="max-w-2xl animate-fadeUp">
          <p className="eyebrow">Transport & logistics company</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Drive Your Industry Forward by Partnering With Chetan Roadlines
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
            Chetan Roadlines delivers dependable transportation solutions with a trusted fleet network, experienced operations, and all India service support.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/quote" className="btn-primary">
              Get A Quote <ArrowRight size={18} />
            </Link>
            <Link to="/services" className="btn-ghost">
              More About Us
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['10k+', 'Goods Delivered'],
              ['500+', 'Transport Partners'],
              ['100+', 'Cities Covered'],
            ].map(([value, label]) => (
              <div key={label} className="border-l-4 border-roadRed bg-white px-4 py-3 shadow-sm">
                <div className="text-2xl font-extrabold text-ink">{value}</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fadeUp [animation-delay:.12s]">
          <div className="overflow-hidden rounded-md shadow-card">
            <img src={heroImage} alt="Red cargo truck on a highway" className="h-[280px] w-full object-cover sm:h-[460px]" />
          </div>
          <div className="mt-4 rounded-md bg-white p-4 shadow-card sm:absolute sm:-bottom-6 sm:left-8 sm:mt-0 sm:w-80">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-red-50 text-roadRed">
                <Truck size={23} />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">Reliable Fleet Network</p>
                <p className="mt-1 text-xs leading-5 text-muted">Vehicle placement and dispatch updates.</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold text-muted">
              <span className="flex items-center gap-2"><CheckCircle2 size={15} className="text-roadRed" /> Verified Fleet</span>
              <span className="flex items-center gap-2"><MapPin size={15} className="text-roadRed" /> Pan India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
