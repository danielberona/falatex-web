'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { PiSunDim, PiMoon } from 'react-icons/pi';
import { useTheme } from './ThemeProvider';

interface ThemeToggleProps {
  onDark?: boolean;
}

export default function ThemeToggle({ onDark = false }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();

  const baseClass = onDark
    ? 'border-white/25 text-white/65 hover:text-white hover:border-white/50'
    : 'border-border text-text-muted hover:text-text hover:border-accent/40';

  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className={`relative w-9 h-9 rounded-lg border flex items-center justify-center transition-colors overflow-hidden ${baseClass}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, y: 8, rotate: -20 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -8, rotate: 20 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {theme === 'dark' ? <PiSunDim size={18} /> : <PiMoon size={18} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
