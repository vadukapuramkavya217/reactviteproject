import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const footerLinks = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Contact', '/contact'],
  ['Get Quote', '/quote'],
];

const serviceLinks = [
  ['Full Truck Load', '/services/full-truck-load'],
  ['Part Load Services', '/services/part-load-cargo'],
  ['Container Transport', '/services/heavy-transport'],
  ['Trailer Transport', '/services/route-planning'],
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-roadRed bg-night text-white">
      <div className="container-wide grid gap-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.15fr_0.65fr_0.95fr_0.9fr] lg:px-12">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-roadRed text-lg font-extrabold">CR</span>
            <span>
              <span className="block text-lg font-extrabold">Chetan Roadlines</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                Transport & Logistics
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
            Chetan Roadlines provides dependable road transport, logistics, and fleet coordination services across India.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Linkedin].map((Icon, index) => (
              <Link
                key={index}
                to="/"
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-white/70 transition hover:bg-roadRed hover:text-white"
              >
                <Icon size={18} />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em]">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {footerLinks.map(([label, to]) => (
              <Link key={label} to={to} className="text-sm text-white/65 transition hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em]">Transport Services</h3>
          <div className="mt-5 grid gap-3">
            {serviceLinks.map(([label, to]) => (
              <Link key={label} to={to} className="text-sm text-white/65 transition hover:text-white">
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em]">Contact Us</h3>
          <div className="mt-5 grid gap-4 text-sm text-white/65">
            <a href="tel:+919414402647" className="flex gap-3 hover:text-white"><Phone size={18} className="text-roadRed" /> +91 94144 02647</a>
            <a href="mailto:info@chetanroadlines.com" className="flex gap-3 hover:text-white"><Mail size={18} className="text-roadRed" /> info@chetanroadlines.com</a>
            <p className="flex gap-3"><MapPin size={18} className="shrink-0 text-roadRed" /> Sansar Chandra Road, Jaipur, Rajasthan</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs font-semibold uppercase tracking-wider text-white/45">
        Copyright 2026 Chetan Roadlines. All rights reserved.
      </div>
    </footer>
  );
}
