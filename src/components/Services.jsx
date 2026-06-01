import { services } from '../assets/siteData.js';
import SectionTitle from './SectionTitle.jsx';
import ServiceCard from './ServiceCard.jsx';

export default function Services() {
  return (
    <section id="services" className="section-pad bg-gray-50">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionTitle eyebrow="Our services" title="Transport services for every shipment size" />
          <p className="section-copy lg:max-w-md">
            From daily trade cargo to dedicated project movement, our dispatch team keeps every trip coordinated.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>
  );
}
