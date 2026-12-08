'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const links = ['About', 'Education', 'Projects', 'Designs', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const lineOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const navBg = useTransform(scrollY, [0, 80], ['rgba(5,5,5,0)', 'rgba(5,5,5,0.85)']);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{ backgroundColor: open ? 'rgba(5,5,5,0.97)' : navBg }}
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl"
    >
      {/* violet glow line at bottom instead of white border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.4), transparent)',
          opacity: lineOpacity,
        }}
      />

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.span
          className="text-lg font-bold tracking-tight cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-white">pritom</span>
          <span className="text-violet-400">.</span>
        </motion.span>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="text-sm text-white/60 hover:text-white transition-colors duration-200 relative group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-violet-400 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden w-10 h-10 -mr-2 flex items-center justify-center text-2xl text-white/80"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/[0.06] px-6 py-2">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-white/70 hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
