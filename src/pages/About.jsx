import { Award, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle.jsx';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="relative min-h-[300px] overflow-hidden pt-16 sm:min-h-[360px] sm:pt-20">
          <img
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=85"
            alt="Truck fleet on highway"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="container-wide relative px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-200"></p>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Moving businesses with trust & precision
              Delivering excellence since 1998 a nationwide network of high-realibility logistics solutions.
            </h1>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">Professional Road Transport and Logistics Company</h2>
            <p className="section-copy">
              Chetan Roadlines is a trusted transport company offering full load, container, trailer, and project cargo movement through reliable route and fleet coordination.
            </p>
            <Link to="/quote" className="btn-primary mt-8">Request Quote</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [ShieldCheck, 'Verified vehicle placement'],
              [Clock3, 'Route-wise delivery focus'],
              [Award, 'Experienced operations desk'],
              [CheckCircle2, 'Clear pickup to delivery updates'],
            ].map(([Icon, title]) => (
              <div key={title} className="rounded-md border border-line p-6 shadow-sm">
                <Icon className="text-roadRed" size={28} />
                <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">A disciplined process keeps each consignment aligned with its expected route and timeline.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-12">
        <div className="container-wide grid gap-4 rounded-md border border-line bg-white p-5 shadow-card sm:grid-cols-4">
          {[
            ['25+', 'Years Experience'],
            ['500+', 'Transport Partners'],
            ['100+', 'Service Locations'],
            ['24/7', 'Customer Support'],
          ].map(([value, label]) => (
            <div key={label} className="border-l-4 border-roadRed bg-gray-50 px-5 py-4">
              <p className="text-3xl font-extrabold text-ink">{value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-gray-50">
        <div className="container-wide">
          <SectionTitle
            eyebrow="Why us"
            title="Moving Goods Managing Operations"
            copy="From enquiry to delivery, our team keeps documents, vehicle details, route updates, and cargo handling aligned."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {['Transparent communication', 'Trusted fleet network', 'Experienced transport team'].map((item) => (
              <div key={item} className="rounded-md border border-line bg-white p-6 shadow-sm">
                <h3 className="text-lg font-extrabold text-ink">{item}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">A practical operating style built for day-to-day cargo requirements.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=85"
            alt="Logistics operation"
            className="h-[260px] w-full rounded-md object-cover shadow-card sm:h-[340px]"
          />
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="eyebrow">Operations</p>
            <h2 className="section-title">Logistics and Dependable Transport You Need</h2>
            <p className="section-copy mx-auto">
              Practical route planning, quick vehicle placement, and reliable communication keep each shipment moving with confidence.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
