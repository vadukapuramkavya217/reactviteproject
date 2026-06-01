import { useState } from 'react';

export default function QuoteForm({ title = 'Transportation Enquiry' }) {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="rounded-md border border-line bg-white p-5 shadow-card sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-roadRed">Get A Quote</p>
      <h2 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">{title}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
  );
}
