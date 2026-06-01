import { Mail, MapPin, Phone } from 'lucide-react';
import { address, email, phone } from '../assets/siteData.js';
import QuoteForm from '../components/QuoteForm.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

export default function Quote() {
  return (
    <>
      <section className="page-hero">
        <div className="container-wide px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-32 lg:px-12 lg:pb-20">
          <SectionTitle
            eyebrow="Get quote"
            title="Request a Transportation Quote"
            copy="Send your shipment details and our team will respond with vehicle availability and route support."
            align="center"
          />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.75fr_1fr]">
          <div className="rounded-md bg-ink p-6 text-white shadow-card sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-200">Chetan Roadlines</p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Fast Vehicle Placement Assistance</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">
              Keep pickup city, destination, cargo weight, material type, and expected dispatch date ready for a faster quote.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-white/75">
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex gap-3 hover:text-white"><Phone size={18} className="text-roadRed" /> {phone}</a>
              <a href={`mailto:${email}`} className="flex gap-3 hover:text-white"><Mail size={18} className="text-roadRed" /> {email}</a>
              <p className="flex gap-3"><MapPin size={18} className="shrink-0 text-roadRed" /> {address}</p>
            </div>
          </div>
          <QuoteForm title="Share Load Details" />
        </div>
      </section>
    </>
  );
}
