'use client';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
  { label: 'Capacidades', href: '#capacidades' },
  { label: 'Produccion', href: '#produccion' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/95 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 h-16 flex items-center justify-between">
        <a
          href="#"
          className={`font-semibold text-[17px] tracking-tight select-none transition-colors duration-300 ${
            scrolled ? 'text-text' : 'text-white'
          }`}
        >
          Falatex
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors duration-300 ${
                scrolled
                  ? 'text-text-muted hover:text-text'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle onDark={!scrolled} />
          <a
            href="#contacto"
            className="hidden md:inline-flex bg-accent text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-accent-dim transition-colors active:scale-[0.97]"
          >
            Cotizar ahora
          </a>
          <a
            href="#contacto"
            className={`md:hidden text-sm font-medium transition-colors duration-300 ${
              scrolled ? 'text-accent' : 'text-white'
            }`}
          >
            Cotizar
          </a>
        </div>
      </div>
    </nav>
  );
}
