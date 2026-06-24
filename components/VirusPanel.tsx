'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VIRUS_STRAINS } from '@/lib/virusData';
import { formatNumber } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FILTERS = ['all', 'rising', 'critical', 'high', 'moderate'] as const;

export default function VirusPanel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<typeof FILTERS[number]>('all');
  const [active, setActive] = useState<string>(VIRUS_STRAINS[0].id);

  const list = VIRUS_STRAINS.filter((v) => {
    if (filter === 'all') return true;
    if (filter === 'rising') return v.trend === 'rising';
    return v.severity === filter;
  });

  const activeVirus = VIRUS_STRAINS.find((v) => v.id === active)!;

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.reveal-up'),
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.07,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="virus" className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="reveal-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-violet-glow font-mono mb-3">
              // painel epidemiologico
            </p>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight max-w-2xl">
              <span className="text-gradient">Virus</span> em circulacao agora.
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl">
              Selecione um patogeno para ver detalhes, sintomas, formas de transmissao e prevencao.
            </p>
          </div>

          <div className="reveal-up flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-2 text-xs font-medium rounded-xl capitalize transition-colors border ${
                  filter === f
                    ? 'bg-cyan-glow/15 border-cyan-glow/50 text-cyan-glow'
                    : 'glass hover:bg-white/[0.06] text-slate-300 border-transparent'
                }`}
                data-hover
              >
                {f === 'all' ? 'Todos' : f === 'rising' ? 'Em alta' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 reveal-up">
            <div className="glass rounded-2xl p-2 max-h-[640px] overflow-y-auto">
              {list.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setActive(v.id)}
                  className={`w-full text-left p-3.5 rounded-xl flex items-center gap-3 transition-all group ${
                    active === v.id
                      ? 'bg-white/[0.06] border border-white/10'
                      : 'hover:bg-white/[0.03] border border-transparent'
                  }`}
                  data-hover
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: v.color, boxShadow: `0 0 12px ${v.color}` }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-sm truncate">{v.name}</p>
                      <TrendBadge trend={v.trend} />
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                      <span className="font-mono">{formatNumber(v.cases)} casos</span>
                      <span>•</span>
                      <span className="capitalize">{v.region}</span>
                    </div>
                  </div>
                  <SeverityPill severity={v.severity} />
                </button>
              ))}
              {list.length === 0 && (
                <div className="p-8 text-center text-slate-500 text-sm">Nenhum resultado.</div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 reveal-up">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVirus.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="glass-strong rounded-2xl p-6 md:p-8 relative overflow-hidden"
                data-hover
              >
                <div
                  className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-30"
                  style={{ background: activeVirus.color }}
                />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                        <span>{activeVirus.family}</span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl mt-1">{activeVirus.name}</h3>
                      <p className="text-sm text-slate-400 italic mt-1">{activeVirus.scientific}</p>
                    </div>
                    <SeverityPill severity={activeVirus.severity} large />
                  </div>

                  <p className="mt-4 text-slate-300 leading-relaxed text-sm md:text-base">
                    {activeVirus.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                    <MiniField label="Casos globais" value={formatNumber(activeVirus.cases)} />
                    <MiniField label="Variacao 24h" value={`${activeVirus.change24h > 0 ? '+' : ''}${activeVirus.change24h}%`} />
                    <MiniField label="InCubacao" value={activeVirus.incubation} />
                    <MiniField label="Transmissao" value={activeVirus.transmission} />
                  </div>

                  <div className="mt-6 grid md:grid-cols-2 gap-5">
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
                        Sintomas
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeVirus.symptoms.map((s) => (
                          <span key={s} className="px-2.5 py-1 rounded-lg text-xs glass border-white/5">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
                        Prevencao
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activeVirus.prevention.map((p) => (
                          <span key={p} className="px-2.5 py-1 rounded-lg text-xs glass border-cyan-glow/20 text-cyan-glow">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-2">
                      Regioes mais afetadas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeVirus.hotspots.map((h) => (
                        <span key={h.city} className="px-2.5 py-1.5 rounded-lg text-xs glass flex items-center gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: activeVirus.color, boxShadow: `0 0 8px ${activeVirus.color}` }}
                          />
                          {h.city}, {h.country}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrendBadge({ trend }: { trend: 'rising' | 'stable' | 'declining' }) {
  const map = {
    rising: { label: 'Em alta', color: 'text-rose-glow', arrow: '↑' },
    stable: { label: 'Estavel', color: 'text-cyan-glow', arrow: '→' },
    declining: { label: 'Em queda', color: 'text-emerald-400', arrow: '↓' },
  };
  const t = map[trend];
  return (
    <span className={`text-[10px] uppercase tracking-wider font-mono ${t.color}`}>
      {t.arrow} {t.label}
    </span>
  );
}

function SeverityPill({ severity, large = false }: { severity: string; large?: boolean }) {
  const map: Record<string, { label: string; cls: string }> = {
    low: { label: 'Baixo', cls: 'bg-emerald-400/15 text-emerald-400 border-emerald-400/30' },
    moderate: { label: 'Moderado', cls: 'bg-cyan-glow/15 text-cyan-glow border-cyan-glow/30' },
    high: { label: 'Alto', cls: 'bg-amber-400/15 text-amber-300 border-amber-400/30' },
    critical: { label: 'Critico', cls: 'bg-rose-glow/15 text-rose-glow border-rose-glow/30' },
  };
  const s = map[severity] ?? map.moderate;
  return (
    <span
      className={`shrink-0 px-2 py-1 rounded-lg text-[10px] font-medium uppercase tracking-wider border ${s.cls} ${
        large ? 'text-xs px-3 py-1.5' : ''
      }`}
    >
      {s.label}
    </span>
  );
}

function MiniField({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">{label}</div>
      <div className="text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}
