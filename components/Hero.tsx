'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

export default function Hero({ children }: { children: React.ReactNode }) {
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!subtitleRef.current) return;

    const tl = gsap.timeline({ delay: 1.7 });
    tl.fromTo(
      '.hero-line > span',
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 1, ease: 'power4.out' }
    )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        '.badge-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: 'back.out(1.6)' },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.4'
      );

    gsap.to('.hero-globe-wrapper', {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.hero-content', {
      opacity: 0,
      y: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center"
    >
      <div className="hero-globe-wrapper absolute inset-0 z-0">
        {children}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="badge-item inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass border-cyan-glow/30">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow blink" />
              <span className="text-cyan-glow">AO VIVO</span>
              <span className="text-slate-300">— Monitoramento global 24/7</span>
            </span>
            <span className="badge-item inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium glass">
              <span className="text-violet-glow">WebGL + GLSL</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300">WebGPU ready</span>
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            <span className="hero-line block overflow-hidden">
              <span className="inline-block">Saude global,</span>
            </span>
            <span className="hero-line block overflow-hidden">
              <span className="inline-block text-gradient">em tempo real.</span>
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-6 text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed"
          >
            Acompanhe virus em circulacao pelo planeta em um globo 3D interativo e cuide do seu bem-estar
            com ferramentas diarias: hidratacao, meditacao, humor, sono e muito mais.
          </p>

          <div ref={ctaRef} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#virus"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow text-ink-950 font-medium text-sm hover:shadow-[0_0_32px_rgba(94,234,212,0.45)] transition-shadow"
              data-hover
            >
              Explorar globo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#tools"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass hover:bg-white/[0.06] text-sm font-medium"
              data-hover
            >
              Minhas ferramentas
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 md:gap-6 max-w-xl">
            <MiniStat label="Virus monitorados" value="16+" />
            <MiniStat label="Paises" value="195" />
            <MiniStat label="Atualizacao" value="24/7" />
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs text-slate-400"
      >
        <span>role para explorar</span>
        <span className="w-px h-10 bg-gradient-to-b from-cyan-glow/60 to-transparent" />
      </motion.div>
    </section>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl px-3 py-2.5 md:px-4 md:py-3">
      <div className="font-display text-lg md:text-2xl text-gradient">{value}</div>
      <div className="text-[10px] md:text-xs text-slate-400 uppercase tracking-wider mt-0.5">
        {label}
      </div>
    </div>
  );
}
