import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, MoonStar, Search, UtensilsCrossed, X } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menu';
import { BRAND, PHONE_LINES, buildWhatsAppUrl } from '../data/brand';
import { FoodCard } from '../components/FoodCard';
import { EditorialHeading, PageTransition } from '../components/PageTransition';
import { SeoHead } from '../components/SeoHead';
import { VideoGlassCard } from '../components/VideoGlassCard';
import { ProjectGalleryLine, ProjectGalleryItem } from '../components/ProjectGalleryLine';
import { WhatsAppIcon } from '../components/Icons';

const MENU_GALLERY_ITEMS: ProjectGalleryItem[] = [
  {
    id: 'mgl-chicken-biryani',
    title: 'Chicken Biryani',
    category: 'Biryani',
    availability: 'Morning to Night',
    description: 'Signature chicken dum biryani layered with aromatic whole spices and fresh herbs.',
    image: '/images/menu/msk-shahul-bhai-chicken-biryani-tirunelveli.webp',
    alt: 'Chicken Biryani garnished with whole spices at MSK Shahul Bhai Biryani',
  },
  {
    id: 'mgl-mutton-biryani',
    title: 'Mutton Biryani',
    category: 'Biryani',
    availability: 'Morning to Night',
    description: 'Slow-cooked tender mutton dum biryani served hot with onion raita and salna.',
    image: '/images/menu/msk-shahul-bhai-mutton-biryani-tirunelveli.webp',
    alt: 'Mutton Biryani served hot with onion raita and traditional salna',
  },
  {
    id: 'mgl-arabian-mandi',
    title: 'Arabian Alfaham Mandi',
    category: 'Arabian Mandi',
    availability: 'From 6:30 PM',
    description: 'Charcoal-grilled Arabian chicken over fragrant long-grain mandi rice.',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Arabian Alfaham Mandi served fresh from 6:30 PM onwards',
  },
  {
    id: 'mgl-grilled-chicken',
    title: 'Grilled Chicken',
    category: 'Grilled & Fried',
    availability: 'Morning to Night',
    description: 'Flame-roasted chicken glazed with herb marinade and charred lemon.',
    image: '/images/menu/msk-shahul-bhai-grilled-chicken-melapalayam.webp',
    alt: 'Grilled Chicken flame-roasted with herb marinade',
  },
  {
    id: 'mgl-special-gravies',
    title: 'Special Mutton & Salna Gravies',
    category: 'Special Gravies',
    availability: 'Morning to Night',
    description: 'Slow-simmered Mutton Agni, Masala Gravy, and traditional copper-bowl salna.',
    image: '/images/msk-shahul-bhai-biryani-salna-gravy-tirunelveli.webp',
    alt: 'Traditional Mutton Agni and Salna gravies in copper bowls',
  },
  {
    id: 'mgl-malabar-chukka',
    title: 'Malabar Chukka & Chicken 65',
    category: 'Chukka & Starters',
    availability: 'Morning to Night',
    description: 'Pepper-roasted Malabar Chukka and crisp fried starters with curry leaves.',
    image: '/images/category-malabar-chukka-editorial.jpg',
    alt: 'Spicy Malabar Chukka served in a hammered copper kadai',
  },
];

type TimingFilter = 'all' | 'morning-to-night' | 'evening-mandi';

export function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [timingFilter, setTimingFilter] = useState<TimingFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_CATEGORIES.filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .filter((cat) => {
        if (timingFilter === 'evening-mandi') return Boolean(cat.isEveningSpecial);
        if (timingFilter === 'morning-to-night') return !cat.isEveningSpecial;
        return true;
      })
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, timingFilter, query]);

  const totalVisibleDishes = filteredCategories.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <PageTransition>
      <SeoHead
        title="Our Menu | Biryani, Evening Mandi & Special Dishes | MSK Shahul Bhai Biryani"
        description="Explore the authentic MSK Shahul Bhai Biryani menu in Melapalayam, Tirunelveli: evening Mandi from 6:30 PM, 8 biryanis, rice varieties, gravies, Malabar Chukka & grills."
      />

      {/* Editorial Menu Header — Full-Bleed Background Image + Frosted Glass Card */}
      <section className="relative overflow-hidden border-b border-[#39291F]/15 bg-[#24160E] pt-28 pb-14 sm:pt-36 sm:pb-16">
        <img
          src="/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#39291F]/55 via-[#39291F]/35 to-[#F2E5D0]/85"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="rounded-[2rem] border border-[#FFF9F0]/70 bg-[#FFF9F0]/75 p-6 shadow-[0_32px_80px_-24px_rgba(25,11,6,0.45)] backdrop-blur-xl sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <EditorialHeading
                  eyebrow="Melapalayam Kitchen · Authentic Offerings"
                  title="Our Culinary"
                  accent="Menu"
                  description="Crafted fresh from morning to night with whole spices and slow dum technique — plus freshly prepared Arabian-style Mandi served every evening from 6:30 PM onwards."
                />

                <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#C46B45]/25 bg-[#FFF9F0]/80 px-4 py-3 text-xs text-[#39291F]/80 backdrop-blur-sm">
                  <span className="font-semibold text-[#39291F]">
                    Direct Restaurant Hospitality:
                  </span>
                  <span>{BRAND.orderingNotice}</span>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello MSK Shahul Bhai Biryani, I would like to check today’s menu availability & pricing.'
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] text-[#C46B45] uppercase hover:text-[#A64F32]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp ({PHONE_LINES[0].display})</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <VideoGlassCard variant="menu" />
              </div>
            </div>
          </div>

          {/* Interactive Category Tabs + Timing Filter + Search */}
          <div className="mt-8 space-y-5 rounded-3xl border border-[#FFF9F0]/60 bg-[#FFF9F0]/90 p-4 shadow-sm backdrop-blur-md sm:p-6">
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#C46B45] text-[#FFF9F0] shadow-xs'
                    : 'bg-[#F2E5D0]/70 text-[#39291F] hover:bg-[#F2E5D0]'
                }`}
              >
                All Categories (29)
              </button>
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#C46B45] text-[#FFF9F0] shadow-xs'
                      : 'bg-[#F2E5D0]/70 text-[#39291F] hover:bg-[#F2E5D0]'
                  }`}
                >
                  {cat.isEveningSpecial && <MoonStar className="h-3 w-3" />}
                  <span>
                    {cat.navLabel} ({cat.items.length})
                  </span>
                </button>
              ))}
            </div>

            {/* Search & Availability Row */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#39291F]/10 pt-4 sm:flex-row sm:items-center">
              <div className="relative max-w-sm flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C46B45]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search biryani, mandi, chukka, grilled..."
                  aria-label="Search menu dishes"
                  className="w-full rounded-full border border-[#39291F]/15 bg-[#F2E5D0]/45 py-2.5 pr-9 pl-10 text-sm text-[#39291F] placeholder:text-[#39291F]/50 focus:border-[#C46B45] focus:bg-[#FFF9F0] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-[#39291F]/60 hover:text-[#C46B45]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimingFilter('all')}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    timingFilter === 'all'
                      ? 'bg-[#39291F] text-[#FFF9F0]'
                      : 'border border-[#39291F]/15 text-[#39291F]/80 hover:border-[#C46B45]'
                  }`}
                >
                  All Hours
                </button>
                <button
                  type="button"
                  onClick={() => setTimingFilter('morning-to-night')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    timingFilter === 'morning-to-night'
                      ? 'bg-[#39291F] text-[#FFF9F0]'
                      : 'border border-[#39291F]/15 text-[#39291F]/80 hover:border-[#C46B45]'
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  <span>Morning to Night</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTimingFilter('evening-mandi')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    timingFilter === 'evening-mandi'
                      ? 'bg-[#C46B45] text-[#FFF9F0]'
                      : 'border border-[#C46B45]/35 text-[#C46B45] hover:bg-[#C46B45]/10'
                  }`}
                >
                  <MoonStar className="h-3 w-3" />
                  <span>From 6:30 PM</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Menu Showcase (Framer ProjectGalleryLine) */}
      <section className="border-b border-[#39291F]/10 bg-[#FFF9F0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-8">
            <EditorialHeading
              eyebrow="Visual Dish Index"
              title="Signature"
              accent="Menu Highlights"
              description="Filter our flagship offerings below and click any dish photograph to inspect details or enquire directly."
            />
          </div>

          <ProjectGalleryLine
            items={MENU_GALLERY_ITEMS}
            columns={3}
            aspectRatio="4 / 3"
            showDescriptions
          />
        </div>
      </section>

      {/* Editorial Menu Sections */}
      <section className="bg-[#F2E5D0] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:px-10">
          {filteredCategories.length === 0 ? (
            <div className="rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] p-12 text-center">
              <UtensilsCrossed className="mx-auto h-10 w-10 text-[#C46B45]" />
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#39291F]">
                No dishes match your filter
              </h2>
              <p className="mt-2 text-sm text-[#39291F]/70">
                Reset your search or category selection to view all 29 dishes.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('all');
                  setTimingFilter('all');
                  setQuery('');
                }}
                className="mt-6 rounded-full bg-[#C46B45] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF9F0] uppercase hover:bg-[#A64F32]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div key={category.id} id={`category-${category.id}`} className="scroll-mt-28">
                {/* Editorial Category Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#39291F]/15 pb-6 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#C46B45] uppercase">
                      {category.isEveningSpecial ? (
                        <MoonStar className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      <span>{category.availabilityLabel}</span>
                    </div>
                    <h2 className="mt-2 font-serif text-3xl font-bold text-[#39291F] sm:text-4xl">
                      {category.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#39291F]/75">
                      {category.description}
                    </p>
                  </div>
                  <span className="self-start rounded-full border border-[#39291F]/15 bg-[#FFF9F0] px-4 py-1.5 text-xs font-semibold text-[#39291F] md:self-auto">
                    {category.items.length} {category.items.length === 1 ? 'Dish' : 'Dishes'}
                  </span>
                </div>

                {/* Asymmetric Editorial Grid: Lead dish featured wider, rest flow cleanly */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item, idx) => (
                    <FoodCard
                      key={item.id}
                      item={item}
                      variant={idx === 0 && category.items.length > 2 ? 'featured' : 'editorial'}
                      index={idx}
                    />
                  ))}
                </div>
              </div>
            ))
          )}

          {/* Subtle Count Footer Note */}
          {filteredCategories.length > 0 && (
            <div className="rounded-2xl border border-[#C46B45]/25 bg-[#FFF9F0] px-6 py-4 text-center text-xs text-[#39291F]/75">
              Showing <strong className="text-[#39291F]">{totalVisibleDishes}</strong> authentic
              offerings. For today’s plate availability, portion prices, or bulk handi orders,
              please visit us in Melapalayam or reach out on WhatsApp.
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
