import { Mail, MapPin, Phone } from 'lucide-react';
import { address, email, phone } from '../assets/siteData.js';
import QuoteForm from '../components/QuoteForm.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container-wide px-5 pb-12 pt-24 sm:px-8 sm:pb-14 sm:pt-32 lg:px-12 lg:pb-20">
          <SectionTitle
            eyebrow="Contact us"
            title="Contact Us for Transportation Enquiry"
            copy="Share pickup, destination, cargo type, and dispatch date. Our operations team will respond with suitable vehicle options."
            align="center"
          />
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-wide grid gap-10 lg:grid-cols-[0.85fr_1fr]">
          <div>
            <div className="grid gap-4">
              {[
                [Phone, phone, `tel:${phone.replace(/\s/g, '')}`],
                [Mail, email, `mailto:${email}`],
                [MapPin, address, null],
              ].map(([Icon, value, href]) => {
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-red-50 text-roadRed">
                      <Icon size={21} />
                    </span>
                    <span className="text-sm font-bold text-ink">{value}</span>
                  </>
                );

                return href ? (
                  <a key={value} href={href} className="flex items-center gap-4 rounded-md border border-line bg-gray-50 p-4 transition hover:border-roadRed">
                    {content}
                  </a>
                ) : (
                  <div key={value} className="flex items-center gap-4 rounded-md border border-line bg-gray-50 p-4">
                    {content}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 overflow-hidden rounded-md border border-line shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1485575301924-6891ef935dcd?auto=format&fit=crop&w=1000&q=85"
                alt="Road transport map planning"
                className="h-56 w-full object-cover sm:h-72"
              />
            </div>
          </div>

          <QuoteForm title="Connect With Us" />
        </div>
      </section>

      <section className="bg-white px-5 pb-16 sm:px-8 lg:px-12">
        <div className="container-wide rounded-md border border-red-100 bg-red-50 p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-roadRed">For direct transport enquiry, call {phone} or submit the form above.</p>
        </div>
      </section>
    </>
  );
}
