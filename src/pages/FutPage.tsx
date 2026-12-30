import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Microscope, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';

export const FutPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Strip Technique · High Graft Yield"
        title="FUT Hair Transplantation"
        description="Follicular Unit Transplantation (Strip Technique) efficiently harvests a high volume of grafts dissected under a stereo-microscope — ideal for larger balding areas."
        breadcrumb="FUT Hair Transplantation"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Proven Efficiency for Extensive Coverage
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Also known as the strip technique or Follicular Unit Micro grafting, FUT involves harvesting a thin, linear strip of scalp tissue from the permanent donor zone at the back of the head. Our trained team then meticulously dissects that strip under a stereo-microscope into individual follicular units before implanting them seamlessly into the recipient area.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Microscope, label: 'Dissection', value: 'Stereo-Microscope' },
                { icon: Layers, label: 'Best For', value: 'Larger Bald Areas' },
                { icon: Users, label: 'Graft Volume', value: 'High Single-Session Yield' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-sand bg-white p-5">
                  <s.icon className="h-5 w-5 text-petrol" />
                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-ink-muted">{s.label}</p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-sand bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">How the FUT Process Works</h3>
              <ul className="mt-5 space-y-4">
                {[
                  ['Linear Donor Harvest', 'A thin strip of healthy, DHT-resistant hair-bearing tissue is harvested from the back of the scalp under local anesthesia.'],
                  ['Stereo-Microscopic Dissection', 'Trained technicians carefully isolate natural follicular units under stereo-microscopes to preserve follicle integrity.'],
                  ['Natural Placement', 'Follicular micro grafts are placed into thinning or bald zones — including between existing hair without damaging adjacent roots.'],
                  ['Gradual Natural Maturation', 'Transplanted follicles settle naturally and typically start showing new hair growth around 3 months post-procedure.'],
                ].map(([title, desc]) => (
                  <li key={title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-petrol" />
                    <div>
                      <p className="font-semibold text-ink">{title}</p>
                      <p className="text-sm text-ink-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-sand bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-ink">Why Choose FUT?</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                {[
                  'Highly efficient for larger balding patches in a single session',
                  'Typically yields a high volume of healthy grafts',
                  'Stereo-microscopic preparation supports consistent survival',
                  'Well-established global standard practiced alongside FUE',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-sand bg-terracotta-soft p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">Compare</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">Prefer Stitch-Less FUE?</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Discover our minimally invasive FUE technique ideal for shorter hairstyles.
              </p>
              <Link
                to="/fue"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
              >
                View FUE details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner title="Not sure whether FUE or FUT fits you best?" />
    </div>
  );
};
