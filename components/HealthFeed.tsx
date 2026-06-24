'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { HEALTH_TIPS } from '@/lib/healthTips';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HealthFeed() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tipIdx, setTipIdx] = useState(() => Math.floor(Math.random() * HEALTH_TIPS.length));

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.feed-reveal'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.06,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  const tip = HEALTH_TIPS[tipIdx];

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="feed-reveal text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-glow font-mono mb-3">
            // dicas do dia
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            Ciencia <span className="text-gradient">aplicada</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.button
            onClick={() => setTipIdx((i) => (i + 1) % HEALTH_TIPS.length)}
            className="feed-reveal md:col-span-2 text-left glass-strong rounded-3xl p-7 md:p-10 relative overflow-hidden group"
            data-hover
            whileHover={{ scale: 1.005 }}
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gradient-to-br from-cyan-glow/30 to-violet-glow/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-glow/15 text-cyan-glow border border-cyan-glow/30">
                  {tip.category}
                </span>
                <span className="text-xs text-slate-500">Atualiza ao tocar</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl">{tip.title}</h3>
              <p className="mt-4 text-slate-300 leading-relaxed text-base md:text-lg">{tip.body}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-glow">
                Proxima dica
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </motion.button>

          <div className="feed-reveal glass rounded-2xl p-5 max-h-[460px] overflow-y-auto">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-3">
              Mais dicas
            </p>
            <div className="space-y-2">
              {HEALTH_TIPS.filter((_, i) => i !== tipIdx)
                .slice(0, 5)
                .map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTipIdx(HEALTH_TIPS.indexOf(t))}
                    className="w-full text-left p-3 rounded-xl glass border-white/5 hover:bg-white/[0.04] transition-colors"
                    data-hover
                  >
                    <p className="text-sm font-medium">{t.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{t.body}</p>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
