'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DAILY_CHALLENGES } from '@/lib/healthTips';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Tab = 'water' | 'sleep' | 'mood' | 'checkin' | 'vitamins';

interface Progress {
  water: number;
  sleep: number;
  mood: number;
  checkin: boolean;
  vitamins: Record<string, boolean>;
  challengeProgress: Record<string, number>;
}

const defaultProgress: Progress = {
  water: 0,
  sleep: 7,
  mood: 3,
  checkin: false,
  vitamins: { vitD: false, omega3: false, multivit: false, magnesium: false, vitC: false },
  challengeProgress: Object.fromEntries(DAILY_CHALLENGES.map((c) => [c.id, 0])),
};

export default function DailyTools() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<Tab>('water');
  const [progress, setProgress] = useState<Progress>(defaultProgress);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.tool-reveal'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );
  }, []);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'water', label: 'Hidratacao', icon: <DropletIcon /> },
    { id: 'sleep', label: 'Sono', icon: <MoonIcon /> },
    { id: 'mood', label: 'Humor', icon: <HeartIcon /> },
    { id: 'checkin', label: 'Check-in', icon: <CheckIcon /> },
    { id: 'vitamins', label: 'Suplementos', icon: <PillIcon /> },
  ];

  return (
    <section ref={sectionRef} id="tools" className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="tool-reveal text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-glow font-mono mb-3">
            // ferramentas diarias
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            Cuide de <span className="text-gradient">voce</span> todos os dias.
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Pequenas acoes diarias criam grandes transformacoes. Comece agora.
          </p>
        </div>

        <div className="tool-reveal glass-strong rounded-3xl p-2 md:p-3 inline-flex flex-wrap gap-1 mb-6 mx-auto w-full max-w-2xl">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 min-w-[110px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'bg-gradient-to-r from-cyan-glow/20 to-violet-glow/20 text-white border border-white/10'
                  : 'text-slate-400 hover:bg-white/[0.04]'
              }`}
              data-hover
            >
              <span className={tab === t.id ? 'text-cyan-glow' : ''}>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 tool-reveal">
            <AnimatePresence mode="wait">
              {tab === 'water' && (
                <ToolCard key="water" title="Hidratacao" subtitle="Meta: 2.5L por dia (8 copos)">
                  <WaterTracker
                    value={progress.water}
                    onChange={(v) => setProgress((p) => ({ ...p, water: v }))}
                  />
                </ToolCard>
              )}
              {tab === 'sleep' && (
                <ToolCard key="sleep" title="Sono" subtitle="Qualidade & duracao">
                  <SleepTracker
                    value={progress.sleep}
                    onChange={(v) => setProgress((p) => ({ ...p, sleep: v }))}
                  />
                </ToolCard>
              )}
              {tab === 'mood' && (
                <ToolCard key="mood" title="Humor" subtitle="Como voce esta agora?">
                  <MoodQuick
                    value={progress.mood}
                    onChange={(v) => setProgress((p) => ({ ...p, mood: v }))}
                  />
                </ToolCard>
              )}
              {tab === 'checkin' && (
                <ToolCard key="checkin" title="Check-in diario" subtitle="Sintomas & energia">
                  <DailyCheckin
                    done={progress.checkin}
                    onToggle={() => setProgress((p) => ({ ...p, checkin: !p.checkin }))}
                  />
                </ToolCard>
              )}
              {tab === 'vitamins' && (
                <ToolCard key="vitamins" title="Suplementos" subtitle="Sua rotina do dia">
                  <VitaminsChecklist
                    value={progress.vitamins}
                    onChange={(v) => setProgress((p) => ({ ...p, vitamins: v }))}
                  />
                </ToolCard>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 tool-reveal">
            <ChallengesPanel
              progress={progress.challengeProgress}
              onUpdate={(id, v) =>
                setProgress((p) => ({
                  ...p,
                  challengeProgress: { ...p.challengeProgress, [id]: v },
                }))
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="glass-strong rounded-2xl p-6 md:p-8"
    >
      <div className="mb-6">
        <h3 className="font-display text-2xl">{title}</h3>
        <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
      </div>
      {children}
    </motion.div>
  );
}

function WaterTracker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const goal = 8;
  const cups = Array.from({ length: goal });
  return (
    <div>
      <div className="flex items-baseline gap-2 mb-6">
        <span className="font-display text-5xl text-gradient">{value}</span>
        <span className="text-slate-400">/ {goal} copos</span>
        <span className="ml-auto text-xs text-cyan-glow font-mono">
          {Math.round((value / goal) * 100)}% da meta
        </span>
      </div>
      <div className="grid grid-cols-8 gap-2">
        {cups.map((_, i) => {
          const filled = i < value;
          return (
            <button
              key={i}
              onClick={() => onChange(i + 1 === value ? i : i + 1)}
              className={`aspect-square rounded-xl border transition-all flex items-center justify-center group ${
                filled
                  ? 'bg-gradient-to-br from-cyan-glow to-blue-500 border-cyan-glow shadow-[0_0_18px_rgba(94,234,212,0.4)]'
                  : 'glass border-white/10 hover:border-cyan-glow/40'
              }`}
              data-hover
              aria-label={`Copo ${i + 1}`}
            >
              <DropletFilled className={`w-5 h-5 ${filled ? 'text-ink-950' : 'text-slate-500 group-hover:text-cyan-glow'}`} />
            </button>
          );
        })}
      </div>
      <div className="mt-6 h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-glow to-blue-400"
          initial={{ width: 0 }}
          animate={{ width: `${(value / goal) * 100}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Dica: adicione uma pitada de sal marinho e limao para melhor absorcao de eletrolitos.
      </p>
    </div>
  );
}

function SleepTracker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const quality = value >= 7 ? 'Otimo' : value >= 6 ? 'Bom' : value >= 5 ? 'Regular' : 'Insuficiente';
  const color = value >= 7 ? 'text-cyan-glow' : value >= 6 ? 'text-emerald-400' : value >= 5 ? 'text-amber-300' : 'text-rose-glow';
  return (
    <div>
      <div className="flex items-baseline gap-2 mb-6">
        <span className="font-display text-5xl text-gradient">{value}h</span>
        <span className="text-slate-400">de sono</span>
        <span className={`ml-auto text-sm font-medium ${color}`}>{quality}</span>
      </div>
      <div className="relative h-3 rounded-full bg-white/5 mb-6">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-glow to-cyan-glow"
          initial={{ width: 0 }}
          animate={{ width: `${(value / 12) * 100}%` }}
        />
        {[6, 7, 8, 9].map((h) => (
          <div key={h} className="absolute -top-1 w-0.5 h-5 bg-white/30" style={{ left: `${(h / 12) * 100}%` }} />
        ))}
      </div>
      <div className="grid grid-cols-6 gap-2">
        {[4, 6, 7, 8, 9, 10].map((h) => (
          <button
            key={h}
            onClick={() => onChange(h)}
            className={`py-2 rounded-xl text-sm font-medium border transition-colors ${
              value === h
                ? 'bg-violet-glow/20 border-violet-glow/50 text-violet-glow'
                : 'glass border-white/10 text-slate-400 hover:bg-white/[0.06]'
            }`}
            data-hover
          >
            {h}h
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Ideal para adultos: 7-9 horas. Mantenha horarios consistentes.
      </p>
    </div>
  );
}

function MoodQuick({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const moods = [
    { v: 1, e: '😞', label: 'Pessimo' },
    { v: 2, e: '😕', label: 'Mal' },
    { v: 3, e: '😐', label: 'Neutro' },
    { v: 4, e: '🙂', label: 'Bem' },
    { v: 5, e: '😄', label: 'Otimo' },
  ];
  return (
    <div>
      <p className="text-sm text-slate-300 mb-5">Como voce se sente agora?</p>
      <div className="grid grid-cols-5 gap-2 md:gap-3">
        {moods.map((m) => (
          <button
            key={m.v}
            onClick={() => onChange(m.v)}
            className={`p-3 md:p-4 rounded-2xl text-center transition-all border ${
              value === m.v
                ? 'bg-cyan-glow/10 border-cyan-glow/50 scale-105'
                : 'glass border-white/10 hover:bg-white/[0.06]'
            }`}
            data-hover
          >
            <div className="text-3xl md:text-4xl mb-1.5">{m.e}</div>
            <div className="text-xs text-slate-400">{m.label}</div>
          </button>
        ))}
      </div>
      <div className="mt-6 glass rounded-xl p-4">
        <p className="text-xs text-slate-400">
          Voce esta em <b className="text-cyan-glow">{moods[value - 1]?.label ?? 'Neutro'}</b>. Considere
          {value <= 2 ? ' uma pausa de respiracao ou uma caminhada leve.' : value === 3 ? ' registrar 3 coisas pelas quais voce e grato.' : ' manter o ritmo e compartilhar energia positiva.'}
        </p>
      </div>
    </div>
  );
}

function DailyCheckin({ done, onToggle }: { done: boolean; onToggle: () => void }) {
  const items = [
    { id: 'energia', label: 'Energia 7/10 ou mais', tip: 'Sono e nutricao' },
    { id: 'hidr', label: 'Bebi agua suficiente', tip: 'Meta diaria atingida' },
    { id: 'mov', label: 'Me movimentei', tip: 'Min. 30 min ativos' },
    { id: 'mente', label: 'Reservei tempo pra mim', tip: 'Meditacao ou hobby' },
  ];
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-300">Complete seu check-in de hoje.</p>
        <button
          onClick={onToggle}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
            done
              ? 'bg-emerald-400/15 border-emerald-400/40 text-emerald-400'
              : 'glass border-white/10 text-slate-300 hover:bg-white/[0.06]'
          }`}
          data-hover
        >
          {done ? '✓ Concluido' : 'Marcar como feito'}
        </button>
      </div>
      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="glass rounded-xl p-3.5 flex items-start gap-3">
            <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center ${
              done ? 'bg-cyan-glow/30 border-cyan-glow' : 'border-white/20'
            }`}>
              {done && <span className="text-cyan-glow text-xs">✓</span>}
            </div>
            <div className="flex-1">
              <div className="text-sm">{it.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{it.tip}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VitaminsChecklist({
  value,
  onChange,
}: {
  value: Record<string, boolean>;
  onChange: (v: Record<string, boolean>) => void;
}) {
  const items = [
    { id: 'vitD', label: 'Vitamina D', dose: '2000 UI', time: 'Manha' },
    { id: 'omega3', label: 'Omega-3', dose: '1g', time: 'Refeicao' },
    { id: 'multivit', label: 'Multivitaminico', dose: '1 comp.', time: 'Manha' },
    { id: 'magnesium', label: 'Magnesio', dose: '300mg', time: 'Noite' },
    { id: 'vitC', label: 'Vitamina C', dose: '500mg', time: 'Tarde' },
  ];
  const done = Object.values(value).filter(Boolean).length;
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-300">
          <span className="font-mono text-cyan-glow">{done}/{items.length}</span> tomados hoje
        </p>
        <div className="h-1.5 w-32 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-glow to-violet-glow"
            animate={{ width: `${(done / items.length) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>
      <div className="space-y-2">
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => onChange({ ...value, [it.id]: !value[it.id] })}
            className={`w-full text-left glass rounded-xl p-3.5 flex items-center gap-3 transition-colors ${
              value[it.id] ? 'border-cyan-glow/40' : ''
            }`}
            data-hover
          >
            <span
              className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs ${
                value[it.id]
                  ? 'bg-cyan-glow/20 border-cyan-glow text-cyan-glow'
                  : 'border-white/20 text-transparent'
              }`}
            >
              ✓
            </span>
            <PillIcon />
            <div className="flex-1">
              <div className={`text-sm ${value[it.id] ? 'line-through text-slate-500' : ''}`}>
                {it.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{it.dose} — {it.time}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ChallengesPanel({
  progress,
  onUpdate,
}: {
  progress: Record<string, number>;
  onUpdate: (id: string, v: number) => void;
}) {
  return (
    <div className="glass-strong rounded-2xl p-6 md:p-7 h-full">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-xl">Desafios do dia</h3>
        <span className="text-xs text-cyan-glow font-mono">+XP por conclusao</span>
      </div>
      <div className="space-y-3">
        {DAILY_CHALLENGES.map((c) => {
          const p = progress[c.id] ?? 0;
          const pct = Math.min(100, (p / c.goal) * 100);
          const done = p >= c.goal;
          return (
            <div key={c.id} className="glass rounded-xl p-3.5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${done ? 'bg-emerald-400' : 'bg-cyan-glow'}`} />
                  <p className="text-sm font-medium">{c.title}</p>
                </div>
                <span className="text-[10px] font-mono text-violet-glow">+{c.xp}XP</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className={`h-full ${done ? 'bg-emerald-400' : 'bg-gradient-to-r from-cyan-glow to-violet-glow'}`}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <span className="text-xs text-slate-400 font-mono">{p}/{c.goal}</span>
              </div>
              <div className="mt-2 flex justify-end">
                <button
                  onClick={() => onUpdate(c.id, Math.min(c.goal, p + 1))}
                  className="text-xs px-2.5 py-1 rounded-lg text-cyan-glow hover:bg-cyan-glow/10 transition-colors"
                  data-hover
                  disabled={done}
                >
                  {done ? 'Concluido ✓' : '+1'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DropletIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l5 7a6 6 0 11-10 0z" strokeLinejoin="round" />
    </svg>
  );
}
function DropletFilled({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3l5 7a6 6 0 11-10 0z" strokeLinejoin="round" />
    </svg>
  );
}
function MoonIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 13a8 8 0 11-10-10 7 7 0 0010 10z" /></svg>;
}
function HeartIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7-4.5-9.5-9A5 5 0 0112 6a5 5 0 019.5 6c-2.5 4.5-9.5 9-9.5 9z" /></svg>;
}
function CheckIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function PillIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="9" width="18" height="6" rx="3" /><path d="M12 9v6" /></svg>;
}
