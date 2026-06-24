'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PATTERNS = [
  { id: '478', name: '4-7-8', label: 'Relaxamento', desc: 'Inspire 4s, segure 7s, expire 8s. Otimo para dormir.', cycle: [4, 7, 8] },
  { id: 'box', name: 'Box', label: 'Foco', desc: '4s em cada fase. Ideal para concentracao.', cycle: [4, 4, 4, 4] },
  { id: 'coherent', name: 'Coerente', label: 'Equilibrio', desc: '5s inspirar e 5s expirar. Variabilidade cardiaca.', cycle: [5, 0, 5, 0] },
];

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'holdOut';

export default function BreathingExercise() {
  const sectionRef = useRef<HTMLElement>(null);
  const [pattern, setPattern] = useState(PATTERNS[0]);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.breath-reveal'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  useEffect(() => {
    if (!running) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setPhase('idle');
      return;
    }

    const sequence: { phase: Phase; secs: number }[] = [];
    if (pattern.cycle[0]) sequence.push({ phase: 'inhale', secs: pattern.cycle[0] });
    if (pattern.cycle[1]) sequence.push({ phase: 'hold', secs: pattern.cycle[1] });
    if (pattern.cycle[2]) sequence.push({ phase: 'exhale', secs: pattern.cycle[2] });
    if (pattern.cycle[3]) sequence.push({ phase: 'holdOut', secs: pattern.cycle[3] });

    let i = 0;
    const run = () => {
      const cur = sequence[i % sequence.length];
      setPhase(cur.phase);
      setSecondsLeft(cur.secs);
      let t = cur.secs;
      const id = window.setInterval(() => {
        t -= 1;
        setSecondsLeft(t);
        if (t <= 0) {
          window.clearInterval(id);
          i += 1;
          if (i % sequence.length === 0) setCycles((c) => c + 1);
          run();
        }
      }, 1000);
      timerRef.current = id;
    };
    run();

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running, pattern]);

  const scale = phase === 'inhale' ? 1.45 : phase === 'exhale' ? 0.8 : phase === 'hold' || phase === 'holdOut' ? 1.15 : 1;
  const phaseText =
    phase === 'inhale' ? 'Inspire' : phase === 'exhale' ? 'Expire' : phase === 'hold' ? 'Segure' : phase === 'holdOut' ? 'Pausa' : 'Pronto';

  return (
    <section ref={sectionRef} id="mind" className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 breath-reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-violet-glow font-mono mb-3">
            // mindfulness
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            Respire. <span className="text-gradient">Pause.</span> Recomece.
          </h2>
        </div>

        <div className="breath-reveal glass-strong rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-fade pointer-events-none" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-56 h-56 md:w-72 md:h-72 flex items-center justify-center">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ scale: scale }}
                    transition={{ duration: phase === 'idle' ? 0 : 1, ease: 'easeInOut' }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, rgba(94,234,212,${0.18 - i * 0.05}) 0%, transparent 70%)`,
                      backdropFilter: 'blur(8px)',
                    }}
                  />
                ))}
                <motion.div
                  animate={{ scale }}
                  transition={{ duration: phase === 'idle' ? 0 : 1, ease: 'easeInOut' }}
                  className="relative w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-cyan-glow via-violet-glow to-rose-glow flex items-center justify-center shadow-[0_0_80px_rgba(94,234,212,0.45)]"
                >
                  <div className="text-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={phase}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="font-display text-2xl md:text-3xl text-ink-950">
                          {phaseText}
                        </div>
                        <div className="text-ink-950/70 text-xs font-mono mt-1">
                          {running ? `${secondsLeft}s` : 'toque em iniciar'}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-glow to-violet-glow text-ink-950 text-sm font-medium"
                  data-hover
                >
                  {running ? 'Pausar' : 'Iniciar'}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setCycles(0);
                  }}
                  className="px-4 py-2.5 rounded-xl glass text-sm"
                  data-hover
                >
                  Reset
                </button>
              </div>
              <div className="mt-4 text-xs text-slate-400 font-mono">
                ciclos: <span className="text-cyan-glow">{cycles}</span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
                Padroes de respiracao
              </p>
              {PATTERNS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setPattern(p);
                    setRunning(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors ${
                    pattern.id === p.id
                      ? 'bg-violet-glow/10 border-violet-glow/40'
                      : 'glass border-white/10 hover:bg-white/[0.06]'
                  }`}
                  data-hover
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-display text-lg">{p.name}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-glow/15 text-cyan-glow">
                      {p.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{p.desc}</p>
                  <div className="mt-2 flex gap-1.5">
                    {p.cycle.map((s, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-md glass">
                        {s === 0 ? '—' : `${s}s`}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
