import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, MoonStar } from 'lucide-react';
import { SIGNATURE_SHOWCASES } from '../data/menu';
import { buildWhatsAppUrl } from '../data/brand';
import { EditorialHeading, PageTransition } from '../components/PageTransition';
import { SeoHead } from '../components/SeoHead';
import { VideoGlassCard } from '../components/VideoGlassCard';
import { ProjectGalleryLine, ProjectGalleryItem } from '../components/ProjectGalleryLine';
import { WhatsAppIcon } from '../components/Icons';

const SIGNATURE_GALLERY_ITEMS: ProjectGalleryItem[] = [
  {
    id: 'sgl-mutton-dum',
    title: 'Copper Handi Mutton Dum Biryani',
    category: 'Dum Biryanis',
    availability: 'Morning to Night',
    description: 'Slow-cooked tender mutton layered with aged grains and sealed in hammered copper.',
    image: '/images/msk-shahul-bhai-dum-mutton-biryani-tirunelveli.webp',
    alt: 'Mutton Dum Biryani in hammered copper handi',
  },
  {
    id: 'sgl-chicken-dum',
    title: 'Signature Chicken Biryani',
    category: 'Dum Biryanis',
    availability: 'Morning to Night',
    description: 'Aromatic whole-spice chicken biryani served hot with traditional salna and raita.',
    image: '/images/menu/msk-shahul-bhai-chicken-biryani-tirunelveli.webp',
    alt: 'Chicken Biryani garnished with whole spices',
  },
  {
    id: 'sgl-alfaham-mandi',
    title: 'Arabian Alfaham Mandi',
    category: 'Evening Mandi',
    availability: 'From 6:30 PM',
    description: 'Charcoal-grilled Arabian chicken served over fragrant saffron-tinted mandi rice.',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Alfaham Mandi served fresh from 6:30 PM onwards',
  },
  {
    id: 'sgl-malabar-chukka',
    title: 'Malabar Chukka – Spicy',
    category: 'Spice Roasts & Grills',
    availability: 'Morning to Night',
    description: 'Dry-roasted with freshly cracked black pepper, shallots, and crisp curry leaves.',
    image: '/images/category-malabar-chukka-editorial.jpg',
    alt: 'Malabar Chukka served in a copper kadai',
  },
  {
    id: 'sgl-grilled-chicken',
    title: 'Charcoal Grilled Chicken',
    category: 'Spice Roasts & Grills',
    availability: 'Morning to Night',
    description: 'Flame-roasted whole chicken glazed with house herbs and charred lemon.',
    image: '/images/menu/msk-shahul-bhai-grilled-chicken-melapalayam.webp',
    alt: 'Flame-roasted grilled chicken with herbs and lemon',
  },
  {
    id: 'sgl-ghee-rice',
    title: 'Fragrant Ghee Rice & Salna',
    category: 'Evening Mandi',
    availability: 'Morning to Night',
    description: 'Pure-ghee rice topped with roasted cashews and raisins, ideal with Mutton Agni.',
    image: '/images/category-ghee-rice-editorial.jpg',
    alt: 'Fragrant Ghee Rice in hammered copper vessel',
  },
];

export function Signature() {
  return (
    <PageTransition>
      <SeoHead
        title="Signature Dishes & Culinary Craft | MSK Shahul Bhai Biryani"
        description="Explore MSK Shahul Bhai Biryani’s evening Mandi Specials from 6:30 PM, copper handi dum Biryani Collection, and Malabar Chukka spice heritage in Tirunelveli."
      />

      {/* Editorial Signature Hero — Full-Bleed Background Image + Frosted Glass Card */}
      <section className="relative overflow-hidden border-b border-[#39291F]/15 bg-[#24160E] pt-28 pb-16 sm:pt-36 sm:pb-20">
        <img
          src="/images/msk-shahul-bhai-whole-spice-biryani-craft.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#39291F]/55 via-[#39291F]/35 to-[#FFF9F0]/80"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] border border-[#FFF9F0]/70 bg-[#FFF9F0]/72 p-6 shadow-[0_32px_80px_-24px_rgba(25,11,6,0.45)] backdrop-blur-xl sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <EditorialHeading
                  eyebrow="Culinary Craft From The Handi"
                  title="Signature Dishes &"
                  accent="House Specialities"
                  description="An editorial showcase dedicated to MSK Shahul Bhai Biryani’s slow-cooked copper handi dum biryanis, freshly prepared evening Arabian-style Mandi from 6:30 PM onwards, and aromatic Malabar spice heritage."
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C46B45] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
                  >
                    <span>Browse Full Menu</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello MSK Shahul Bhai Biryani, I would like to enquire about today’s Signature Dishes & Evening Mandi.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#39291F]/20 bg-[#FFF9F0]/90 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#39291F] uppercase transition-colors hover:border-[#C46B45] hover:text-[#C46B45]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#C46B45]" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <VideoGlassCard variant="signature" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Hero Chapters */}
      <section className="bg-[#FFF9F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-5 sm:px-8 lg:px-10">
          {SIGNATURE_SHOWCASES.map((sig, idx) => {
            const isReversed = idx % 2 === 1;
            const isEvening = sig.availability.includes('6:30 PM');

            return (
              <motion.article
                key={sig.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="group relative overflow-hidden rounded-[2rem] border border-[#FFF9F0]/80 bg-[#FFF9F0]/45 p-2.5 shadow-[0_24px_60px_-24px_rgba(57,41,31,0.28)] backdrop-blur-xl">
                    <div className="overflow-hidden rounded-[1.5rem] border border-[#39291F]/10">
                      <img
                        src={sig.image}
                        alt={sig.imageAlt}
                        loading="lazy"
                        className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#C46B45] uppercase">
                    {isEvening ? (
                      <MoonStar className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    <span>{sig.eyebrow}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl leading-[1.1] font-bold text-[#39291F] sm:text-4xl lg:text-[2.75rem]">
                    {sig.title}
                  </h2>
                  <p className="mt-2 font-serif text-lg italic text-[#C46B45]">{sig.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#39291F]/80 sm:text-base">
                    {sig.description}
                  </p>

                  {/* Authentic Featured Dishes */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {sig.highlights.map((dish) => (
                      <span
                        key={dish}
                        className="rounded-full border border-[#C46B45]/30 bg-[#F2E5D0]/65 px-3.5 py-1.5 text-xs font-semibold text-[#39291F]"
                      >
                        {dish}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#39291F]/10 pt-6">
                    <Link
                      to={sig.menuCategoryAnchor}
                      className="inline-flex items-center gap-2 rounded-full bg-[#C46B45] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
                    >
                      <span>Explore In Menu</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello MSK Shahul Bhai Biryani, I would like to enquire about ${sig.title}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#39291F] uppercase hover:text-[#C46B45]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#C46B45]" />
                      <span>Enquire Availability</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Featured Signature Dishes Gallery (Framer ProjectGalleryLine) */}
      <section className="border-t border-[#39291F]/10 bg-[#F2E5D0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <EditorialHeading
              eyebrow="Signature Dish Showcase"
              title="House Favourites"
              accent="In Focus"
              description="Browse our most sought-after biryanis, evening Mandi platters, and flame-grilled specialities in full-screen detail."
            />
          </div>

          <ProjectGalleryLine
            items={SIGNATURE_GALLERY_ITEMS}
            columns={3}
            aspectRatio="4 / 3"
            showDescriptions
          />
        </div>
      </section>
    </PageTransition>
  );
}
