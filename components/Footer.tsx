'use client';

import { useEffect, useRef } from 'react';

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('footer-in');
        });
      },
      { threshold: 0.2 }
    );
    ref.current.querySelectorAll('.f-rev').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      className="relative pt-20 pb-10 px-5 md:px-8 border-t border-white/5"
    >
      <style jsx>{`
        .f-rev {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        :global(.footer-in) .f-rev,
        .footer-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
      <div className="max-w-7xl mx-auto">
        <div className="f-rev grid md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="block w-2.5 h-2.5 rounded-full bg-cyan-glow shadow-[0_0_18px_3px_rgba(94,234,212,0.6)] blink" />
              <span className="font-display text-xl">Vitalis<span className="text-cyan-glow">.</span></span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Vigilancia epidemiologica global e bem-estar pessoal em um so lugar.
              Construido com Three.js, GLSL shaders e muito cuidado.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-3">Navegar</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-slate-300 hover:text-cyan-glow">Inicio</a></li>
              <li><a href="#virus" className="text-slate-300 hover:text-cyan-glow">Virus</a></li>
              <li><a href="#tools" className="text-slate-300 hover:text-cyan-glow">Ferramentas</a></li>
              <li><a href="#mind" className="text-slate-300 hover:text-cyan-glow">Mindfulness</a></li>
              <li><a href="#progress" className="text-slate-300 hover:text-cyan-glow">Progresso</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-wider text-slate-400 font-mono mb-3">Tecnologias</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Next.js 14</li>
              <li>React Three Fiber</li>
              <li>Three.js + GLSL</li>
              <li>GSAP + Lenis</li>
              <li>Framer Motion</li>
              <li>WebGPU ready</li>
            </ul>
          </div>
        </div>

        <div className="f-rev divider-soft mb-6" />

        <div className="f-rev flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Vitalis. Dados epidemiologicos demonstrativos. Consulte sempre
            fontes oficiais (OMS, Fiocruz, CDC) para orientacao medica.
          </p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-cyan-glow">v1.0.0</span>
            <span>•</span>
            <span>PWA ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
