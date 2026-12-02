import { Phone } from 'lucide-react';
import { PHONE_LINES, buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from './Icons';

export function WhatsAppButton() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6">
      {/* Mobile-only quick call action */}
      <a
        href={PHONE_LINES[0].telHref}
        aria-label={`Call ${PHONE_LINES[0].display}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C46B45]/45 bg-[#FFF9F0] text-[#39291F] shadow-lg transition-transform duration-200 hover:scale-105 hover:border-[#C46B45] sm:hidden"
      >
        <Phone className="h-5 w-5 text-[#C46B45]" />
      </a>

      {/* Global Floating WhatsApp Enquiry Button */}
      <a
        href={buildWhatsAppUrl(
          'Hello MSK Shahul Bhai Biryani, I would like to enquire about your menu or catering.'
        )}
        target="_blank"
        rel="noreferrer"
        aria-label={`WhatsApp MSK Shahul Bhai Biryani (${PHONE_LINES[0].display})`}
        title={`WhatsApp: ${PHONE_LINES[0].display}`}
        className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#C46B45] px-4 py-3 text-xs font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase shadow-[0_14px_30px_-8px_rgba(166,79,50,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#A64F32] hover:shadow-[0_18px_34px_-8px_rgba(166,79,50,0.65)] sm:px-5"
      >
        <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
