import React, { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CLINIC } from '../data/siteData';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Hair Problem / Transplant',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoBody = encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nConcern: ${form.category}\n\n${form.message}`
  );
  const mailtoHref = `mailto:${CLINIC.primaryEmail}?subject=${encodeURIComponent(
    `Consultation Inquiry - ${form.category}`
  )}&body=${mailtoBody}`;

  return (
    <div>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact & Consultation"
        description="Anyone can easily reach our centre in Gomti Nagar, Lucknow — well connected with all modes of transport. Submit an inquiry below or call our helplines directly."
        breadcrumb="Contact"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-sand bg-white p-7 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-ink">Clinic Details</h2>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-petrol">Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">
                    {CLINIC.addressLines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </p>
                  <a
                    href={CLINIC.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-terracotta hover:underline"
                  >
                    Open in Google Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-sand/80 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol-soft text-petrol">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1.5 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-petrol">Phone Numbers</p>
                  <p><span className="text-ink-muted">Hair Problem:</span> <a href={CLINIC.hairPhoneHref} className="font-semibold text-ink hover:text-terracotta">{CLINIC.hairPhone}</a></p>
                  <p><span className="text-ink-muted">Skin & Laser:</span> <a href={CLINIC.skinPhoneHref} className="font-semibold text-ink hover:text-terracotta">{CLINIC.skinPhone}</a></p>
                  <p><span className="text-ink-muted">Landline:</span> <a href={CLINIC.landlineHref} className="font-semibold text-ink hover:text-terracotta">{CLINIC.landline}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-sand/80 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="space-y-1 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-petrol">Email</p>
                  <p><a href={`mailto:${CLINIC.primaryEmail}`} className="font-medium text-ink hover:text-terracotta">{CLINIC.primaryEmail}</a></p>
                  <p><a href={`mailto:${CLINIC.doctorEmail}`} className="font-medium text-ink hover:text-terracotta">{CLINIC.doctorEmail}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-sand/80 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-petrol-soft text-petrol">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-petrol">Response Time</p>
                  <p className="mt-1 text-ink-muted">Online queries receive a response typically within 24 hours.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-sand bg-white p-7 sm:p-9 editorial-shadow">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Send an Online Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Specify whether your inquiry relates to hair, skin, laser, or cosmetic care.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-petrol/25 bg-petrol-soft p-7 text-center animate-fade-in">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-petrol" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    Inquiry Ready to Send
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                    Thank you, <strong>{form.name}</strong>. Because this site is a static frontend without a mail server, click below to dispatch your inquiry via email or call us directly for an immediate response.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white hover:bg-terracotta-dark"
                    >
                      <Mail className="h-4 w-4" /> Send via Email App
                    </a>
                    <a
                      href={CLINIC.hairPhoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-petrol bg-white px-5 py-2.5 text-sm font-semibold text-petrol hover:bg-cream"
                    >
                      <Phone className="h-4 w-4" /> Call {CLINIC.hairPhone}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full px-4 py-2.5 text-xs font-semibold text-ink-muted hover:text-ink"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink outline-none transition focus:border-petrol focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="phone"
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink outline-none transition focus:border-petrol focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink outline-none transition focus:border-petrol focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="category" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                        Concern Area
                      </label>
                      <select
                        id="category"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink outline-none transition focus:border-petrol focus:bg-white"
                      >
                        <option>Hair Problem / Transplant</option>
                        <option>FUE vs FUT Consultation</option>
                        <option>Skin Care / Dermatology</option>
                        <option>Laser Treatments</option>
                        <option>0% EMI / Cost Inquiry</option>
                        <option>Medical Tourism</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-ink">
                      Tell Us About Your Query *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Briefly describe your hair loss, skin concern, or preferred consultation date..."
                      className="mt-1.5 w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink outline-none transition focus:border-petrol focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow transition hover:bg-terracotta-dark sm:w-auto"
                  >
                    <Send className="h-4 w-4" /> Prepare Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
