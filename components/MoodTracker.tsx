'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStreak } from '@/hooks/useStreak';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const HISTORY_KEY = 'vitalis-mood-v1';

interface MoodEntry {
  date: string;
  score: number;
  note?: string;
}

export default function MoodTracker() {
  const sectionRef = useRef<HTMLElement>(null);
  const streak = useStreak();
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const [note, setNote] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.mood-reveal'),
      { y: 50, opacity: 0 },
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

  function setMood(score: number) {
    const entry: MoodEntry = {
      date: new Date().toDateString(),
      score,
      note: note.trim() || undefined,
    };
    setHistory((h) => {
      const next = [entry, ...h.filter((e) => e.date !== entry.date)].slice(0, 14);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setNote('');
    streak.addXP(15);
  }

  const trend =
    history.length >= 3
      ? history[0].score - history[history.length - 1].score
      : 0;
  const trendLabel =
    trend > 0.5 ? 'Melhorando ↑' : trend < -0.5 ? 'Precisando de atenção ↓' : 'Estável →';

  return (
    <section ref={sectionRef} id="mood" className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mood-reveal text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-glow font-mono mb-3">
            // diario emocional
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            Registre como voce <span className="text-gradient">se sente</span>.
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            A autoconsciencia emocional e o primeiro passo para o equilibrio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="mood-reveal md:col-span-2 glass-strong rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl">Check-in rapido</h3>
              <span className={`text-xs font-mono ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-glow' : 'text-cyan-glow'}`}>
                {trendLabel}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2 md:gap-3">
              {[1, 2, 3, 4, 5].map((s) => {
                const emojis = ['😞', '😕', '😐', '🙂', '😄'];
                return (
                  <motion.button
                    key={s}
                    whileHover={{ y: -4, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setMood(s)}
                    className="p-4 md:p-6 rounded-2xl glass border-white/10 hover:border-cyan-glow/40 transition-colors"
                    data-hover
                  >
                    <div className="text-3xl md:text-5xl">{emojis[s - 1]}</div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-6">
              <label className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                Nota opcional (privado, fica no seu dispositivo)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Como voce esta se sentindo? O que influenciou seu humor hoje?"
                className="mt-2 w-full bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2.5 text-sm placeholder:text-slate-500 outline-none focus:border-cyan-glow/50 transition-colors resize-none"
              />
            </div>
          </div>

          <div className="mood-reveal glass-strong rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl">Streak</h3>
              <span className="text-xs text-cyan-glow font-mono">{streak.streak}d</span>
            </div>

            <div className="flex items-end gap-1 h-32">
              {Array.from({ length: 7 }).map((_, i) => {
                const filled = i < Math.min(streak.streak, 7);
                return (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: filled ? `${30 + (i / 6) * 70}%` : '8%' }}
                    transition={{ delay: i * 0.05, duration: 0.5, ease: 'backOut' }}
                    className={`flex-1 rounded-t-md ${
                      filled
                        ? 'bg-gradient-to-t from-cyan-glow to-violet-glow'
                        : 'bg-white/10'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="glass rounded-xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">XP</div>
                <div className="font-display text-xl text-gradient mt-0.5">{streak.xp}</div>
              </div>
              <div className="glass rounded-xl p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">Nivel</div>
                <div className="font-display text-xl text-gradient mt-0.5">
                  {Math.floor(streak.xp / 100) + 1}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
                Ultimos registros
              </h4>
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {history.length === 0 && (
                  <p className="text-xs text-slate-500">Nenhum registro ainda.</p>
                )}
                {history.slice(0, 5).map((e, i) => (
                  <div key={i} className="flex items-center justify-between text-xs glass rounded-lg px-3 py-2">
                    <span className="text-slate-400">{e.date}</span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-base">{['😞', '😕', '😐', '🙂', '😄'][e.score - 1]}</span>
                      <span className="font-mono text-cyan-glow">{e.score}/5</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
