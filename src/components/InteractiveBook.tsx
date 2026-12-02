import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { BRAND } from '../data/brand';

export interface BookPageData {
  id: string;
  type: 'cover' | 'photo' | 'back';
  title: string;
  subtitle?: string;
  caption?: string;
  image?: string;
  pageNumber?: string;
}

const BOOK_PAGES: BookPageData[] = [
  {
    id: 'front-cover',
    type: 'cover',
    title: 'MSK Shahul Bhai Biryani',
    subtitle: 'The Culinary Chronicle · Est. 2016',
    caption: 'A Decade of Flavour. A Tradition of Trust.',
  },
  {
    id: 'page-01',
    type: 'photo',
    pageNumber: '01',
    title: 'From the Copper Handi',
    subtitle: 'Biryani Collection · Morning to Night',
    caption: 'Served hot at the table with aromatic steam and balanced whole spices.',
    image: '/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp',
  },
  {
    id: 'page-02',
    type: 'photo',
    pageNumber: '02',
    title: 'Copper Dum Mutton Biryani',
    subtitle: 'Slow-Layered Craft',
    caption: 'Tender slow-cooked mutton sealed in traditional hammered copper vessels.',
    image: '/images/msk-shahul-bhai-dum-mutton-biryani-tirunelveli.webp',
  },
  {
    id: 'page-03',
    type: 'photo',
    pageNumber: '03',
    title: 'Evening Alfaham Mandi',
    subtitle: '6:30 PM Onwards · Melapalayam',
    caption: 'Charcoal-grilled Arabian chicken layered over fragrant long-grain mandi rice.',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
  },
  {
    id: 'page-04',
    type: 'photo',
    pageNumber: '04',
    title: 'Malabar Chukka Specials',
    subtitle: 'Signature Spice Roast',
    caption: 'Pan-roasted with crushed black pepper, shallots, and crisp curry leaves.',
    image: '/images/category-malabar-chukka-editorial.jpg',
  },
  {
    id: 'page-05',
    type: 'photo',
    pageNumber: '05',
    title: 'Whole Spice & Saffron Craft',
    subtitle: 'Kitchen Heritage',
    caption: 'Star anise, green cardamom, cinnamon bark, cloves, and warm saffron.',
    image: '/images/msk-shahul-bhai-whole-spice-biryani-craft.webp',
  },
  {
    id: 'page-06',
    type: 'photo',
    pageNumber: '06',
    title: 'Melapalayam Dining Room',
    subtitle: 'Warm Hospitality',
    caption: 'A candlelit dining setting crafted for unhurried family meals together.',
    image: '/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp',
  },
  {
    id: 'page-07',
    type: 'photo',
    pageNumber: '07',
    title: 'Grand Wedding Catering',
    subtitle: 'MSK Catering Service',
    caption: 'Hammered copper handis and festive banquet spreads across Tirunelveli.',
    image: '/images/msk-shahul-bhai-wedding-catering-tirunelveli.webp',
  },
  {
    id: 'page-08',
    type: 'photo',
    pageNumber: '08',
    title: 'Celebration Feast Platter',
    subtitle: 'Shared Traditions',
    caption: 'Biryani served alongside crisp starters, cooling raita, and traditional salna.',
    image: '/images/msk-shahul-bhai-feast-platter-tirunelveli.webp',
  },
  {
    id: 'back-cover',
    type: 'back',
    title: 'Visit Us in Melapalayam',
    subtitle: 'Tirunelveli, Tamil Nadu 627005',
    caption: BRAND.instagramHandle,
  },
];

function BookPageFace({
  page,
  isBackFace,
}: {
  page: BookPageData;
  isBackFace: boolean;
}) {
  if (page.type === 'cover') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-[#39291F] via-[#2C1E15] to-[#1D120B] p-5 text-center text-[#F2E5D0] sm:p-8">
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C46B45]/45 sm:inset-4" />
        <span className="relative z-10 text-[8px] font-bold tracking-[0.26em] text-[#C46B45] uppercase sm:text-[10px]">
          {page.subtitle}
        </span>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F2E5D0]/50 bg-[#FFF9F0] p-2 shadow-lg sm:h-24 sm:w-24 sm:p-3">
            <img
              src={BRAND.logoWebp}
              alt="MSK Shahul Bhai Biryani Logo"
              className="h-full w-auto object-contain"
              draggable={false}
            />
          </div>
          <h3 className="mt-4 font-serif text-lg leading-tight font-bold text-[#FFF9F0] sm:mt-6 sm:text-3xl">
            {page.title}
          </h3>
          <p className="mt-2 font-serif text-[11px] italic text-[#F2E5D0]/85 sm:text-sm">
            “{page.caption}”
          </p>
        </div>

        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#F2E5D0]/25 bg-[#FFF9F0]/10 px-3 py-1 text-[8px] font-semibold tracking-[0.18em] text-[#F2E5D0] uppercase sm:px-4 sm:py-1.5 sm:text-[10px]">
          <BookOpen className="h-3 w-3 text-[#C46B45]" />
          <span>Tap to Open</span>
        </span>
      </div>
    );
  }

  if (page.type === 'back') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#39291F] via-[#2C1E15] to-[#1D120B] p-5 text-center text-[#F2E5D0] sm:p-8">
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C46B45]/45 sm:inset-4" />
        <div className="relative z-10 flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F2E5D0]/45 bg-[#FFF9F0] p-1.5 sm:h-20 sm:w-20">
            <img
              src={BRAND.logoWebp}
              alt="MSK Crest"
              className="h-full w-auto object-contain"
              draggable={false}
            />
          </div>
          <p className="mt-4 font-serif text-base font-bold text-[#FFF9F0] sm:text-2xl">
            {page.title}
          </p>
          <p className="mt-1 text-[9px] tracking-[0.18em] text-[#C46B45] uppercase sm:text-xs">
            {page.subtitle}
          </p>
          <p className="mt-3 text-[10px] text-[#F2E5D0]/80 sm:text-xs">{page.caption}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#C46B45] px-3.5 py-1.5 text-[8px] font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase sm:text-[10px]">
            <RotateCcw className="h-3 w-3" />
            <span>Tap to Close</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFF9F0] p-2.5 text-[#39291F] sm:p-4">
      <div className="relative flex-1 overflow-hidden rounded-lg border border-[#39291F]/10 bg-[#F2E5D0]">
        {page.image && (
          <img
            src={page.image}
            alt={page.title}
            draggable={false}
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      <div className={`pt-2.5 sm:pt-3.5 ${isBackFace ? 'text-left' : 'text-left'}`}>
        <p className="text-[8px] font-bold tracking-[0.18em] text-[#C46B45] uppercase sm:text-[10px]">
          {page.subtitle}
        </p>
        <h3 className="mt-0.5 font-serif text-sm leading-tight font-bold text-[#39291F] sm:text-xl">
          {page.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-[#39291F]/75 sm:text-xs">
          {page.caption}
        </p>
      </div>
    </div>
  );
}

export function InteractiveBook() {
  // Pair pages into physical two-sided leaves: [frontPage, backPage]
  const leafPairs: [BookPageData, BookPageData][] = [];
  for (let i = 0; i < BOOK_PAGES.length; i += 2) {
    leafPairs.push([BOOK_PAGES[i], BOOK_PAGES[i + 1]]);
  }
  const totalLeaves = leafPairs.length;

  const [flippedCount, setFlippedCount] = useState(0);
  const [dimensions, setDimensions] = useState({ width: 340, height: 470 });

  useEffect(() => {
    const updateSize = () => {
      const vw = window.innerWidth;
      if (vw < 420) {
        setDimensions({ width: 158, height: 225 });
      } else if (vw < 640) {
        setDimensions({ width: 185, height: 265 });
      } else if (vw < 1024) {
        setDimensions({ width: 270, height: 375 });
      } else {
        setDimensions({ width: 340, height: 470 });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const isClosed = flippedCount === 0;
  const isAtEnd = flippedCount >= totalLeaves;

  const handleBookClick = () => {
    if (flippedCount < totalLeaves) {
      setFlippedCount((prev) => prev + 1);
    } else {
      setFlippedCount(0);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlippedCount((prev) => Math.max(0, prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (flippedCount < totalLeaves) {
      setFlippedCount((prev) => prev + 1);
    } else {
      setFlippedCount(0);
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFlippedCount(0);
  };

  const borderRadius = dimensions.width < 220 ? 10 : 14;

  return (
    <div className="flex flex-col items-center">
      {/* 3D Perspective Stage */}
      <div
        onClick={handleBookClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleBookClick();
          }
          if (e.key === 'ArrowRight') {
            setFlippedCount((prev) => Math.min(totalLeaves, prev + 1));
          }
          if (e.key === 'ArrowLeft') {
            setFlippedCount((prev) => Math.max(0, prev - 1));
          }
        }}
        aria-label="Interactive MSK Culinary Lookbook — click or use arrows to flip pages"
        style={{
          perspective: 2500,
          height: dimensions.height + 24,
        }}
        className="relative flex w-full cursor-pointer items-center justify-center overflow-visible select-none focus-visible:outline-none"
      >
        <motion.div
          animate={{ x: isClosed ? 0 : dimensions.width / 2 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          style={{
            width: dimensions.width,
            height: dimensions.height,
            position: 'relative',
            transformStyle: 'preserve-3d',
            boxShadow: isClosed
              ? '14px 22px 45px rgba(57, 41, 31, 0.35)'
              : '0px 20px 55px rgba(57, 41, 31, 0.22)',
          }}
        >
          {leafPairs.map(([frontPage, backPage], index) => {
            const isFlipped = index < flippedCount;
            const isFlipping = index === flippedCount - 1 || index === flippedCount;
            const zOffset = isFlipped ? index * 0.6 : (totalLeaves - index) * 0.6;
            const zIndex = isFlipping ? 100 - Math.abs(index - flippedCount) : isFlipped ? index : totalLeaves - index;

            return (
              <motion.div
                key={frontPage.id}
                animate={{ rotateY: isFlipped ? -180 : 0 }}
                initial={{ rotateY: 0 }}
                transition={{
                  duration: 0.72,
                  ease: [0.4, 0, 0.2, 1],
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  zIndex,
                  translateZ: zOffset,
                  willChange: 'transform',
                }}
              >
                {/* Front Face of Leaf */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    borderRadius: `0px ${borderRadius}px ${borderRadius}px 0px`,
                    overflow: 'hidden',
                  }}
                  className="border border-[#39291F]/15 shadow-sm"
                >
                  <BookPageFace page={frontPage} isBackFace={false} />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: '12%',
                      background:
                        'linear-gradient(to right, rgba(35, 22, 14, 0.22), transparent)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>

                {/* Back Face of Leaf */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg) translateZ(0.01px)',
                    borderRadius: `${borderRadius}px 0px 0px ${borderRadius}px`,
                    overflow: 'hidden',
                  }}
                  className="border border-[#39291F]/15 shadow-sm"
                >
                  <BookPageFace page={backPage} isBackFace={true} />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 0,
                      bottom: 0,
                      width: '12%',
                      background:
                        'linear-gradient(to left, rgba(35, 22, 14, 0.22), transparent)',
                      pointerEvents: 'none',
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Controls Bar below Book */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePrev}
          disabled={isClosed}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#39291F]/20 bg-[#FFF9F0] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#39291F] uppercase transition-colors hover:border-[#C46B45] hover:text-[#C46B45] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev Page</span>
        </button>

        <span className="rounded-full bg-[#F2E5D0] px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-[#39291F] uppercase">
          {isClosed
            ? 'Front Cover · Click Book'
            : isAtEnd
              ? 'Back Cover'
              : `Spread ${flippedCount} of ${totalLeaves - 1}`}
        </span>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#C46B45] px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
        >
          <span>{isAtEnd ? 'Close Book' : isClosed ? 'Open Book' : 'Next Page'}</span>
          <ChevronRight className="h-4 w-4" />
        </button>

        {!isClosed && (
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset book to front cover"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#39291F]/15 bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#39291F]/80 transition-colors hover:border-[#C46B45] hover:text-[#C46B45]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
