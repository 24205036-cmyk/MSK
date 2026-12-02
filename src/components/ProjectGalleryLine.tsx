import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from './Icons';

export interface ProjectGalleryItem {
  id: string;
  title: string;
  category: string;
  description?: string;
  availability?: string;
  image: string;
  alt: string;
  focalX?: number;
  focalY?: number;
}

interface GalleryCardProps {
  index: number;
  columns: number;
  children: React.ReactNode;
}

function GalleryCard({ index, columns, children }: GalleryCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      exit={{ opacity: 0, y: 20, transition: { duration: 0.2, ease: 'easeIn' } }}
      transition={{
        duration: 1.2,
        delay: (index % Math.max(columns, 1)) * 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex flex-col gap-2.5"
    >
      {children}
    </motion.div>
  );
}

interface LightboxProps {
  item: ProjectGalleryItem;
  onClose: () => void;
}

function GalleryLightbox({ item, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex cursor-zoom-out items-center justify-center bg-[#190B06]/88 p-5 backdrop-blur-md sm:p-10"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close image preview"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="fixed top-5 right-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F2E5D0]/25 bg-[#FFF9F0]/10 text-[#FFF9F0] transition-colors hover:bg-[#C46B45] sm:top-8 sm:right-8"
      >
        <X className="h-5 w-5" />
      </button>

      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl cursor-default flex-col overflow-hidden rounded-2xl border border-[#F2E5D0]/20 bg-[#FFF9F0] shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
      >
        <div className="relative max-h-[70vh] w-full overflow-hidden bg-[#24160E]">
          <img
            src={item.image}
            alt={item.alt}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>
        <div className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#C46B45] uppercase">
              {item.category}
              {item.availability ? ` · ${item.availability}` : ''}
            </span>
            <h3 className="mt-0.5 font-serif text-xl font-bold text-[#39291F] sm:text-2xl">
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-1 text-xs text-[#39291F]/75 sm:text-sm">{item.description}</p>
            )}
          </div>
          <a
            href={buildWhatsAppUrl(
              `Hello MSK Shahul Bhai Biryani, I would like to enquire about ${item.title}.`
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#C46B45] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32] sm:self-auto"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>Enquire</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface ProjectGalleryLineProps {
  items: ProjectGalleryItem[];
  columns?: 2 | 3;
  aspectRatio?: '4 / 3' | '1 / 1' | '16 / 10';
  allLabel?: string;
  showDescriptions?: boolean;
}

export function ProjectGalleryLine({
  items,
  columns = 3,
  aspectRatio = '4 / 3',
  allLabel = 'ALL',
  showDescriptions = false,
}: ProjectGalleryLineProps) {
  const instanceId = useId();
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabsInView = useInView(tabsRef, { once: true, margin: '0px 0px -50px 0px' });

  const tabs = useMemo(() => {
    const map = new Map<string, string>();
    items.forEach((item) => {
      const trimmed = item.category.trim();
      if (trimmed && !map.has(trimmed.toLowerCase())) {
        map.set(trimmed.toLowerCase(), trimmed);
      }
    });
    return [allLabel, ...Array.from(map.values())];
  }, [items, allLabel]);

  const [activeTab, setActiveTab] = useState(allLabel);
  const [lightboxItem, setLightboxItem] = useState<ProjectGalleryItem | null>(null);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  const filtered = useMemo(() => {
    if (activeTab === allLabel) return items;
    return items.filter(
      (item) => item.category.trim().toLowerCase() === activeTab.toLowerCase()
    );
  }, [items, activeTab, allLabel]);

  const gridColsClass =
    columns === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="flex w-full flex-col gap-8 sm:gap-10">
      {/* Framer ProjectGalleryLine Minimal Underlined Tab Bar */}
      <motion.div
        ref={tabsRef}
        role="group"
        aria-label="Filter items by category"
        initial={{ opacity: 0, y: 15 }}
        animate={tabsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        className="relative flex w-full flex-wrap gap-x-6 gap-y-2 border-b border-[#39291F]/16 pb-[1px]"
      >
        {tabs.map((tab, i) => {
          const isActive = activeTab === tab;
          return (
            <motion.button
              key={tab}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(tab)}
              initial={{ opacity: 0, x: -10 }}
              animate={tabsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.55, delay: 0.14 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`relative cursor-pointer py-2.5 text-xs font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-200 select-none sm:text-[13px] ${
                isActive ? 'text-[#39291F]' : 'text-[#39291F]/48 hover:text-[#C46B45]'
              }`}
            >
              <span>{tab}</span>
              {isActive && (
                <motion.div
                  layoutId={`project-gallery-underline-${instanceId}`}
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  className="absolute right-0 -bottom-[2px] left-0 z-10 h-[2px] bg-[#C46B45]"
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Responsive Clean Gallery Grid */}
      <div className={`grid w-full gap-6 sm:gap-7 ${gridColsClass}`}>
        <AnimatePresence mode="wait">
          {filtered.map((item, i) => (
            <GalleryCard key={`${activeTab}-${item.id}`} index={i} columns={columns}>
              <button
                type="button"
                aria-label={`Open ${item.title} in full screen`}
                onClick={() => setLightboxItem(item)}
                className="group relative w-full shrink-0 cursor-zoom-in overflow-hidden rounded-3xl border border-[#FFF9F0]/80 bg-[#FFF9F0]/45 p-2 shadow-[0_20px_50px_-22px_rgba(57,41,31,0.26)] backdrop-blur-xl focus-visible:outline-2 focus-visible:outline-[#C46B45]"
              >
                <div
                  style={{ aspectRatio }}
                  className="relative w-full overflow-hidden rounded-2xl border border-[#39291F]/10 bg-[#23160E]"
                >
                  <motion.img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.6, ease: [0.22, 0.03, 0.26, 1] }}
                    style={{
                      objectPosition: `${item.focalX ?? 50}% ${item.focalY ?? 50}%`,
                    }}
                    className="block h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#39291F]/28 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
              </button>

              <div className="pt-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold tracking-tight text-[#39291F] sm:text-xl">
                    {item.title}
                  </h3>
                  {item.availability && (
                    <span className="shrink-0 text-[10px] font-semibold tracking-[0.14em] text-[#C46B45] uppercase">
                      {item.availability}
                    </span>
                  )}
                </div>
                {showDescriptions && item.description && (
                  <p className="mt-1 text-xs leading-relaxed text-[#39291F]/72">
                    {item.description}
                  </p>
                )}
              </div>
            </GalleryCard>
          ))}
        </AnimatePresence>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <GalleryLightbox item={lightboxItem} onClose={closeLightbox} />
        )}
      </AnimatePresence>
    </div>
  );
}
