import { Headphones, MapPinned, ReceiptText, TimerReset } from 'lucide-react';
import { Link } from 'react-router-dom';

const reasons = [
  [TimerReset, 'Time-bound movement', 'Route plans and dispatch checks keep deliveries moving on schedule.'],
  [Headphones, 'Responsive support', 'Operations contacts stay available for status updates and coordination.'],
  [ReceiptText, 'Clear documentation', 'Shipment papers, vehicle details, and delivery records stay organized.'],
  [MapPinned, 'Regional expertise', 'Practical knowledge of highways, hubs, loading points, and transit routes.'],
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-ink text-white">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.75fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow text-red-300">Why choose us</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Practical logistics support that keeps businesses moving
          </h2>
          <p className="mt-5 text-base leading-7 text-white/70">
            Every shipment is handled with clear route coordination, verified vehicle placement, and timely communication from pickup to delivery.
          </p>
          <Link to="/quote" className="btn-primary mt-8">Start Shipment</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map(([Icon, title, text]) => (
            <div key={title} className="rounded-md border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:bg-white/[0.08]">
              <Icon className="text-red-300" size={30} />
              <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
