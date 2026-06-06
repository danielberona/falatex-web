'use client';
import { motion } from 'framer-motion';

const stats = [
  { value: '120K', label: 'unidades', sub: 'por mes' },
  { value: '98%', label: 'entregas', sub: 'a tiempo' },
  { value: '30+', label: 'maquinas', sub: 'CNC activas' },
  { value: '+5K', label: 'clientes', sub: 'satisfechos' },
];

export default function ProductionDashboard() {
  return (
    <section id="produccion" className="bg-surface border-y border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="py-12 px-8 first:pl-0 last:pr-0"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <p className="text-4xl md:text-5xl font-bold text-text tracking-tighter font-mono mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-text-muted">
                {stat.label}{' '}
                <span className="text-text-muted/60">{stat.sub}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
