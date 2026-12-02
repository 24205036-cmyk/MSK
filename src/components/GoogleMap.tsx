import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { LOCATIONS } from '../data/locations';
import { buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from './Icons';

export function GoogleMapSection() {
  const loc = LOCATIONS[0];

  return (
    <section
      aria-label="Restaurant Location and Google Maps"
      className="border-t border-[#39291F]/10 bg-[#FFF9F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Verified Location Card */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#C46B45] uppercase">
              <span className="h-px w-7 bg-[#C46B45]/70" aria-hidden="true" />
              <span>Visit Our Kitchen</span>
            </div>
            <h2 className="font-serif text-3xl leading-[1.1] font-bold text-[#39291F] sm:text-4xl lg:text-[2.75rem]">
              Find Us in Melapalayam,{' '}
              <em className="font-normal italic text-[#C46B45]">Tirunelveli</em>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#39291F]/75">
              {loc.addressNote}
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-[#39291F]/12 bg-[#F2E5D0]/55 p-6 font-sans">
              <div className="grid grid-cols-[20px_1fr] items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-[#C46B45]" />
                <div>
                  <p className="font-serif text-lg font-bold text-[#39291F]">{loc.name}</p>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#C46B45] uppercase">
                    {loc.subtitle}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed font-medium text-[#39291F]/90">
                    {loc.areaSummary}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-[#39291F]/65">
                    Pinned Coordinates: {loc.coordinatesDms}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-[20px_1fr] items-start gap-3 border-t border-[#39291F]/10 pt-4">
                <Clock className="mt-0.5 h-4 w-4 text-[#C46B45]" />
                <div className="text-[13px] leading-relaxed text-[#39291F]/80">
                  <p className="font-semibold text-[#39291F]">{loc.mandiTiming}</p>
                  <p className="mt-0.5 text-xs">{loc.hoursNote}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 border-t border-[#39291F]/10 pt-4 sm:grid-cols-2">
                <a
                  href={loc.primaryPhoneHref}
                  className="inline-flex items-center gap-2.5 text-[13px] font-semibold tabular-nums tracking-[0.02em] text-[#39291F] transition-colors hover:text-[#C46B45]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C46B45]" />
                  <span>{loc.primaryPhoneDisplay}</span>
                </a>
                <a
                  href={loc.secondaryPhoneHref}
                  className="inline-flex items-center gap-2.5 text-[13px] font-semibold tabular-nums tracking-[0.02em] text-[#39291F] transition-colors hover:text-[#C46B45]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C46B45]" />
                  <span>{loc.secondaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={loc.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C46B45] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A64F32]"
              >
                <MapPin className="h-4 w-4" />
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello MSK Shahul Bhai Biryani, I would like directions and today’s dining hours.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C46B45]/40 bg-[#FFF9F0] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#39291F] uppercase transition-colors hover:border-[#C46B45] hover:bg-[#F2E5D0]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#C46B45]" />
                <span>WhatsApp Location Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right: Balanced Square Interactive Google Maps Embed */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#C46B45]/35 bg-[#F2E5D0] p-2.5 shadow-[0_24px_60px_-24px_rgba(57,41,31,0.22)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#FFF9F0]">
                <iframe
                  title="MSK Shahul Bhai Biryani Location in Melapalayam, Tirunelveli"
                  src={loc.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-3 pb-1 text-[11px] font-medium text-[#39291F]/80">
                <span>Melapalayam, Tirunelveli 627005</span>
                <a
                  href={loc.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#C46B45] hover:text-[#A64F32]"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
