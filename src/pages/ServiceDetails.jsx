import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { services } from '../assets/siteData.js';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const Icon = service.icon;

  return (
    <>
      <section className="page-hero">
        <div className="container-wide grid gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-32 lg:grid-cols-[0.9fr_1fr] lg:px-12 lg:pb-20">
          <div className="self-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-roadRed">
              <ArrowLeft size={17} /> Back to Services
            </Link>
            <p className="eyebrow mt-8">{service.eyebrow}</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-5xl">{service.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">{service.details}</p>
            <Link to="/quote" className="btn-primary mt-8">Book This Service</Link>
          </div>
          <img src={service.image} alt={service.title} className="h-[280px] w-full rounded-md object-cover shadow-card sm:h-[380px]" />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid gap-8 lg:grid-cols-[0.55fr_1fr]">
          <div className="rounded-md bg-ink p-8 text-white">
            <Icon className="text-red-300" size={36} />
            <h2 className="mt-5 text-3xl font-extrabold">Service coverage</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Structured movement support with route coordination, documentation, and delivery communication.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Vehicle selection', 'Pickup coordination', 'Transit updates', 'Delivery confirmation'].map((item) => (
              <div key={item} className="flex gap-3 rounded-md border border-line p-5">
                <CheckCircle2 className="shrink-0 text-roadRed" size={22} />
                <div>
                  <h3 className="font-extrabold text-ink">{item}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">Aligned with cargo type, route, and expected delivery window.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
