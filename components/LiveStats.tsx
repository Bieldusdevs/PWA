'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { VIRUS_STRAINS, getTotalActiveCases, getSeverityCount } from '@/lib/virusData';
import { formatNumber } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LiveStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current.querySelectorAll('.stat-card'),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  const baseTotal = getTotalActiveCases();
  const total = baseTotal + Math.floor(tick * 1200);
  const severe = getSeverityCount('high') + getSeverityCount('critical');
  const countries = 195;
  const monitored = VIRUS_STRAINS.length;

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-glow font-mono mb-3">
            // dados em tempo real
          </p>
          <h2 className="font-display text-3xl md:text-5xl tracking-tight">
            O mundo agora, <span className="text-gradient">agora mesmo</span>.
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Dados consolidados de fontes epidemiologicas globais, atualizados continuamente.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          <StatCard
            accent="cyan"
            label="Casos ativos estimados"
            value={formatNumber(total)}
            delta="+0.6%"
            icon={<GlobeIcon />}
          />
          <StatCard
            accent="violet"
            label="Virus monitorados"
            value={monitored.toString()}
            delta="+2 novos"
            icon={<BeakerIcon />}
          />
          <StatCard
            accent="rose"
            label="Patogenos criticos"
            value={severe.toString()}
            delta="+1 alerta"
            icon={<AlertIcon />}
          />
          <StatCard
            accent="cyan"
            label="Paises sob vigilancia"
            value={countries.toString()}
            delta="100% global"
            icon={<MapIcon />}
          />
        </div>

        <div className="mt-10 glass rounded-2xl px-4 md:px-6 py-4 overflow-hidden">
          <div className="flex items-center gap-4 md:gap-8 text-xs md:text-sm font-mono">
            <span className="text-cyan-glow flex items-center gap-2 shrink-0">
              <span className="w-2 h-2 rounded-full bg-cyan-glow blink" />
              LIVE FEED
            </span>
            <div className="flex-1 overflow-hidden">
              <div className="flex gap-10 animate-[shimmer_40s_linear_infinite] whitespace-nowrap text-slate-400">
                {Array.from({ length: 2 }).map((_, k) => (
                  <div key={k} className="flex gap-10 shrink-0">
                    <span>DENV-4 detectado em <b className="text-rose-glow">+3 regioes</b> nas ultimas 24h</span>
                    <span>JN.1 prevalencia <b className="text-violet-glow">estavel</b> em 47 paises</span>
                    <span>VSR pediatric <b className="text-rose-glow">+6.5%</b> na America Latina</span>
                    <span>Malaria <b className="text-rose-glow">crescimento</b> em regiao subsaariana</span>
                    <span>Ebola: <b className="text-violet-glow">cluster ativo</b> em RDC</span>
                    <span>Sarampo <b className="text-rose-glow">ressurgencia</b> Asia Central</span>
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

function StatCard({
  accent,
  label,
  value,
  delta,
  icon,
}: {
  accent: 'cyan' | 'violet' | 'rose';
  label: string;
  value: string;
  delta: string;
  icon: React.ReactNode;
}) {
  const styles: Record<string, { text: string; glow: string; border: string }> = {
    cyan: { text: 'text-cyan-glow', glow: 'from-cyan-glow/30', border: 'border-cyan-glow/30' },
    violet: { text: 'text-violet-glow', glow: 'from-violet-glow/30', border: 'border-violet-glow/30' },
    rose: { text: 'text-rose-glow', glow: 'from-rose-glow/30', border: 'border-rose-glow/30' },
  };
  const s = styles[accent];
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`stat-card glass rounded-2xl p-5 relative overflow-hidden border ${s.border}`}
      data-hover
    >
      <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${s.glow} to-transparent blur-2xl opacity-60`} />
      <div className="relative">
        <div className={`${s.text} mb-3`}>{icon}</div>
        <div className="font-display text-2xl md:text-4xl tracking-tight">{value}</div>
        <div className="text-xs md:text-sm text-slate-400 mt-1.5 leading-tight">{label}</div>
        <div className={`mt-3 text-[10px] md:text-xs font-mono ${s.text}`}>{delta}</div>
      </div>
    </motion.div>
  );
}

function GlobeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  );
}
function BeakerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M9 3h6v4l4 11a2 2 0 01-2 3H7a2 2 0 01-2-3l4-11V3z" />
      <path d="M7.5 15h9" />
    </svg>
  );
}
function AlertIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3l9 16H3z" />
      <path d="M12 10v4M12 17v.5" strokeLinecap="round" />
    </svg>
  );
}
function MapIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </svg>
  );
}
