import { Quote, Star } from 'lucide-react';

const reviews = [
  ['Consistent vehicle placement and good communication from booking to unloading.', 'Amit Sharma', 'Manufacturing Client'],
  ['Their team understands urgent dispatches and keeps status updates simple.', 'Neha Mehta', 'Trading Company'],
  ['Reliable road transport partner for our recurring full truck load movement.', 'Ravi Jain', 'Operations Head'],
];

export default function Testimonials() {
  return (
    <section className="section-pad bg-gray-50">
      <div className="container-wide">
        <div className="text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="section-title mx-auto max-w-3xl">Trusted by businesses for daily cargo movement</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map(([text, name, role]) => (
            <article key={name} className="rounded-md border border-line bg-white p-6 shadow-sm">
              <Quote className="text-roadRed" size={30} />
              <div className="mt-5 flex gap-1 text-roadRed">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-muted">"{text}"</p>
              <div className="mt-6 border-t border-line pt-5">
                <p className="font-extrabold text-ink">{name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
