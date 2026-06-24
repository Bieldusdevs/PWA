'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

const links = [
  { href: '#home', label: 'Inicio' },
  { href: '#virus', label: 'Virus' },
  { href: '#tools', label: 'Ferramentas' },
  { href: '#mind', label: 'Mindfulness' },
  { href: '#progress', label: 'Progresso' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.navbar-item',
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.06, duration: 0.7, ease: 'power3.out', delay: 1.6 }
    );
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-500 ${
              scrolled
                ? 'glass-strong shadow-2xl shadow-black/40'
                : 'bg-transparent border border-transparent'
            }`}
          >
            <a href="#home" className="navbar-item flex items-center gap-2.5 group" data-hover>
              <span className="block w-2.5 h-2.5 rounded-full bg-cyan-glow shadow-[0_0_18px_3px_rgba(94,234,212,0.6)] blink" />
              <span className="font-display text-lg tracking-wide">
                Vitalis<span className="text-cyan-glow">.</span>
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="navbar-item px-3.5 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                  data-hover
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="#tools"
                className="navbar-item hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-cyan-glow/90 to-violet-glow/90 text-ink-950 hover:shadow-[0_0_28px_rgba(94,234,212,0.5)] transition-shadow"
                data-hover
              >
                Comecar
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2 rounded-lg hover:bg-white/5"
                aria-label="Menu"
                data-hover
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {open ? (
                    <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
                  ) : (
                    <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-24 left-5 right-5 z-40 md:hidden glass-strong rounded-2xl p-4"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 text-sm text-slate-200 hover:bg-white/5 rounded-lg"
                data-hover
              >
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
