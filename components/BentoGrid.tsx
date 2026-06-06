'use client';
import { motion } from 'framer-motion';

export interface BentoItem {
  id: string;
  title: string;
  description: string;
  stat?: string;
  statLabel?: string;
  image?: string;
  variant?: 'featured' | 'stat' | 'default';
}

interface BentoGridProps {
  items: BentoItem[];
}

export default function BentoGrid({ items }: BentoGridProps) {
  const [featured, top, bottom] = items;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 gap-4 min-h-[480px]">
      {/* Featured cell: tall left, image background */}
      {featured && (
        <motion.article
          className="relative lg:row-span-2 rounded-2xl overflow-hidden min-h-[280px] lg:min-h-0"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={featured.image ?? 'https://picsum.photos/seed/falatex-textile-factory/700/900'}
            alt="Planta de produccion Falatex"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Always dark overlay so text stays legible regardless of theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="relative z-10 flex flex-col justify-end h-full p-8">
            <span className="text-[11px] font-mono text-accent tracking-[0.18em] uppercase mb-3">
              {featured.stat ?? '120,000'}
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight mb-2">
              {featured.title}
            </h3>
            <p className="text-sm text-white/65 leading-relaxed max-w-[340px]">
              {featured.description}
            </p>
          </div>
        </motion.article>
      )}

      {/* Top right: stat cell */}
      {top && (
        <motion.article
          className="rounded-2xl bg-accent/10 border border-accent/20 p-8 flex flex-col justify-between"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div>
            <p className="text-[11px] font-mono text-accent tracking-[0.18em] uppercase mb-4">
              {top.statLabel ?? 'Logistica'}
            </p>
            <h3 className="text-xl font-bold text-text mb-2">{top.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{top.description}</p>
          </div>
          {top.stat && (
            <p className="text-5xl font-bold text-text tracking-tighter mt-6">
              {top.stat}
            </p>
          )}
        </motion.article>
      )}

      {/* Bottom right: default cell */}
      {bottom && (
        <motion.article
          className="rounded-2xl bg-surface-2 border border-border p-8 flex flex-col justify-between"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div>
            <p className="text-[11px] font-mono text-text-muted tracking-[0.18em] uppercase mb-4">
              {bottom.statLabel ?? 'Calidad'}
            </p>
            <h3 className="text-xl font-bold text-text mb-2">{bottom.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{bottom.description}</p>
          </div>
          {bottom.stat && (
            <p className="text-4xl font-bold text-text tracking-tighter mt-6">
              {bottom.stat}
            </p>
          )}
        </motion.article>
      )}
    </div>
  );
}
