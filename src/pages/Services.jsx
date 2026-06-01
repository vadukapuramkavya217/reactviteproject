import { Link } from 'react-router-dom';
import { BadgeCheck, ClipboardList, MapPinned, Truck } from 'lucide-react';
import { services } from '../assets/siteData.js';
import SectionTitle from '../components/SectionTitle.jsx';

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="relative min-h-[300px] overflow-hidden pt-16 sm:min-h-[360px] sm:pt-20">
          <img
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=85"
            alt="Truck services"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/70" />
          <div className="container-wide relative px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-200">Our services</p>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Transport Services That Keep Your Business Moving
            </h1>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide">
          <SectionTitle
            eyebrow="Service details"
            title="Comprehensive Logistics Solutions Designed to Meet Your Needs"
            align="center"
          />
          <div className="mt-12 grid gap-8">
            {services.map((service, index) => (
              <div key={service.slug} className={`grid items-center gap-6 sm:gap-8 ${index % 2 ? 'lg:grid-cols-[1fr_0.75fr]' : 'lg:grid-cols-[0.75fr_1fr]'}`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className={`${index % 2 ? 'lg:order-2' : ''} h-52 w-full rounded-md object-cover shadow-card sm:h-64`}
                />
                <div className="rounded-md border border-line bg-white p-6 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-roadRed">{service.eyebrow}</p>
                  <h2 className="mt-3 text-2xl font-extrabold text-ink">{service.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{service.details}</p>
                  <Link to={`/services/${service.slug}`} className="btn-primary mt-6">Read More</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid items-center gap-8 rounded-md border border-line p-6 shadow-card lg:grid-cols-[1fr_0.45fr] lg:p-10">
          <div>
            <p className="eyebrow">Need help choosing?</p>
            <h2 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">Tell us the cargo and route. We will suggest the right vehicle.</h2>
          </div>
          <Link to="/quote" className="btn-primary justify-self-start lg:justify-self-end">Get A Quote</Link>
        </div>
      </section>

      <section className="section-pad bg-gray-50">
        <div className="container-wide">
          <SectionTitle eyebrow="Process" title="Our Transportation Process" align="center" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [ClipboardList, 'Share load details'],
              [Truck, 'Vehicle placement'],
              [MapPinned, 'Route coordination'],
              [BadgeCheck, 'Proof of delivery'],
            ].map(([Icon, title], index) => (
              <div key={title} className="rounded-md border border-line bg-white p-6 shadow-sm">
                <p className="text-xs font-extrabold text-roadRed">0{index + 1}</p>
                <Icon className="mt-4 text-roadRed" size={28} />
                <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">Simple, organized coordination from enquiry to completed delivery.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-12">
        <div className="container-wide grid items-center gap-6 rounded-md bg-roadRed p-6 text-white shadow-soft lg:grid-cols-[1fr_auto] lg:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/75">Get transport support</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Looking for reliable transport and logistics services?</h2>
          </div>
          <Link to="/quote" className="inline-flex min-h-12 items-center justify-center rounded-md bg-white px-6 text-sm font-bold text-roadRed transition hover:-translate-y-0.5">
            Get A Quote
          </Link>
        </div>
      </section>
    </>
  );
}
