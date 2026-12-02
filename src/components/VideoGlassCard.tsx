import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Pause, Play } from 'lucide-react';

interface ReelScene {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const MENU_REEL_SCENES: ReelScene[] = [
  {
    id: 'menu-reel-1',
    title: 'Copper Handi Dum Biryani',
    subtitle: 'Slow-cooked whole spices · Morning to Night',
    image: '/images/msk-shahul-bhai-biryani-tirunelveli-hero.webp',
    alt: 'Steaming copper handi of authentic dum biryani',
  },
  {
    id: 'menu-reel-2',
    title: 'Arabian Alfaham Mandi',
    subtitle: 'Served fresh daily · From 6:30 PM onwards',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Charcoal-grilled Alfaham Mandi over spiced rice',
  },
  {
    id: 'menu-reel-3',
    title: 'Malabar Chukka – Spicy',
    subtitle: 'Crushed black pepper & curry leaf roast',
    image: '/images/category-malabar-chukka-editorial.jpg',
    alt: 'Malabar Chukka served in a copper kadai',
  },
  {
    id: 'menu-reel-4',
    title: 'Crisp Chicken 65',
    subtitle: 'Fried curry leaves & charred lime',
    image: '/images/menu/msk-shahul-bhai-chicken-65-tirunelveli.webp',
    alt: 'Crisp Chicken 65 on dark slate',
  },
  {
    id: 'menu-reel-5',
    title: 'Mutton Agni & Salna',
    subtitle: 'Slow-simmered traditional gravies',
    image: '/images/msk-shahul-bhai-biryani-salna-gravy-tirunelveli.webp',
    alt: 'Copper bowls of Mutton Agni and Salna gravies',
  },
];

const GALLERY_REEL_SCENES: ReelScene[] = [
  {
    id: 'gal-reel-1',
    title: 'Melapalayam Dining Room',
    subtitle: 'Warm candlelit hospitality · Tirunelveli',
    image: '/images/msk-shahul-bhai-restaurant-melapalayam-ambience.webp',
    alt: 'Candlelit dining interior at MSK Shahul Bhai Biryani',
  },
  {
    id: 'gal-reel-2',
    title: 'Wedding Banquet Spread',
    subtitle: 'MSK Catering Service · Grand Celebrations',
    image: '/images/msk-shahul-bhai-wedding-catering-tirunelveli.webp',
    alt: 'Wedding catering biryani copper handis',
  },
  {
    id: 'gal-reel-3',
    title: 'Celebration Feast Platter',
    subtitle: 'Biryani, crisp starters & traditional salna',
    image: '/images/msk-shahul-bhai-feast-platter-tirunelveli.webp',
    alt: 'Celebration feast platter at MSK Shahul Bhai Biryani',
  },
  {
    id: 'gal-reel-4',
    title: 'Whole Spice & Saffron Craft',
    subtitle: 'Star anise, green cardamom & cinnamon bark',
    image: '/images/msk-shahul-bhai-whole-spice-biryani-craft.webp',
    alt: 'Whole spices and saffron preparation',
  },
  {
    id: 'gal-reel-5',
    title: 'Fragrant Ghee Rice',
    subtitle: 'Roasted cashews, raisins & caramelized onions',
    image: '/images/category-ghee-rice-editorial.jpg',
    alt: 'Ghee Rice in a hammered copper vessel',
  },
];

const SIGNATURE_REEL_SCENES: ReelScene[] = [
  {
    id: 'sig-reel-1',
    title: 'Copper Handi Mutton Dum Biryani',
    subtitle: 'Slow-cooked craft · Morning to Night',
    image: '/images/msk-shahul-bhai-dum-mutton-biryani-tirunelveli.webp',
    alt: 'Mutton Dum Biryani in hammered copper handi',
  },
  {
    id: 'sig-reel-2',
    title: 'Evening Alfaham Mandi',
    subtitle: 'Served fresh daily · From 6:30 PM onwards',
    image: '/images/menu/msk-shahul-bhai-alfaham-mandi-tirunelveli.webp',
    alt: 'Arabian Alfaham Mandi over spiced rice',
  },
  {
    id: 'sig-reel-3',
    title: 'Malabar Chukka – Spicy',
    subtitle: 'Crushed black pepper & curry leaf roast',
    image: '/images/category-malabar-chukka-editorial.jpg',
    alt: 'Malabar Chukka in copper kadai',
  },
  {
    id: 'sig-reel-4',
    title: 'Charcoal Grilled Chicken',
    subtitle: 'Flame-roasted with herbs & charred lemon',
    image: '/images/menu/msk-shahul-bhai-grilled-chicken-melapalayam.webp',
    alt: 'Flame-roasted grilled chicken with herbs',
  },
  {
    id: 'sig-reel-5',
    title: 'Celebration Feast Platter',
    subtitle: 'Starters, salna & copper handi biryani',
    image: '/images/msk-shahul-bhai-feast-platter-tirunelveli.webp',
    alt: 'Celebration feast platter at MSK Shahul Bhai Biryani',
  },
];

interface VideoGlassCardProps {
  variant: 'menu' | 'gallery' | 'signature';
  videoSrc?: string;
}

export function VideoGlassCard({ variant, videoSrc }: VideoGlassCardProps) {
  const scenes =
    variant === 'menu'
      ? MENU_REEL_SCENES
      : variant === 'signature'
        ? SIGNATURE_REEL_SCENES
        : GALLERY_REEL_SCENES;
  const badgeLabel =
    variant === 'menu'
      ? 'Kitchen Reel'
      : variant === 'signature'
        ? 'Signature Reel'
        : 'Visual Reel';

  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!isPlaying || videoSrc) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % scenes.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, scenes.length, videoSrc]);

  const current = scenes[index];

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-[#FFF9F0]/75 bg-[#FFF9F0]/45 p-2.5 shadow-[0_24px_60px_-20px_rgba(57,41,31,0.28)] backdrop-blur-xl">
      {/* Subtle top-left glass specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-[#FFF9F0]/45 via-transparent to-[#C46B45]/10"
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] border border-[#39291F]/12 bg-[#23160E]">
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <AnimatePresence mode="sync">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{
                opacity: 1,
                scale: isPlaying ? 1.1 : 1.02,
                x: isPlaying ? (index % 2 === 0 ? -8 : 8) : 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.85, ease: 'easeInOut' },
                scale: { duration: 3.8, ease: 'linear' },
                x: { duration: 3.8, ease: 'linear' },
              }}
              className="absolute inset-0 h-full w-full"
            >
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Warm cinematic vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E120B]/85 via-[#1E120B]/15 to-[#1E120B]/35"
        />

        {/* Top Frosted Glass Status Pill */}
        <div className="absolute top-3 right-3 left-3 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFF9F0]/30 bg-[#39291F]/55 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#FFF9F0] uppercase backdrop-blur-md">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-[#C46B45] ${
                isPlaying ? 'animate-pulse' : ''
              }`}
            />
            <span>{badgeLabel}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF9F0]/25 bg-[#39291F]/55 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#F2E5D0] backdrop-blur-md">
            <Film className="h-3 w-3 text-[#C46B45]" />
            <span>
              0{index + 1} / 0{scenes.length}
            </span>
          </span>
        </div>

        {/* Bottom Frosted Glass HUD Controls & Progress */}
        <div className="absolute right-3 bottom-3 left-3 z-10 rounded-xl border border-[#FFF9F0]/25 bg-[#39291F]/60 px-3.5 py-2.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-bold text-[#FFF9F0] sm:text-base">
                {current.title}
              </p>
              <p className="truncate text-[10px] text-[#F2E5D0]/85">{current.subtitle}</p>
            </div>

            {!videoSrc && (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause culinary reel' : 'Play culinary reel'}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FFF9F0]/30 bg-[#C46B45] text-[#FFF9F0] transition-colors hover:bg-[#A64F32]"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>

          {/* Clickable scene progress bars */}
          {!videoSrc && (
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {scenes.map((scene, i) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Jump to ${scene.title}`}
                  className="h-1 cursor-pointer overflow-hidden rounded-full bg-[#FFF9F0]/25"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      i === index
                        ? 'w-full bg-[#C46B45]'
                        : i < index
                          ? 'w-full bg-[#F2E5D0]/70'
                          : 'w-0'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
