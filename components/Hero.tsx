'use client';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-ink">
      {/* Factory background — real Falatex plant photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/falatex-planta-general.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Dark scrim so text stays legible — independent of page theme */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

      {/* Content: left-aligned */}
      <div className="relative z-10 flex flex-col justify-center min-h-[100dvh] px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto pt-16 pb-16">
        <div className="max-w-[620px]">
          <motion.span
            className="inline-block text-[11px] font-mono text-accent tracking-[0.2em] uppercase mb-5"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Manufactura Textil - Colombia
          </motion.span>

          <motion.h1
            className="text-5xl md:text-6xl lg:text-[68px] font-bold text-white leading-none tracking-tighter mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Precision a escala industrial.
          </motion.h1>

          <motion.p
            className="text-base md:text-lg text-white/70 leading-relaxed mb-10 max-w-[480px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            120,000 unidades mensuales para marcas globales. Maquinaria CNC de ultima generacion y certificacion ISO 9001.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <a
              href="#contacto"
              className="inline-block bg-accent text-white px-7 py-3.5 rounded-lg font-medium text-sm hover:bg-accent-dim transition-colors active:scale-[0.98]"
            >
              Solicitar cotizacion
            </a>
            <a
              href="#capacidades"
              className="inline-block border border-white/25 text-white/70 px-7 py-3.5 rounded-lg font-medium text-sm hover:text-white hover:border-white/50 transition-colors"
            >
              Ver capacidades
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
