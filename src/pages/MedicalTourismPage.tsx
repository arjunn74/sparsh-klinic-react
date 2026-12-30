import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, HeartHandshake, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CLINIC } from '../data/siteData';

export const MedicalTourismPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Global Patient Care"
        title="Medical Tourism in Lucknow"
        description="Welcoming patients from the USA, Canada, UK, Gulf Countries, and across India with world-class hair transplant and aesthetic care at the best possible price."
        breadcrumb="Medical Tourism"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Quality Work, Warm Hospitality & Post-Surgery Care
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              At The Sparsh Klinic, we provide world-class treatment at the best possible price to patients coming to us from all corners of the world. Many patients visit us from the <strong>USA, Canada, UK, and Gulf Countries</strong>, including patients such as Mohammad Anwar from Dubai, UAE.
            </p>
            <p className="text-base leading-relaxed text-ink-muted">
              We have earned a high reputation for being a center known for the quality of surgical work alongside warm hospitality and attentive care during surgery and throughout post-surgery recovery. Located in Gomti Nagar — the most developed and upscale area of Lucknow — our clinic is well connected with all modes of transport.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Globe2, title: 'Global Patient Base', desc: 'Experienced welcoming guests from North America, Europe, and the Middle East.' },
                { icon: ShieldCheck, title: 'Modern Infrastructure', desc: 'Clean, hygienic clinical environment and well-equipped operation theater.' },
                { icon: HeartHandshake, title: 'Attentive Hospitality', desc: 'Dedicated care before, during, and after your procedure.' },
                { icon: MapPin, title: 'Prime Gomti Nagar Location', desc: 'Easy access near Patrakar Puram Crossing, Lucknow.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-sand bg-white p-5">
                  <item.icon className="h-5 w-5 text-terracotta" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl border border-sand bg-white p-6 sm:p-8 lg:col-span-5 editorial-shadow">
            <h3 className="font-display text-xl font-semibold text-ink">
              Plan Your Visit from Abroad
            </h3>
            <ol className="mt-5 space-y-4 text-sm text-ink-muted">
              {[
                ['Send an Online Inquiry', 'Share your hair or skin concerns via our contact form or email. Our team responds within 24 hours.'],
                ['Receive Procedure Guidance', 'Discuss FUE vs. FUT, estimated graft count, and expected stay duration (typically ~7 days recovery for FUE).'],
                ['Schedule & Travel to Lucknow', 'Arrive at our Gomti Nagar centre — well connected by air, rail, and road.'],
                ['Procedure & Ongoing Follow-up', 'Receive personalized surgical care and post-op guidance even after returning home.'],
              ].map(([title, desc]) => (
                <li key={title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
                  <div>
                    <p className="font-semibold text-ink">{title}</p>
                    <p className="mt-0.5">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 space-y-2.5 border-t border-sand pt-5 text-sm">
              <a
                href={`mailto:${CLINIC.doctorEmail}`}
                className="flex items-center gap-2 font-medium text-petrol hover:text-terracotta"
              >
                <Mail className="h-4 w-4" /> {CLINIC.doctorEmail}
              </a>
              <Link
                to="/contact"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark"
              >
                Start International Inquiry <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
};
