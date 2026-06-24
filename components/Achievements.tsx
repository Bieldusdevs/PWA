'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS } from '@/lib/healthTips';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ACH_KEY = 'vitalis-achievements-v1';

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const [unlocked, setUnlocked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ACH_KEY);
      if (raw) setUnlocked(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.ach-card'),
      { y: 60, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.06,
        duration: 0.7,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  function toggle(id: string) {
    setUnlocked((u) => {
      const next = u.includes(id) ? u.filter((x) => x !== id) : [...u, id];
      try {
        localStorage.setItem(ACH_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  return (
    <section ref={sectionRef} id="progress" className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-glow font-mono mb-3">
            // conquistas
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            Sua <span className="text-gradient">evolucao</span> merece celebracao.
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Desbloqueie conquistas conforme constroi habitos saudaveis.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((a) => {
            const isUnlocked = unlocked.includes(a.id);
            const tierGradient = {
              bronze: 'from-amber-700 to-amber-500',
              silver: 'from-slate-400 to-slate-200',
              gold: 'from-yellow-400 to-amber-300',
            }[a.tier];
            return (
              <motion.button
                key={a.id}
                whileHover={{ y: -4 }}
                onClick={() => toggle(a.id)}
                className={`ach-card text-left glass rounded-2xl p-5 relative overflow-hidden border transition-colors ${
                  isUnlocked ? 'border-cyan-glow/40' : 'border-white/10 hover:border-white/20'
                }`}
                data-hover
              >
                <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-30 bg-gradient-to-br ${tierGradient}`} />
                <div className="relative flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tierGradient} flex items-center justify-center text-xl shrink-0`}>
                    {tierEmoji(a.tier)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-lg">{a.title}</h4>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase ${
                        isUnlocked ? 'bg-cyan-glow/20 text-cyan-glow' : 'bg-white/5 text-slate-400'
                      }`}>
                        {isUnlocked ? '✓' : a.tier}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mt-0.5">{a.description}</p>
                    <div className="mt-2 text-xs font-mono text-violet-glow">+{a.xp} XP</div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function tierEmoji(tier: string) {
  return tier === 'gold' ? '🥇' : tier === 'silver' ? '🥈' : '🥉';
}
