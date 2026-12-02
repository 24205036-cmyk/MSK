import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChefHat,
  Clock,
  Flame,
  MoonStar,
  Phone,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import {
  BRAND,
  BRAND_STORY,
  CATERING_SERVICES,
  PHONE_LINES,
  VERIFIED_REVIEW_HIGHLIGHTS,
  buildWhatsAppUrl,
} from '../data/brand';
import { MENU_CATEGORIES, SIGNATURE_SHOWCASES } from '../data/menu';
import { GALLERY_ITEMS } from '../data/gallery';
import { EditorialHeading, PageTransition } from '../components/PageTransition';
import { SeoHead } from '../components/SeoHead';
import { CategoryImageScroller } from '../components/CategoryImageScroller';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const introSectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x, y });
  };

  const scrollToStory = () => {
    introSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredGallery = GALLERY_ITEMS.slice(0, 4);

  return (
    <PageTransition>
      <SeoHead
        title="MSK Shahul Bhai Biryani | Authentic Biryani & Evening Mandi in Tirunelveli"
        description="Discover MSK Shahul Bhai Biryani in Melapalayam, Tirunelveli. Explore dum biryani, evening Arabian-style Mandi from 6:30 PM, Malabar Chukka, and catering."
      />

      <div ref={pageRef}>
        {/* HOME SCREEN INTRODUCTION: 6-Category Sticky ImageScroller (Framer ImageScroller Pattern) */}
        <CategoryImageScroller onSkipToStory={scrollToStory} />

        {/* EDITORIAL HERO & 3D COPPER HANDI EXPERIENCE */}
        <section
          ref={introSectionRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setPointer({ x: 0, y: 0 })}
          className="editorial-grain relative flex min-h-[88svh] items-center overflow-hidden border-t border-[#39291F]/10 bg-[#F2E5D0] py-20 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(196,107,69,0.22),transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
            {/* LEFT SIDE: Editorial Typography & CTAs */}
            <div className="gsap-reveal lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C46B45]/35 bg-[#FFF9F0]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#C46B45] uppercase shadow-xs">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C46B45]" />
                <span>Since {BRAND.establishedYear} · Melapalayam, Tirunelveli</span>
              </div>

              <h2 className="mt-6 font-serif text-4xl leading-[0.98] font-bold tracking-tight text-[#39291F] sm:text-6xl lg:text-[4.25rem]">
                THE ART OF{' '}
                <span className="block font-normal italic text-[#C46B45]">
                  AUTHENTIC BIRYANI
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#39291F]/80 sm:text-lg">
                {BRAND.heroSubheadline} From slow-cooked copper handi dum biryani served morning to
                night to freshly prepared Arabian-style Mandi every evening from{' '}
                <strong className="font-semibold text-[#39291F]">6:30 PM onwards</strong>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C46B45] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase shadow-[0_16px_34px_-12px_rgba(166,79,50,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A64F32]"
                >
                  <span>Explore Menu</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#39291F]/25 bg-[#FFF9F0] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#39291F] uppercase transition-all duration-300 hover:border-[#C46B45] hover:text-[#C46B45]"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#39291F]/12 pt-6 sm:max-w-lg">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C46B45] sm:text-3xl">2016</p>
                  <p className="mt-0.5 text-[11px] font-medium tracking-wide text-[#39291F]/70 uppercase">
                    Serving Since
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C46B45] sm:text-3xl">6:30 PM</p>
                  <p className="mt-0.5 text-[11px] font-medium tracking-wide text-[#39291F]/70 uppercase">
                    Evening Mandi
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C46B45] sm:text-3xl">4.9 ★</p>
                  <p className="mt-0.5 text-[11px] font-medium tracking-wide text-[#39291F]/70 uppercase">
                    Justdial Rated
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Official MSK Shahul Bhai Biryani Logo Only */}
            <div className="relative flex items-center justify-center lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transform: `perspective(1000px) rotateY(${pointer.x * 4}deg) rotateX(${
                    -pointer.y * 4
                  }deg)`,
                  transition: 'transform 0.18s ease-out',
                }}
                className="relative flex aspect-square w-full max-w-[420px] items-center justify-center rounded-full border border-[#C46B45]/35 bg-[radial-gradient(circle,#FFF9F0_0%,#F2E5D0_78%,#E6D0B3_100%)] p-10 shadow-[0_32px_70px_-24px_rgba(57,41,31,0.28)] sm:p-14"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full border border-[#C46B45]/20"
                />
                <img
                  src={BRAND.logoWebp}
                  alt="MSK Shahul Bhai Biryani official logo"
                  width={420}
                  height={520}
                  className="relative z-10 h-full w-auto object-contain drop-shadow-[0_12px_24px_rgba(57,41,31,0.16)]"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 1: BRAND INTRODUCTION — Mughal Arch & Torn-Paper Heritage Composition */}
        <section
          id="brand-intro"
          className="relative overflow-hidden border-t border-[#39291F]/10 bg-gradient-to-br from-[#F6EAD6] via-[#FFF9F0] to-[#F2E5D0] py-20 sm:py-28"
        >
          {/* Subtle architectural heritage motif on bottom-left & botanical shadow accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 260"
            className="pointer-events-none absolute bottom-0 left-0 h-56 w-44 text-[#C46B45]/12 sm:h-72 sm:w-56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M20 260 V130 C20 75 75 35 110 20 C145 35 200 75 200 130 V260" />
            <path d="M48 260 V142 C48 98 82 68 110 56 C138 68 172 98 172 142 V260" />
            <circle cx="110" cy="20" r="6" />
            <path d="M110 4 V14 M85 260 V165 C85 135 98 120 110 112 C122 120 135 135 135 165 V260" />
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(196,107,69,0.14),transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* LEFT COLUMN: Editorial Story Copy & 4 Heritage Badges */}
              <div className="gsap-reveal lg:col-span-5">
                <div className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#C46B45] uppercase">
                  <span className="h-px w-8 bg-[#C46B45]/65" aria-hidden="true" />
                  <span>{BRAND.name}</span>
                  <span className="h-px w-8 bg-[#C46B45]/65" aria-hidden="true" />
                </div>

                <h2 className="mt-5 font-serif text-4xl leading-[0.98] font-bold tracking-tight text-[#39291F] uppercase sm:text-5xl lg:text-[3.65rem]">
                  A Story Of
                  <span className="block">Flavour &amp;</span>
                  <em className="block font-normal italic text-[#C46B45]">Tradition</em>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-relaxed text-[#39291F]/80 sm:text-[15px]">
                  At {BRAND.name}, we believe great food is more than just a meal — it’s a
                  celebration of tradition, taste, and togetherness. Since{' '}
                  <strong className="font-semibold text-[#39291F]">{BRAND.establishedYear}</strong>,
                  we’ve been serving authentic biryanis, evening Mandi from 6:30 PM, and signature
                  dishes across Melapalayam and Tirunelveli with the same passion and consistency.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#C46B45] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase shadow-[0_14px_30px_-10px_rgba(166,79,50,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A64F32]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-[11px] font-medium text-[#39291F]/65">
                    Dine-in &amp; Event Catering
                  </span>
                </div>

                {/* 4 Fine Line-Art Heritage Pillars */}
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#39291F]/12 pt-7 sm:grid-cols-4">
                  {[
                    { icon: UtensilsCrossed, label: 'Authentic Biryanis' },
                    { icon: Flame, label: 'Signature Dishes' },
                    { icon: Users, label: 'Family Favourite' },
                    { icon: ChefHat, label: 'Event Catering' },
                  ].map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <div key={feat.label} className="flex flex-col items-start gap-2 sm:items-center sm:text-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C46B45]/35 bg-[#FFF9F0] text-[#C46B45]">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </div>
                        <span className="text-[10px] leading-tight font-bold tracking-[0.14em] text-[#39291F]/85 uppercase">
                          {feat.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN: Exact Image-1 3-Panel Mughal Arch Collage + Scalloped "Since 2016" Seal */}
              <div className="gsap-reveal relative lg:col-span-7">
                <div className="relative mx-auto max-w-[660px] pt-6 pb-8 sm:pt-8 sm:pb-10">
                  {/* Top-right delicate Mughal dome line-art accent */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute -top-2 right-0 h-24 w-24 text-[#C46B45]/30 sm:h-28 sm:w-28"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.1"
                  >
                    <path d="M22 114 V62 C22 42 42 26 60 18 C78 26 98 42 98 62 V114" />
                    <path d="M60 6 V18 M40 114 V72 C40 58 50 48 60 44 C70 48 80 58 80 72 V114" />
                    <path d="M10 114 H110 M14 62 H106" />
                  </svg>

                  {/* Bottom-left delicate spice line-art accent (cinnamon, star anise & bay leaf) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 90"
                    className="pointer-events-none absolute bottom-0 left-0 h-20 w-28 text-[#C46B45]/40 sm:h-24 sm:w-32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  >
                    <path d="M12 68 L48 44 L54 52 L18 76 Z" />
                    <path d="M66 66 L72 52 L82 62 L94 56 L84 68 L92 80 L78 74 L68 84 L68 72 Z" />
                    <ellipse cx="96" cy="40" rx="14" ry="7" transform="rotate(-24 96 40)" />
                    <path d="M84 46 L108 34" />
                  </svg>

                  {/* Terracotta Mughal Ogee Dome Accent peeking behind top junction */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 140 110"
                    className="pointer-events-none absolute top-0 left-[44%] z-0 h-24 w-28 -translate-x-1/2 text-[#C46B45] sm:h-28 sm:w-36"
                    fill="currentColor"
                  >
                    <path d="M70,4 C54,28 18,44 10,92 L130,92 C122,44 86,28 70,4 Z" opacity="0.88" />
                  </svg>

                  {/* Terracotta Angled Ribbon Accent behind lower-left corner of biryani arch */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[6%] left-[22%] z-0 h-28 w-40 -rotate-12 rounded-2xl bg-gradient-to-br from-[#C46B45] to-[#A64F32] opacity-85 sm:h-36 sm:w-52"
                  />

                  {/* Upper Row: Panel 1 (Shahul Bhai Arch) + Panel 2 (Dining Room Sweeping Arch) */}
                  <div className="relative z-10 flex items-start">
                    {/* Panel 1: Left Tall Founder Arch */}
                    <div className="relative z-10 w-[56%] overflow-hidden rounded-t-[200px] rounded-bl-md border-[1.5px] border-[#C46B45]/75 bg-[#FFF9F0] p-1.5 shadow-[0_22px_50px_-20px_rgba(57,41,31,0.35)]">
                      <div className="aspect-[490/560] overflow-hidden rounded-t-[192px] rounded-bl-sm bg-[#180F08]">
                        <img
                          src="/images/founder-portrait-clean.webp"
                          alt="Shahul Bhai, founder of MSK Shahul Bhai Biryani in Tirunelveli"
                          loading="lazy"
                          width={490}
                          height={626}
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    {/* Panel 2: Upper-Right Sweeping Curved Dining Room Frame */}
                    <div className="relative z-0 mt-5 -ml-[10%] w-[54%] overflow-hidden rounded-tl-[110px] rounded-tr-[36px] rounded-br-[22px] border-[1.5px] border-[#C46B45]/70 bg-[#FFF9F0] p-1.5 shadow-[0_20px_45px_-20px_rgba(57,41,31,0.3)] sm:mt-6">
                      <div className="aspect-[16/11] overflow-hidden rounded-tl-[104px] rounded-tr-[30px] rounded-br-[18px] bg-[#24140D]">
                        <img
                          src="/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp"
                          alt="Warm candlelit dining room inside MSK Shahul Bhai Biryani in Melapalayam"
                          loading="lazy"
                          width={1300}
                          height={726}
                          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Panel 3: Overlapping Bottom Sweeping Arch — Copper Handi Dum Biryani */}
                  <div className="relative z-20 -mt-20 ml-auto mr-[6%] w-[64%] sm:-mt-32 sm:w-[60%]">
                    <div className="overflow-hidden rounded-t-[200px] rounded-b-lg border-[1.5px] border-[#C46B45]/80 bg-[#FFF9F0] p-1.5 shadow-[0_26px_58px_-18px_rgba(57,41,31,0.45)]">
                      <div className="relative aspect-[16/11.5] overflow-hidden rounded-t-[192px] rounded-b-md bg-[#24140D]">
                        <img
                          src="/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp"
                          alt="Hammered copper handi of steaming dum biryani with whole spices"
                          loading="lazy"
                          width={1376}
                          height={768}
                          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#39291F]/55 via-transparent to-transparent" />
                      </div>
                    </div>

                    {/* Centered Terracotta Label Badge along bottom arch border */}
                    <div className="relative z-30 -mt-4 flex justify-center">
                      <span className="inline-flex items-center rounded-full border border-[#F2E5D0] bg-gradient-to-r from-[#C46B45] to-[#A64F32] px-5 py-1.5 font-serif text-xs font-semibold tracking-wide text-[#FFF9F0] shadow-md sm:px-6 sm:text-sm">
                        Copper Handi Dum Biryani
                      </span>
                    </div>
                  </div>

                  {/* Scalloped Rosette Seal Badge "Since 2016" anchored at right junction */}
                  <div className="absolute top-[42%] right-0 z-30 sm:top-[44%] sm:right-1">
                    <div className="relative flex h-24 w-24 items-center justify-center drop-shadow-[0_14px_24px_rgba(57,41,31,0.3)] sm:h-28 sm:w-28">
                      <svg
                        viewBox="0 0 120 120"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full"
                      >
                        {/* 12-petal scalloped rosette seal */}
                        <path
                          d="M60,4 C66,4 69,9 75,11 C81,13 87,11 91,15 C95,19 94,25 99,29 C104,33 109,34 111,40 C113,46 109,51 111,57 C113,63 116,68 112,74 C108,80 103,82 101,88 C99,94 101,99 96,103 C91,107 85,105 80,108 C75,111 71,116 64,116 C57,116 53,111 47,110 C41,109 35,112 30,108 C25,104 27,98 22,94 C17,90 11,89 9,83 C7,77 12,72 10,66 C8,60 4,55 8,49 C12,43 17,41 19,35 C21,29 19,23 24,19 C29,15 35,18 40,15 C45,12 49,4 60,4 Z"
                          fill="#F6EAD6"
                          stroke="#C46B45"
                          strokeWidth="1.5"
                          strokeOpacity="0.6"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="43"
                          fill="none"
                          stroke="#C46B45"
                          strokeWidth="0.9"
                          strokeOpacity="0.4"
                        />
                      </svg>
                      <div className="relative z-10 text-center">
                        <p className="font-serif text-xs italic text-[#39291F] sm:text-sm">
                          Since
                        </p>
                        <p className="font-serif text-2xl leading-none font-bold text-[#C46B45] sm:text-[1.75rem]">
                          {BRAND.establishedYear}
                        </p>
                        {/* Delicate laurel leaves */}
                        <svg
                          viewBox="0 0 60 12"
                          aria-hidden="true"
                          className="mx-auto mt-1 h-2.5 w-12 text-[#C46B45]"
                          fill="currentColor"
                        >
                          <path d="M28 6 C22 2 14 2 8 6 C14 9 22 9 28 6 Z M32 6 C38 2 46 2 52 6 C46 9 38 9 32 6 Z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SIGNATURE FOOD HIGHLIGHTS */}
        <section className="border-t border-[#39291F]/10 bg-[#F2E5D0] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="gsap-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                eyebrow="House Kitchen Specialities"
                title="Signature Flavours"
                accent="From Our Handi"
                description="Visit in person for morning-to-night biryani, gravies, and Malabar Chukka, or join us from 6:30 PM onwards for Arabian-style Mandi."
              />
              <Link
                to="/signature"
                className="inline-flex items-center gap-2.5 self-start rounded-full bg-[#39291F] px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#C46B45]"
              >
                <span>Explore All Signatures</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {SIGNATURE_SHOWCASES.slice(0, 3).map((sig, i) => (
                <article
                  key={sig.id}
                  className={`gsap-reveal group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C46B45]/45 hover:shadow-lg ${
                    i === 1 ? 'lg:translate-y-4' : ''
                  }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E5D0]">
                      <img
                        src={sig.image}
                        alt={sig.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[10px] font-bold tracking-[0.2em] text-[#C46B45] uppercase">
                        {sig.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#39291F]">
                        {sig.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#39291F]/75 sm:text-sm">
                        {sig.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      to={sig.menuCategoryAnchor}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C46B45] uppercase hover:text-[#A64F32]"
                    >
                      <span>View In Menu</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: POPULAR MENU CATEGORIES */}
        <section className="border-t border-[#39291F]/10 bg-[#FFF9F0] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="gsap-reveal text-center">
              <EditorialHeading
                align="center"
                eyebrow="Authentic Menu"
                title="Curated Culinary"
                accent="Categories"
                description="Every dish is prepared fresh in our Melapalayam kitchen — explore all seven authentic menu sections."
              />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MENU_CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="gsap-reveal group flex items-center gap-4 rounded-2xl border border-[#39291F]/12 bg-[#F2E5D0]/50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C46B45]/50 hover:bg-[#FFF9F0] hover:shadow-md"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F2E5D0]">
                    <img
                      src={cat.items[0].image}
                      alt={cat.items[0].imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#C46B45] uppercase">
                      {cat.isEveningSpecial ? (
                        <MoonStar className="h-3 w-3" />
                      ) : (
                        <UtensilsCrossed className="h-3 w-3" />
                      )}
                      <span>{cat.availabilityLabel}</span>
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#39291F] group-hover:text-[#C46B45]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#39291F]/70">
                      {cat.items.length} authentic {cat.items.length === 1 ? 'dish' : 'dishes'}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#C46B45] transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C46B45] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase shadow-sm transition-colors hover:bg-[#A64F32]"
              >
                <span>Open Full Interactive Menu (29 Items)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 4: OUR CULINARY STORY */}
        <section className="border-t border-[#39291F]/10 bg-[#F2E5D0] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="gsap-reveal lg:col-span-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] p-2 shadow-sm">
                    <img
                      src="/images/msk-shahul-bhai-whole-spice-biryani-craft.webp"
                      alt="Traditional whole biryani spices and saffron preparation"
                      loading="lazy"
                      className="aspect-[3/4] w-full rounded-2xl object-cover"
                    />
                  </div>
                  <div className="mt-8 overflow-hidden rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] p-2 shadow-sm">
                    <img
                      src="/images/msk-shahul-bhai-biryani-salna-gravy-tirunelveli.webp"
                      alt="Slow-simmered biryani salna and traditional gravies in copper bowls"
                      loading="lazy"
                      className="aspect-[3/4] w-full rounded-2xl object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="gsap-reveal lg:col-span-6">
                <EditorialHeading
                  eyebrow="Our Culinary Story"
                  title="Crafted With Whole Spices,"
                  accent="Slow Dum & Care"
                  description="For nearly a decade, we have believed that great food is more than just a meal — it is a way of bringing people together, creating happiness, and making every occasion memorable."
                />

                <div className="mt-8 space-y-4">
                  {BRAND_STORY.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[#39291F]/10 bg-[#FFF9F0] p-5"
                    >
                      <span className="text-[10px] font-bold tracking-[0.2em] text-[#C46B45] uppercase">
                        {pillar.label}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#39291F]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#39291F]/75 sm:text-sm">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PREMIUM FOOD PHOTOGRAPHY SHOWCASE */}
        <section className="border-t border-[#39291F]/10 bg-[#FFF9F0] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="gsap-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                eyebrow="Visual Portfolio"
                title="Inside The MSK"
                accent="Kitchen & Table"
                description="Explore authentic frames from our Melapalayam dining room, copper handi service, evening Mandi platters, and celebration banquets."
              />
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2.5 self-start rounded-full border border-[#C46B45]/45 bg-[#F2E5D0] px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#39291F] uppercase transition-colors hover:bg-[#C46B45] hover:text-[#FFF9F0]"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredGallery.map((photo, idx) => (
                <Link
                  key={photo.id}
                  to="/gallery"
                  className={`gsap-reveal group relative overflow-hidden rounded-3xl border border-[#39291F]/12 bg-[#F2E5D0] ${
                    idx % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[4/5] lg:mt-6'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#39291F]/75 via-[#39291F]/10 to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-5 text-[#FFF9F0]">
                    <p className="font-serif text-xl font-bold">{photo.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: CATERING PROMOTION */}
        <section className="border-t border-[#C46B45]/25 bg-[#C46B45] py-20 text-[#FFF9F0] sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="gsap-reveal lg:col-span-6">
                <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#F2E5D0] uppercase">
                  <span className="h-px w-7 bg-[#FFF9F0]/70" />
                  <span>{BRAND.cateringBrand} · Tirunelveli</span>
                </div>
                <h2 className="font-serif text-3xl leading-[1.08] font-bold sm:text-5xl">
                  We Make Every Celebration{' '}
                  <em className="font-normal italic text-[#F2E5D0]">Memorable.</em>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FFF9F0]/90 sm:text-base">
                  From marriage functions and grand weddings across Tirunelveli to intimate family
                  gatherings and bulk biryani orders in Melapalayam, connect directly with{' '}
                  {BRAND.cateringBrand} to plan your event feast.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {CATERING_SERVICES.map((srv) => (
                    <a
                      key={srv.id}
                      href={buildWhatsAppUrl(srv.whatsappMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-[#FFF9F0]/25 bg-[#39291F]/15 px-3.5 py-3 text-left transition-colors hover:bg-[#39291F]/30"
                    >
                      <p className="font-serif text-base font-bold text-[#FFF9F0]">{srv.title}</p>
                      <p className="mt-0.5 text-[10px] tracking-wider text-[#F2E5D0]/85 uppercase">
                        {srv.subtitle}
                      </p>
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello MSK Shahul Bhai Biryani, I would like to enquire about Wedding & Event Catering.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#FFF9F0] px-7 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#39291F] uppercase shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#F2E5D0]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#C46B45]" />
                    <span>Enquire for Catering</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C46B45]" />
                  </a>

                  <a
                    href={PHONE_LINES[1].telHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FFF9F0]/45 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Bulk Line: {PHONE_LINES[1].display}</span>
                  </a>
                </div>
              </div>

              <div className="gsap-reveal lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#FFF9F0]/35 bg-[#39291F]/15 p-2.5 shadow-2xl">
                  <img
                    src="/images/msk-shahul-bhai-wedding-catering-tirunelveli.webp"
                    alt="Copper handis of biryani prepared for wedding catering in Tirunelveli"
                    loading="lazy"
                    width={1376}
                    height={768}
                    className="aspect-[16/10] w-full rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: CUSTOMER TESTIMONIALS (VERIFIED PUBLIC REVIEWS) */}
        <section className="border-t border-[#39291F]/10 bg-[#F2E5D0] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="gsap-reveal text-center">
              <EditorialHeading
                align="center"
                eyebrow="Verified Guest Appreciation"
                title="Trusted Across"
                accent="Tirunelveli"
                description="Grounded in verified public ratings and community dining feedback for MSK Shahul Bhai Biryani and MSK Catering Service in Melapalayam."
              />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {VERIFIED_REVIEW_HIGHLIGHTS.map((rev) => (
                <article
                  key={rev.id}
                  className="gsap-reveal flex flex-col justify-between rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] p-7 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2E5D0] px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#C46B45] uppercase">
                        <Star className="h-3 w-3 fill-[#C46B45] text-[#C46B45]" />
                        <span>{rev.rating}</span>
                      </span>
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#39291F]/55 uppercase">
                        {rev.focusTag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-bold text-[#39291F]">
                      {rev.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#39291F]/75">{rev.summary}</p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[#39291F]/10 pt-4 text-xs font-semibold text-[#C46B45]">
                    <Award className="h-4 w-4" />
                    <span>{rev.source}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: CONTACT & INSTAGRAM PREVIEW */}
        <section className="border-t border-[#39291F]/10 bg-[#FFF9F0] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="gsap-reveal flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#C46B45]/30 bg-[#F2E5D0]/70 p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C46B45]/50 bg-[#FFF9F0] p-1.5">
                  <img
                    src={BRAND.logoWebp}
                    alt="MSK Shahul Bhai Biryani Instagram emblem"
                    loading="lazy"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-[#C46B45] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Follow Our Kitchen</span>
                  </span>
                  <h2 className="mt-1 font-serif text-2xl font-bold text-[#39291F] sm:text-3xl">
                    {BRAND.instagramHandle}
                  </h2>
                  <p className="mt-1 text-xs text-[#39291F]/75 sm:text-sm">
                    Freshly prepared biryani batches, evening Mandi from 6:30 PM, and celebration
                    catering updates.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#39291F] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#C46B45]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Follow on Instagram</span>
                </a>
                <a
                  href={PHONE_LINES[0].telHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#39291F]/20 bg-[#FFF9F0] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#39291F] uppercase transition-colors hover:border-[#C46B45] hover:text-[#C46B45]"
                >
                  <Clock className="h-4 w-4 text-[#C46B45]" />
                  <span>Call {PHONE_LINES[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
