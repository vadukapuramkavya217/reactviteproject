import Hero from '../components/Hero.jsx';
import Testimonials from '../components/Testimonials.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { Link } from 'react-router-dom';
import { Award, BadgeCheck, Clock3, Headphones, MapPinned, Route, ShieldCheck, Truck } from 'lucide-react';
import { services } from '../assets/siteData.js';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="bg-white px-5 pb-12 sm:px-8 lg:px-12">
        <div className="container-wide overflow-hidden rounded-md border border-line bg-white shadow-card">
          <div className="grid items-center gap-6 p-5 md:grid-cols-[0.28fr_1fr] md:p-7">
            <div className="flex items-center gap-3 border-b border-line pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
              <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-roadRed text-xl font-extrabold text-roadRed">
                IBA
              </div>
              <div>
                <p className="text-lg font-extrabold text-ink">Approved</p>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">IBA operator</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [BadgeCheck, 'Certified operations'],
                [ShieldCheck, 'Safe transport'],
                [Truck, 'Reliable fleet'],
                [Headphones, '24/7 assistance'],
              ].map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-red-50 text-roadRed">
                    <Icon size={20} />
                  </span>
                  <p className="text-sm font-bold text-ink">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-[0.9fr_1fr]">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85"
              alt="Warehouse logistics team loading goods"
              className="h-[300px] w-full rounded-md object-cover shadow-card sm:h-[420px]"
            />
            <div className="absolute -bottom-5 right-4 rounded-md bg-roadRed p-4 text-white shadow-soft sm:-bottom-7 sm:right-5 sm:p-6">
              <p className="text-3xl font-extrabold sm:text-4xl">1998</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em]">Established</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">About us</p>
            <h2 className="section-title">Professional Road Transport and Logistics Company</h2>
            <p className="section-copy">
              Chetan Roadlines provides trusted transportation solutions for businesses that need timely movement, vehicle availability, and clear communication.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                [ShieldCheck, 'Safe Handling'],
                [Clock3, 'On-Time Delivery'],
                [Award, 'Experienced Team'],
              ].map(([Icon, label]) => (
                <div key={label} className="rounded-md border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card">
                  <Icon className="text-roadRed" size={28} />
                  <p className="mt-4 text-sm font-extrabold text-ink">{label}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary mt-8">Read More</Link>
          </div>
        </div>
      </section>
      <section className="section-pad bg-gray-50">
        <div className="container-wide">
          <div className="text-center">
            <p className="eyebrow">Our services</p>
            <h2 className="section-title mx-auto max-w-3xl">Comprehensive Logistics Solutions Designed to Meet Your Needs</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-[0.95fr_1fr]">
          <div className="overflow-hidden rounded-md shadow-card">
            <img
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85"
              alt="Transport truck"
              className="h-[280px] w-full object-cover sm:h-[360px]"
            />
          </div>
          <div>
            <p className="eyebrow">Reliable transportation</p>
            <h2 className="section-title">Delivering Trust Through Reliable Transportation Services</h2>
            <p className="section-copy">
              We provide transport support for full truck loads, containers, trailers, and over-dimensional consignments with dependable fleet coordination.
            </p>
            <Link to="/fleet" className="btn-primary mt-8">Explore Fleet</Link>
          </div>
        </div>
      </section>
      <WhyChooseUs />
      <Testimonials />
      <section className="section-pad bg-white">
        <div className="container-wide text-center">
          <p className="eyebrow">Process</p>
          <h2 className="section-title mx-auto max-w-3xl">Our Transportation Process</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Route, 'Request & route details'],
              [Truck, 'Vehicle placement'],
              [MapPinned, 'Transit coordination'],
              [BadgeCheck, 'Delivery confirmation'],
            ].map(([Icon, title], index) => (
              <div key={title} className="rounded-md border border-line bg-white p-6 text-left shadow-sm">
                <span className="text-xs font-extrabold text-roadRed">0{index + 1}</span>
                <Icon className="mt-4 text-roadRed" size={28} />
                <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">A clear operation flow keeps your shipment moving with fewer delays.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad bg-gray-50">
        <div className="container-wide grid items-center gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="eyebrow">Pan India support</p>
            <h2 className="section-title">Reliable Transporters to All Over Across India</h2>
            <p className="section-copy">
              We arrange vehicles for full loads, containers, and cargo movement across important commercial routes.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {['All India Network', 'Fleet Availability', 'On-time Delivery'].map((item) => (
                <div key={item} className="rounded-md border border-line bg-white p-5 shadow-sm">
                  <p className="text-sm font-extrabold text-ink">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1000&q=85"
            alt="Driver transport support"
            className="h-[280px] w-full rounded-md object-cover shadow-card sm:h-[380px]"
          />
        </div>
      </section>
      <section className="section-pad bg-white">
        <div className="container-wide rounded-md bg-roadRed px-6 py-10 text-center text-white shadow-soft sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">Need vehicle placement?</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-extrabold leading-tight sm:text-4xl">
            Share your pickup, destination, and cargo details.
          </h2>
          <Link to="/quote" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-md bg-white px-6 text-sm font-bold text-roadRed transition hover:-translate-y-0.5">
            Contact Operations
          </Link>
        </div>
      </section>
    </>
  );
}








