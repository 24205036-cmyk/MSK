import { motion } from 'framer-motion';
import { MenuItem } from '../data/menu';
import { buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from './Icons';

interface FoodCardProps {
  item: MenuItem;
  variant?: 'featured' | 'editorial';
  index?: number;
}

export function FoodCard({ item, variant = 'editorial', index = 0 }: FoodCardProps) {
  const waHref = buildWhatsAppUrl(
    `Hello MSK Shahul Bhai Biryani, I would like to enquire about ${item.name} (${item.availability}).`
  );

  if (variant === 'featured') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
        className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#C46B45]/25 bg-[#FFF9F0] shadow-[0_18px_45px_-24px_rgba(57,41,31,0.18)] lg:col-span-2 lg:grid-cols-12"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#F2E5D0] lg:col-span-7 lg:aspect-auto lg:min-h-[320px]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            width={item.imageWidth}
            height={item.imageHeight}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#39291F]/25 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#C46B45] uppercase">
              {item.availability}
            </span>
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#39291F] transition-colors group-hover:text-[#C46B45] sm:text-3xl">
              {item.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#39291F]/75">
              {item.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#39291F]/10 pt-4">
            <span className="text-[11px] font-medium text-[#39291F]/65">
              Dine-in &amp; direct counter order
            </span>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#C46B45] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#FFF9F0] uppercase transition-colors hover:bg-[#A64F32]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span>Enquire</span>
            </a>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#39291F]/12 bg-[#FFF9F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#C46B45]/45 hover:shadow-[0_20px_44px_-22px_rgba(57,41,31,0.2)]"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F2E5D0]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            width={item.imageWidth}
            height={item.imageHeight}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#39291F]/20 via-transparent to-transparent" />
        </div>

        <div className="p-5 sm:p-6">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C46B45] uppercase">
            {item.availability}
          </span>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#39291F] transition-colors group-hover:text-[#C46B45]">
            {item.name}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#39291F]/75 sm:text-sm">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="flex items-center justify-between border-t border-[#39291F]/10 pt-3.5">
          <span className="text-[11px] font-medium text-[#39291F]/60">Freshly prepared</span>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-[#C46B45] uppercase transition-colors hover:text-[#A64F32]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
