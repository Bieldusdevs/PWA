'use client';

import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="w-20 h-20 rounded-full border-2 border-cyan-glow/40 border-t-cyan-glow animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-glow to-violet-glow blur-md" />
            </div>
          </motion.div>
          <div className="mt-8 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-glow/80 font-mono">Vitalis</p>
            <p className="mt-2 text-sm text-slate-400 font-light">Inicializando monitoramento global</p>
          </div>
          <div className="mt-6 w-48 h-1 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full loader-bar" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
