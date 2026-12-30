import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { Lightbox } from '../components/Lightbox';
import { PROCEDURES_PARAGRAPHS } from '../data/siteData';

export const ProceduresPage: React.FC = () => {
  const [zoom, setZoom] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="Hair Restoration"
        title="Hair Transplant Procedures"
        description="Follicular Unit Extraction (FUE), Follicular Unit Transplantation (FUT), stitch-less FoEx, Body Hair Transplant, and supportive regenerative care."
        breadcrumb="Hair Transplant Procedures"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-8">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Surgical Precision Designed Around Natural Density
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-ink-muted">
              {PROCEDURES_PARAGRAPHS.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid gap-5 pt-4 sm:grid-cols-2">
              <Link
                to="/fue"
                className="group rounded-2xl border border-sand bg-white p-6 card-hover"
              >
                <span className="rounded-full bg-terracotta-soft px-3 py-1 text-xs font-semibold text-terracotta">
                  Stitch-Less
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-terracotta">
                  FUE Hair Transplantation
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Individual follicle extraction using 0.6mm–1.25mm micro-punches with no stitches, tiny punctate marks, and ~7-day recovery.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta">
                  Learn about FUE <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                to="/fut"
                className="group rounded-2xl border border-sand bg-white p-6 card-hover"
              >
                <span className="rounded-full bg-petrol-soft px-3 py-1 text-xs font-semibold text-petrol">
                  Strip Technique
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-petrol">
                  FUT Hair Transplantation
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  Linear donor strip carefully dissected under a stereo-microscope for high graft yield across larger balding areas in one session.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol">
                  Learn about FUT <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => setZoom(true)}
              className="group block w-full rounded-3xl border border-sand bg-white p-3 text-left"
            >
              <img
                src="/images/procedure0.jpg"
                alt="Follicular unit micro grafting before and after"
                className="w-full rounded-2xl object-cover"
              />
              <span className="mt-2.5 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted group-hover:text-terracotta">
                <ZoomIn className="h-3.5 w-3.5" /> Enlarge Before & After
              </span>
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-sand bg-white">
          <div className="border-b border-sand bg-cream-dark/60 px-6 py-5">
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              FUE vs. FUT at a Glance
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-sand bg-cream text-xs font-semibold uppercase tracking-wider text-petrol">
                <tr>
                  <th className="px-6 py-4">Feature</th>
                  <th className="px-6 py-4">FUE (Follicular Unit Extraction)</th>
                  <th className="px-6 py-4">FUT (Strip Technique)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/80 text-ink-muted">
                <tr>
                  <td className="px-6 py-4 font-semibold text-ink">Extraction Method</td>
                  <td className="px-6 py-4">Individual follicles via 0.6mm–1.25mm micro-punches</td>
                  <td className="px-6 py-4">Thin donor strip dissected under stereo-microscope</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-ink">Stitches / Sutures</td>
                  <td className="px-6 py-4">None (stitch-less)</td>
                  <td className="px-6 py-4">Linear closure of donor area</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-ink">Donor Scarring</td>
                  <td className="px-6 py-4">Tiny punctate marks easily concealed by short hair</td>
                  <td className="px-6 py-4">Thin linear scar hidden beneath longer hair</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-ink">Best Suited For</td>
                  <td className="px-6 py-4">Patients preferring shorter hairstyles & swift recovery</td>
                  <td className="px-6 py-4">Larger bald areas needing high graft yield in one session</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-ink">Implantation & Anesthesia</td>
                  <td className="px-6 py-4">Local anesthesia, micro-blade recipient placement</td>
                  <td className="px-6 py-4">Local anesthesia, follicular unit micro-grafting</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Additional Options */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Stitch-less FoEx & Body Hair',
              desc: 'Planned for suitable candidates requiring additional donor coverage beyond the scalp donor zone.',
            },
            {
              title: 'PRF (Plasmo Lifting)',
              desc: 'Specialized patented regenerative therapy used to support hair thinning in both men and women.',
            },
            {
              title: 'Theradome LH80 Pro',
              desc: 'Non-surgical laser helmet therapy to strengthen existing hair alongside clinical management.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-sand bg-white p-6">
              <Sparkles className="h-5 w-5 text-terracotta" />
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-petrol/20 bg-petrol-soft p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
            <p className="text-sm text-ink">
              Wondering how many grafts you need or about <strong>0% EMI</strong>? Check our cost guide or talk to our team.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/cost" className="rounded-full bg-petrol px-5 py-2 text-xs font-semibold text-white hover:bg-petrol-dark">
              Cost Factors
            </Link>
            <Link to="/hair-transplant-emi" className="rounded-full border border-petrol px-5 py-2 text-xs font-semibold text-petrol hover:bg-white">
              0% EMI
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
      <Lightbox
        src={zoom ? '/images/procedure0.jpg' : null}
        alt="Follicular unit micro grafting before and after"
        caption="Hair transplant procedure and Before & After comparison at The Sparsh Klinic."
        onClose={() => setZoom(false)}
      />
    </div>
  );
};
