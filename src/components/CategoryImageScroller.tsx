import { useEffect, useRef, useState, startTransition } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

export interface CategorySlideItem {
  id: string;
  categoryId: string;
  title: string;
  subtitle: string;
  availability: string;
  isEveningSpecial?: boolean;
  dishCount: string;
  image: string;
  alt: string;
}

const SIX_CATEGORY_SLIDES: CategorySlideItem[] = [
  {
    id: 'cat-slide-biryani',
    categoryId: 'biryani',
    title: 'Biryani Collection',
    subtitle:
      'Eight signature varieties including Mutton, Chicken, Fish, Prawn, Hyderabadi, Egg, White & Thokku Biryani cooked in aromatic whole spices.',
    availability: 'Morning to Night',
    dishCount: '8 Varieties',
    image: '/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp',
    alt: 'Steaming copper handi of authentic biryani at MSK Shahul Bhai Biryani Tirunelveli',
  },
  {
    id: 'cat-slide-mandi',
    categoryId: 'mandi',
    title: 'Arabian Mandi Specials',
    subtitle:
      'Slow-roasted Chicken Mandi, Alfaham Mandi, Fish Mandi, Golden Mandi & Masala Peri Peri Mandi served over fragrant long-grain rice.',
    availability: 'Available from 6:30 PM',
    isEveningSpecial: true,
    dishCount: '5 Evening Specials',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Alfaham Mandi served fresh from 6:30 PM onwards at MSK Shahul Bhai Biryani Melapalayam',
  },
  {
    id: 'cat-slide-chukka',
    categoryId: 'malabar-chukka',
    title: 'Malabar Chukka Specials',
    subtitle:
      'Dry-roasted South Indian Chicken & Mutton Chukka tossed with freshly cracked black pepper, shallots, and crisp curry leaves.',
    availability: 'Morning to Night',
    dishCount: '2 Spicy Roasts',
    image: '/images/category-malabar-chukka-editorial.jpg',
    alt: 'Malabar Chukka served in a hammered copper kadai with roasted shallots and curry leaves',
  },
  {
    id: 'cat-slide-grilled',
    categoryId: 'fried-grilled',
    title: 'Fried & Grilled Specials',
    subtitle:
      'Charcoal-grilled Alfaham & Tandoori Chicken alongside crisp Chicken 65, Golden 65, Green 65, and Agara Red Spicy Chicken.',
    availability: 'Morning to Night',
    dishCount: '7 Starters & Grills',
    image: '/images/menu/msk-shahul-bhai-chicken-65-tirunelveli.webp',
    alt: 'Crisp Chicken 65 plated on dark slate with fried curry leaves and charred lime',
  },
  {
    id: 'cat-slide-gravies',
    categoryId: 'mutton-gravy',
    title: 'Agni & Masala Gravies',
    subtitle:
      'Slow-simmered Mutton & Chicken Agni and Masala gravies blending dark-roasted spices and tender cuts to pair with rice or biryani.',
    availability: 'Morning to Night',
    dishCount: '4 Signature Gravies',
    image: '/images/msk-shahul-bhai-biryani-salna-gravy-tirunelveli.webp',
    alt: 'Hammered copper bowls of slow-simmered Mutton Agni and traditional Salna gravies',
  },
  {
    id: 'cat-slide-rice',
    categoryId: 'rice',
    title: 'Fragrant Rice Varieties',
    subtitle:
      'Cashew-garnished Ghee Rice, curry-leaf tempered Coconut Rice, and steaming fluffy White Rice crafted to accompany every gravy.',
    availability: 'Morning to Night',
    dishCount: '3 Classic Pairings',
    image: '/images/category-ghee-rice-editorial.jpg',
    alt: 'Fragrant Ghee Rice served in a hammered copper vessel with roasted cashews and raisins',
  },
];

export function CategoryImageScroller({ onSkipToStory }: { onSkipToStory?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setScrollProgress(latest);
      const total = SIX_CATEGORY_SLIDES.length;
      const nextIndex = Math.min(Math.floor(latest * total), total - 1);
      startTransition(() => {
        setActiveIndex(nextIndex);
      });
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section
      ref={containerRef}
      aria-label="MSK Shahul Bhai Biryani 6 Category Home Introduction"
      className="relative h-[480svh] bg-[#F2E5D0]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#39291F]">
        {/* Full-bleed cross-fading category imagery */}
        {SIX_CATEGORY_SLIDES.map((item, index) => {
          const isActive = activeIndex === index;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: index === 0 ? 1 : 0, scale: index === 0 ? 1 : 1.02 }}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.02,
              }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{
                pointerEvents: isActive ? 'auto' : 'none',
                zIndex: isActive ? 1 : 0,
              }}
              className="absolute inset-0 h-full w-full"
            >
              <img
                src={item.image}
                alt={item.alt}
                draggable={false}
                loading={index === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover object-center select-none"
              />
              {/* Warm Editorial Scrim preserving Champagne & Espresso luxury readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A1B12]/72 via-[#39291F]/38 to-[#2A1B12]/82" />
            </motion.div>
          );
        })}

        {/* Top Skip Intro Control */}
        {onSkipToStory && (
          <div className="pointer-events-none absolute inset-x-0 top-20 z-10 mx-auto flex max-w-7xl justify-end px-5 sm:top-24 sm:px-8 lg:px-10">
            <button
              type="button"
              onClick={onSkipToStory}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#F2E5D0]/35 bg-[#FFF9F0]/90 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#39291F] uppercase shadow-sm transition-colors hover:bg-[#C46B45] hover:text-[#FFF9F0]"
            >
              <span>Skip Intro</span>
              <ArrowDown className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Center Category Storytelling Overlay (animated sequentially after image) */}
        <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-5 pt-10 sm:px-8">
          <div className="relative w-full max-w-4xl text-center">
            {SIX_CATEGORY_SLIDES.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: index === 0 ? 1 : 0, y: index === 0 ? 0 : 18 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 18,
                  }}
                  transition={{ duration: 0.55, ease: 'easeOut', delay: isActive ? 0.16 : 0 }}
                  style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                  className={
                    isActive
                      ? 'relative mx-auto flex flex-col items-center'
                      : 'pointer-events-none absolute inset-0 flex flex-col items-center justify-center'
                  }
                >
                  <h1 className="font-serif text-4xl leading-[1.02] font-bold tracking-tight text-[#FFF9F0] drop-shadow-[0_6px_24px_rgba(57,41,31,0.75)] sm:text-6xl lg:text-[4.65rem]">
                    {item.title}
                  </h1>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F2E5D0]/95 drop-shadow-[0_2px_10px_rgba(57,41,31,0.85)] sm:text-lg">
                    {item.subtitle}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      to={`/menu?category=${item.categoryId}`}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#C46B45] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#A64F32]"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                      to="/about"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F2E5D0]/50 bg-[#39291F]/55 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF9F0] uppercase backdrop-blur-md transition-colors hover:border-[#FFF9F0] hover:bg-[#39291F]/80"
                    >
                      <span>Discover Our Story</span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1 bg-[#FFF9F0]/15"
        >
          <div
            className="h-full origin-left bg-[#C46B45] transition-transform duration-150"
            style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }}
          />
        </div>
      </div>
    </section>
  );
}
