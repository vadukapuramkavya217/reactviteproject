import { Award, Clock3, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const aboutImage =
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85';

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-[0.9fr_1fr]">
        <div className="relative">
          <img src={aboutImage} alt="Warehouse logistics team loading goods" className="h-[420px] w-full rounded-md object-cover shadow-card" />
          <div className="absolute -bottom-7 right-5 rounded-md bg-roadRed p-6 text-white shadow-soft">
            <p className="text-4xl font-extrabold">1998</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em]">Established</p>
          </div>
        </div>
        <div>
          <p className="eyebrow">About us</p>
          <h2 className="section-title">Built for dependable cargo movement</h2>
          <p className="section-copy">
            Chetan Roadlines brings practical route knowledge, responsive operations, and disciplined fleet management to every consignment.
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
          <Link to="/quote" className="btn-primary mt-8">Speak to Operations</Link>
        </div>
      </div>
    </section>
  );
}
