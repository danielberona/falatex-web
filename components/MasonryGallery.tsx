'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  { src: '/images/falatex-planta-proceso.jpg',    alt: 'Proceso de tratamiento de jeans en planta' },
  { src: '/images/falatex-almacen-stock.jpg',     alt: 'Almacen de stock — estantes con denim' },
  { src: '/images/falatex-tambor-industrial.jpg', alt: 'Operador en tambor de lavado industrial' },
  { src: '/images/falatex-maquinas-lavado.jpg',   alt: 'Maquinas de lavado industrial y producto terminado' },
  { src: '/images/falatex-planta-general.jpg',    alt: 'Vista general de la planta de produccion Falatex' },
  { src: '/images/falatex-jeans-tintura.jpg',     alt: 'Jeans con efectos de tintura y desgaste especial' },
];

export default function MasonryGallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="galeria" className="px-6 md:px-12 lg:px-24 py-20 bg-ink max-w-[1400px] mx-auto w-full">
      <h2 className="text-3xl font-bold text-text tracking-tight mb-10">
        Nuestra instalacion
      </h2>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="relative w-full mb-4 cursor-pointer overflow-hidden rounded-xl break-inside-avoid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            whileHover={{ scale: 1.01 }}
            onClick={() => setSelected(img.src)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-auto object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-ink/90 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected}
              alt="Instalacion ampliada"
              className="max-w-3xl w-full max-h-[85vh] object-contain rounded-xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
