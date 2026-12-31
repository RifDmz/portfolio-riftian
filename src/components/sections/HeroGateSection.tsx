import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { scrollToSection } from '../../utils/scroll';

export const HeroGateSection: React.FC = () => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setOpened(true), 260);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section
      id="cover"
      className="relative flex h-[100svh] min-h-[580px] items-center justify-center overflow-hidden bg-[#f0ecdd] dark:bg-[#02122f]"
    >
      {/* Bespoke Moonlight × Kamen Rider Myth Framed Backdrop */}
      <img
        src="./assets/art/cover-myth.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-95 transition-opacity dark:opacity-25"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(139,163,197,0.14), rgba(2,18,47,0.88) 72%)',
        }}
      />

      {/* Soft Curtain Parting Veil on Load (inspired by Zenitha's serene cover reveal) */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: opened ? '-102%' : '0%' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-[#02122f]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: opened ? '102%' : '0%' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 bg-[#02122f]"
      />

      {/* Pure Sculptural Title Only — Clean, Airy, Zero Clutter */}
      <motion.div
        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
        animate={opened ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 px-6 text-center"
      >
        <h1 className="font-display text-5xl font-bold tracking-tight text-[#02122f] sm:text-7xl md:text-8xl dark:text-[#f0ecdd]">
          <span className="editorial-ini">R</span>iftian{' '}
          <span className="editorial-ini">P</span>ortfolio
        </h1>
        <p className="mt-4 font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#495b7d] sm:text-sm dark:text-[#8ba3c5]">
          Fullstack · Mobile · IoT Engineering
        </p>
      </motion.div>

      {/* Minimal Breathing Scroll Pill */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to profile"
        className="animate-scroll-breathe absolute bottom-9 left-1/2 z-10 flex h-10 w-6 -translate-x-1/2 cursor-pointer items-start justify-center rounded-full border-2 border-[#495b7d]/70 bg-[#faf8f2]/70 p-1.5 backdrop-blur-sm transition-colors hover:border-[#02122f] dark:border-[#8ba3c5]/70 dark:bg-[#02122f]/50"
      >
        <span className="h-2.5 w-1 rounded-full bg-[#23354d] dark:bg-[#f0ecdd]" />
      </button>
    </section>
  );
};
