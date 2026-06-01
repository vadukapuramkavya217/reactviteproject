import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="eyebrow">Contact us</p>
          <h2 className="section-title">Get a transport quote for your next shipment</h2>
          <p className="section-copy">
            Share your route, cargo type, and expected dispatch date. Our operations desk will respond with suitable vehicle options.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              [Phone, '+91 94144 02647'],
              [Mail, 'info@chetanroadlines.com'],
              [MapPin, 'Sansar Chandra Road, Jaipur, Rajasthan'],
            ].map(([Icon, value]) => (
              <div key={value} className="flex items-center gap-4 rounded-md border border-line bg-gray-50 p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-red-50 text-roadRed">
                  <Icon size={21} />
                </span>
                <span className="text-sm font-bold text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="rounded-md border border-line bg-white p-5 shadow-card sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className="field" required placeholder="Full name" />
            <input className="field" required placeholder="Phone number" type="tel" />
            <input className="field sm:col-span-2" required placeholder="Email address" type="email" />
            <input className="field" placeholder="Pickup city" />
            <input className="field" placeholder="Delivery city" />
            <select className="field sm:col-span-2" defaultValue="">
              <option value="" disabled>Cargo type</option>
              <option>Full truck load</option>
              <option>Part load</option>
              <option>Container movement</option>
              <option>Heavy cargo</option>
            </select>
            <textarea
              className="min-h-32 w-full rounded-md border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-gray-400 focus:border-roadRed focus:ring-4 focus:ring-roadRed/10 sm:col-span-2"
              placeholder="Shipment details"
            />
          </div>
          <button className="btn-primary mt-5 w-full" type="submit">Submit Enquiry</button>
          {sent && (
            <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-roadRed">
              Thank you. Your enquiry has been recorded.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
