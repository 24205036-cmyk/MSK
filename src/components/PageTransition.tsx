import React from 'react';
import { motion } from 'framer-motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface EditorialHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function EditorialHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
}: EditorialHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-4 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#C46B45] uppercase ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-7 bg-[#C46B45]/70" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCenter && <span className="h-px w-7 bg-[#C46B45]/70" aria-hidden="true" />}
      </div>
      <h2 className="font-serif text-3xl leading-[1.08] font-bold tracking-tight text-[#39291F] sm:text-5xl lg:text-[3.25rem]">
        {title}{' '}
        {accent && <em className="font-normal italic text-[#C46B45]">{accent}</em>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed text-[#39291F]/75 sm:text-base ${
            isCenter ? 'mx-auto max-w-xl' : 'max-w-xl'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
