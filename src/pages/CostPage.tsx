import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, CreditCard, Layers, MapPin, Scissors } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';

const GRAFT_GUIDE = [
  { area: 'Hairline / Temples', range: '800 – 1,500 grafts', note: 'Early receding hairline or temple refinement' },
  { area: 'Frontal + Mid-Scalp', range: '1,800 – 2,800 grafts', note: 'Moderate thinning across the front and top' },
  { area: 'Extensive Coverage', range: '3,000+ grafts', note: 'Advanced coverage tailored to donor availability' },
  { area: 'Beard / Mustache / Scar', range: 'Individualized', note: 'Determined after in-clinic or photo assessment' },
];

export const CostPage: React.FC = () => {
  const [technique, setTechnique] = useState<'FUE' | 'FUT'>('FUE');
  const [areaIdx, setAreaIdx] = useState(1);

  return (
    <div>
      <PageHeader
        eyebrow="Transparent Consultation"
        title="Hair Transplant Cost"
        description="Hair transplantation cost is not a fixed flat rate — it is tailored to your chosen technique, the number of grafts required, and the area of transplantation."
        breadcrumb="Hair Transplant Cost"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 3 Core Cost Factors */}
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Scissors,
              step: 'Factor 01',
              title: 'Chosen Technique (FUE vs. FUT)',
              desc: 'Whether you opt for stitch-less Follicular Unit Extraction (FUE), strip Follicular Unit Transplantation (FUT), FoEx, or Body Hair Transplant directly shapes the procedure plan.',
            },
            {
              icon: Layers,
              step: 'Factor 02',
              title: 'Number of Grafts Required',
              desc: 'Total cost scales with the number of follicular unit grafts needed to achieve natural, balanced density without over-harvesting your donor zone.',
            },
            {
              icon: MapPin,
              step: 'Factor 03',
              title: 'Specific Area of Transplantation',
              desc: 'Hairline restoration, crown coverage, beard/mustache filling, or scar camouflage each require different surgical precision and session planning.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-sand bg-white p-7 card-hover">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-petrol">{item.step}</span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Planning Helper (no fabricated prices) */}
        <div className="mt-12 rounded-3xl border border-sand bg-white p-6 sm:p-9 editorial-shadow">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-petrol">
                <Calculator className="h-3.5 w-3.5" /> Interactive Graft Guide
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                Prepare for Your Personalized Quote
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Select your preferred technique and target area to preview the typical graft discussion before requesting an exact quote from Dr. Ankit Kapoor’s team.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">1. Preferred Technique</p>
                <div className="mt-2 flex gap-3">
                  {(['FUE', 'FUT'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTechnique(t)}
                      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                        technique === t
                          ? 'bg-petrol text-white shadow'
                          : 'border border-sand bg-cream text-ink hover:border-petrol'
                      }`}
                    >
                      {t} {t === 'FUE' ? '(Stitch-less)' : '(Strip Method)'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">2. Area of Transplantation</p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {GRAFT_GUIDE.map((g, i) => (
                    <button
                      key={g.area}
                      type="button"
                      onClick={() => setAreaIdx(i)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        areaIdx === i
                          ? 'border-terracotta bg-terracotta-soft'
                          : 'border-sand bg-cream hover:border-terracotta/50'
                      }`}
                    >
                      <p className="text-sm font-semibold text-ink">{g.area}</p>
                      <p className="text-xs text-ink-muted">{g.note}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-petrol/20 bg-petrol-soft p-6 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-petrol">
                Your Consultation Summary
              </p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-petrol/15 pb-2">
                  <dt className="text-ink-muted">Technique</dt>
                  <dd className="font-semibold text-ink">{technique}</dd>
                </div>
                <div className="flex justify-between border-b border-petrol/15 pb-2">
                  <dt className="text-ink-muted">Target Area</dt>
                  <dd className="font-semibold text-ink">{GRAFT_GUIDE[areaIdx].area}</dd>
                </div>
                <div className="flex justify-between border-b border-petrol/15 pb-2">
                  <dt className="text-ink-muted">Typical Discussion</dt>
                  <dd className="font-semibold text-petrol">{GRAFT_GUIDE[areaIdx].range}</dd>
                </div>
                <div className="flex justify-between pb-1">
                  <dt className="text-ink-muted">EMI Option</dt>
                  <dd className="font-semibold text-terracotta">0% EMI Available</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                Exact pricing is confirmed after evaluating donor density and scalp condition in person or via online consultation.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
              >
                Request Exact Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/hair-transplant-emi"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-petrol hover:text-terracotta"
              >
                <CreditCard className="h-3.5 w-3.5" /> Explore 0% EMI options
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner title="Get a transparent, individualized estimate within 24 hours" />
    </div>
  );
};
