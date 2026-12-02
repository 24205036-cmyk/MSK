import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, PHONE_LINES, buildWhatsAppUrl } from '../data/brand';
import { LOCATIONS } from '../data/locations';
import { InstagramIcon, WhatsAppIcon } from './Icons';
import { GoogleMapSection } from './GoogleMap';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Signature', to: '/signature' },
  { label: 'About Us', to: '/about' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const loc = LOCATIONS[0];

  return (
    <div className="mt-auto">
      {/* Shared Location & Google Maps Section across ALL 5 Pages */}
      <GoogleMapSection />

      {/* Dark Espresso & Champagne Cream Luxury Footer */}
      <footer className="border-t-2 border-[#C46B45]/45 bg-gradient-to-b from-[#39291F] to-[#231710] text-[#F2E5D0]">
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8 sm:py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* COLUMN 1 – BRAND */}
            <div className="lg:col-span-4">
              <Link to="/" className="group inline-flex items-center gap-3.5">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F2E5D0]/50 bg-[#FFF9F0] p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <img
                    src={BRAND.logoWebp}
                    alt="MSK Shahul Bhai Biryani official logo"
                    loading="lazy"
                    width={42}
                    height={52}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#FFF9F0]">{BRAND.name}</p>
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C46B45] uppercase">
                    {BRAND.cateringBrand} · Est. {BRAND.establishedYear}
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#F2E5D0]/80">
                Serving signature biryanis, evening Arabian-style Mandi (6:30 PM onwards),
                Malabar Chukka, and celebration catering across Melapalayam and Tirunelveli.
              </p>

              <p className="mt-3 font-serif text-base font-semibold italic text-[#C46B45]">
                “{BRAND.heritageTagline}”
              </p>
            </div>

            {/* COLUMN 2 – QUICK LINKS */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#C46B45] uppercase">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F2E5D0]/85">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block py-0.5 transition-all duration-200 hover:translate-x-1 hover:text-[#FFF9F0]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3 – CONTACT INFORMATION */}
            <div className="lg:col-span-4">
              <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#C46B45] uppercase">
                Contact Information
              </h3>
              <ul className="mt-4 space-y-3.5 font-sans text-[13px] leading-relaxed text-[#F2E5D0]/85">
                <li className="grid grid-cols-[18px_1fr] items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 text-[#C46B45]" />
                  <div>
                    <p className="font-medium text-[#FFF9F0]">{loc.areaSummary}</p>
                    <p className="mt-0.5 text-xs text-[#F2E5D0]/65">
                      Exact street address pinned on Google Maps
                    </p>
                  </div>
                </li>
                {PHONE_LINES.map((phone) => (
                  <li key={phone.id}>
                    <a
                      href={phone.telHref}
                      className="grid grid-cols-[18px_1fr] items-center gap-3 font-medium text-[#FFF9F0] tabular-nums tracking-[0.02em] transition-colors hover:text-[#C46B45]"
                    >
                      <Phone className="h-4 w-4 text-[#C46B45]" />
                      <span>{phone.display}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello MSK Shahul Bhai Biryani, I would like to enquire.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="grid grid-cols-[18px_1fr] items-center gap-3 font-medium text-[#FFF9F0] tabular-nums tracking-[0.02em] transition-colors hover:text-[#C46B45]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#C46B45]" />
                    <span>WhatsApp: {PHONE_LINES[0].display}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="grid grid-cols-[18px_1fr] items-center gap-3 transition-colors hover:text-[#FFF9F0]"
                  >
                    <Mail className="h-4 w-4 text-[#C46B45]" />
                    <span className="break-all">{BRAND.email}</span>
                  </a>
                </li>
                <li className="grid grid-cols-[18px_1fr] items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 text-[#C46B45]" />
                  <span>
                    Mandi Specials: <span className="tabular-nums">6:30 PM</span> onwards · Call or
                    WhatsApp to confirm full daily opening hours
                  </span>
                </li>
              </ul>
            </div>

            {/* COLUMN 4 – SOCIAL MEDIA */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-bold tracking-[0.22em] text-[#C46B45] uppercase">
                Connect
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#F2E5D0]/20 bg-[#FFF9F0]/10 px-3.5 py-2.5 text-xs font-semibold text-[#FFF9F0] transition-all hover:border-[#C46B45] hover:bg-[#C46B45]/20"
                >
                  <span className="inline-flex items-center gap-2">
                    <InstagramIcon className="h-4 w-4 text-[#C46B45]" />
                    <span>Instagram</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello MSK Shahul Bhai Biryani, I would like to enquire about dining or catering.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl bg-[#C46B45] px-3.5 py-2.5 text-xs font-semibold text-[#FFF9F0] transition-all hover:bg-[#A64F32]"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp Chat</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={loc.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-[#F2E5D0]/20 bg-[#FFF9F0]/10 px-3.5 py-2.5 text-xs font-semibold text-[#FFF9F0] transition-all hover:border-[#C46B45] hover:bg-[#C46B45]/20"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#C46B45]" />
                    <span>Google Maps</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F2E5D0]/15 pt-6 text-[11px] text-[#F2E5D0]/65 sm:flex-row sm:items-center">
            <p>
              © {year} {BRAND.name}. All rights reserved.
            </p>
            <p>{BRAND.orderingNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
