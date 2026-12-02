import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND, PHONE_LINES, buildWhatsAppUrl } from '../data/brand';
import { InstagramIcon, WhatsAppIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Signature', to: '/signature' },
  { label: 'About Us', to: '/about' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || drawerOpen
          ? 'border-b border-[#39291F]/12 bg-[#FFF9F0]/95 py-3 shadow-[0_10px_30px_-18px_rgba(57,41,31,0.18)] backdrop-blur-md'
          : 'border-b border-[#39291F]/8 bg-[#F2E5D0]/85 py-4 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Official MSK Logo */}
        <Link
          to="/"
          aria-label="MSK Shahul Bhai Biryani Home"
          className="group flex min-w-0 shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#C46B45]"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C46B45]/40 bg-[#FFF9F0] p-1 shadow-xs transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
            <img
              src={BRAND.logoWebp}
              alt="MSK Shahul Bhai Biryani Official Crest"
              className="h-full w-auto object-contain"
              width={42}
              height={52}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg leading-tight font-bold tracking-tight text-[#39291F] sm:text-xl">
              {BRAND.shortName}
            </span>
            <span className="text-[9px] font-semibold tracking-[0.22em] text-[#C46B45] uppercase sm:text-[10px]">
              Biryani &amp; Catering
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`group relative py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 ${
                  active ? 'text-[#C46B45]' : 'text-[#39291F]/85 hover:text-[#A64F32]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-[#C46B45] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="MSK Shahul Bhai Biryani on Instagram"
            title={BRAND.instagramHandle}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#39291F]/15 bg-[#FFF9F0] text-[#39291F] transition-colors duration-200 hover:border-[#C46B45] hover:bg-[#C46B45] hover:text-[#FFF9F0] sm:inline-flex"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href={buildWhatsAppUrl(
              'Hello MSK Shahul Bhai Biryani, I would like to enquire about dining or catering.'
            )}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#C46B45] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A64F32] hover:shadow-md sm:inline-flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Order / Enquire</span>
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#39291F]/15 bg-[#FFF9F0] text-[#39291F] transition-colors hover:border-[#C46B45] hover:text-[#C46B45] lg:hidden"
          >
            {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#39291F]/10 bg-[#FFF9F0] shadow-xl lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto px-6 pt-4 pb-8">
              <nav className="flex flex-col divide-y divide-[#39291F]/10" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.to);
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045 }}
                    >
                      <Link
                        to={item.to}
                        className={`flex min-h-[52px] items-center justify-between py-3 text-base font-semibold tracking-[0.12em] uppercase ${
                          active ? 'text-[#C46B45]' : 'text-[#39291F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active ? 'bg-[#C46B45]' : 'bg-[#39291F]/20'
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello MSK Shahul Bhai Biryani, I would like to place an enquiry.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#C46B45] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Order / Enquiry</span>
                </a>
                <a
                  href={PHONE_LINES[0].telHref}
                  className="flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[#39291F]/20 bg-[#F2E5D0] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#39291F] uppercase transition-colors hover:border-[#C46B45]"
                >
                  <Phone className="h-4 w-4 text-[#C46B45]" />
                  <span>Call {PHONE_LINES[0].display}</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#39291F]/10 pt-4 text-xs text-[#39291F]/75">
                <a href={PHONE_LINES[1].telHref} className="hover:text-[#C46B45]">
                  Alt: {PHONE_LINES[1].display}
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#C46B45]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
