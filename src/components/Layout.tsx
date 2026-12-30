import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Facebook,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { CLINIC } from '../data/siteData';

const DROPDOWNS = {
  procedures: {
    label: 'Hair Transplant',
    items: [
      { label: 'All Procedures', to: '/procedures', desc: 'FUT, FUE, FoEx & Body Hair' },
      { label: 'FUE Hair Transplant', to: '/fue', desc: 'Stitch-less micro-punch method' },
      { label: 'FUT (Strip) Method', to: '/fut', desc: 'High-yield follicular dissection' },
      { label: 'Hair Transplant Cost', to: '/cost', desc: 'Factors affecting your quote' },
      { label: '0% EMI Options', to: '/hair-transplant-emi', desc: 'Flexible monthly payments' },
      { label: 'Result Gallery', to: '/result', desc: 'Before & after transformations' },
      { label: 'Video Gallery', to: '/videogallery', desc: 'Patient & clinic videos' },
    ],
  },
  skin: {
    label: 'Skin & Laser',
    items: [
      { label: 'Laser Treatments', to: '/laser', desc: 'Carbon Peel, Q-Switched, mnRF & more' },
      { label: 'Skin Care', to: '/skincare', desc: 'Dermatology, Cosmetology & Surgery' },
      { label: 'Special Offers', to: '/offers', desc: 'Latest clinic packages' },
    ],
  },
  patients: {
    label: 'Resources',
    items: [
      { label: 'Testimonials', to: '/testimonials', desc: 'Patient stories & reviews' },
      { label: 'FAQ', to: '/faq', desc: 'Common questions answered' },
      { label: 'Medical Tourism', to: '/medicaltourism', desc: 'USA, Canada, UK & Gulf visitors' },
      { label: 'NEWS & Awards', to: '/news', desc: 'Icons of Health & BMJ honor' },
      { label: 'Blogs', to: '/blogs', desc: 'Expert hair & skin articles' },
    ],
  },
};

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-terracotta' : 'text-ink hover:text-terracotta'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      {/* Top utility strip */}
      <div className="bg-midnight text-[12px] text-white/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={CLINIC.hairPhoneHref} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#f0a97a]" />
              <span>Hair: {CLINIC.hairPhone}</span>
            </a>
            <a href={CLINIC.skinPhoneHref} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#f0a97a]" />
              <span>Skin & Laser: {CLINIC.skinPhone}</span>
            </a>
            <a href={CLINIC.landlineHref} className="hidden items-center gap-1.5 transition hover:text-white md:inline-flex">
              <span>Landline: {CLINIC.landline}</span>
            </a>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <a href={`mailto:${CLINIC.primaryEmail}`} className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Mail className="h-3.5 w-3.5 text-[#f0a97a]" />
              <span>{CLINIC.primaryEmail}</span>
            </a>
            <span className="inline-flex items-center gap-1 text-white/70">
              <MapPin className="h-3.5 w-3.5" /> Gomti Nagar, Lucknow
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-sand bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center" aria-label="The Sparsh Klinic Home">
            <img
              src="/images/sparshlogo.jpg"
              alt="The Sparsh Klinic - Hair Transplant & Dermatology Centre"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/doctor" className={navLinkClass}>
              Doctors
            </NavLink>

            {Object.entries(DROPDOWNS).map(([key, group]) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setOpenMenu(key)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu((cur) => (cur === key ? null : key))}
                  className="inline-flex items-center gap-1 py-2 text-sm font-medium text-ink transition hover:text-terracotta"
                  aria-expanded={openMenu === key}
                >
                  {group.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition ${openMenu === key ? 'rotate-180 text-terracotta' : ''}`} />
                </button>
                {openMenu === key && (
                  <div className="absolute left-0 top-full z-50 w-64 pt-1.5 animate-fade-in">
                    <div className="rounded-2xl border border-sand bg-white p-2 shadow-xl">
                      {group.items.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-xl px-3.5 py-2.5 transition hover:bg-cream"
                        >
                          <div className="text-sm font-semibold text-ink">{item.label}</div>
                          <div className="text-xs text-ink-muted">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-terracotta-dark sm:inline-flex"
            >
              Book Consultation
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand text-ink transition hover:bg-cream lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-sand bg-white px-4 py-5 shadow-lg lg:hidden animate-fade-in">
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Doctors', to: '/doctor' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="rounded-full border border-sand bg-cream px-4 py-2 text-sm font-medium text-ink hover:border-terracotta hover:text-terracotta"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {Object.values(DROPDOWNS).map((group) => (
                <div key={group.label}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-petrol">
                    {group.label}
                  </p>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="rounded-xl px-3 py-2 text-sm font-medium text-ink hover:bg-cream hover:text-terracotta"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="border-t border-sand pt-4">
                <Link
                  to="/contact"
                  className="block w-full rounded-full bg-terracotta px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-midnight text-white/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="inline-block rounded-xl bg-white p-2.5">
                <img
                  src="/images/sparshlogo.jpg"
                  alt="The Sparsh Klinic"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Multispecialty aesthetic cosmetic, dermatology, laser, and hair transplant centre in Gomti Nagar, Lucknow.
              </p>
              <a
                href={CLINIC.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-terracotta hover:border-terracotta"
              >
                <Facebook className="h-4 w-4" /> Follow on Facebook
              </a>
            </div>

            {/* Procedures */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#f0a97a]">
                Hair & Skin
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/procedures" className="transition hover:text-white">Hair Transplant Procedures</Link></li>
                <li><Link to="/fue" className="transition hover:text-white">FUE Hair Transplantation</Link></li>
                <li><Link to="/fut" className="transition hover:text-white">FUT Hair Transplantation</Link></li>
                <li><Link to="/cost" className="transition hover:text-white">Hair Transplant Cost</Link></li>
                <li><Link to="/hair-transplant-emi" className="transition hover:text-white">0% EMI Options</Link></li>
                <li><Link to="/laser" className="transition hover:text-white">Laser Treatments</Link></li>
                <li><Link to="/skincare" className="transition hover:text-white">Skin Care</Link></li>
                <li><Link to="/offers" className="transition hover:text-white">Special Offers</Link></li>
              </ul>
            </div>

            {/* Patient Resources */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#f0a97a]">
                Patient Info
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/about" className="transition hover:text-white">About Us</Link></li>
                <li><Link to="/doctor" className="transition hover:text-white">Our Doctors</Link></li>
                <li><Link to="/result" className="transition hover:text-white">Result Gallery</Link></li>
                <li><Link to="/videogallery" className="transition hover:text-white">Video Gallery</Link></li>
                <li><Link to="/testimonials" className="transition hover:text-white">Testimonials</Link></li>
                <li><Link to="/faq" className="transition hover:text-white">FAQ</Link></li>
                <li><Link to="/news" className="transition hover:text-white">NEWS & Awards</Link></li>
                <li><Link to="/blogs" className="transition hover:text-white">Blogs</Link></li>
                <li><Link to="/medicaltourism" className="transition hover:text-white">Medical Tourism</Link></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#f0a97a]">
                Contact Us
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Anyone can easily reach our centre at ease. The location is well connected with all kinds of transport.
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <p className="flex items-start gap-2.5 text-white/90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <span>{CLINIC.addressLines.join(', ')}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <a href={CLINIC.hairPhoneHref} className="hover:text-white">{CLINIC.hairPhone} (Hair)</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <a href={CLINIC.skinPhoneHref} className="hover:text-white">{CLINIC.skinPhone} (Skin & Laser)</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <a href={CLINIC.landlineHref} className="hover:text-white">{CLINIC.landline} (Landline)</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <a href={`mailto:${CLINIC.doctorEmail}`} className="hover:text-white">{CLINIC.doctorEmail}</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#f0a97a]" />
                  <a href={`mailto:${CLINIC.primaryEmail}`} className="hover:text-white">{CLINIC.primaryEmail}</a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {CLINIC.name}, Lucknow. All rights reserved.</p>
            <p>Hair Transplant · Dermatology · Laser & Cosmetic Centre</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
