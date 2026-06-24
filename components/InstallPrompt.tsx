'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onBefore = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
      const dismissed = localStorage.getItem('vitalis-install-dismissed');
      if (!dismissed) {
        setTimeout(() => setVisible(true), 4000);
      }
    };

    const onInstalled = () => {
      setInstalled(true);
      setVisible(false);
    };

    window.addEventListener('beforeinstallprompt', onBefore);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBefore);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === 'accepted') setVisible(false);
  }

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem('vitalis-install-dismissed', '1');
    } catch {}
  }

  if (installed) return null;

  return (
    <AnimatePresence>
      {visible && deferred && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="install-prompt"
        >
          <div className="glass-strong rounded-2xl px-4 py-3 md:px-5 md:py-4 flex items-center gap-3 md:gap-4 max-w-md mx-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-glow to-violet-glow flex items-center justify-center text-ink-950 shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12M6 9l6-6 6 6M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">Instalar Vitalis</p>
              <p className="text-xs text-slate-400">Acesso rapido offline, como um app nativo.</p>
            </div>
            <button
              onClick={install}
              className="px-3 py-1.5 rounded-lg bg-cyan-glow text-ink-950 text-xs font-medium"
              data-hover
            >
              Instalar
            </button>
            <button onClick={dismiss} className="text-slate-400 hover:text-white" aria-label="Fechar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M6 18L18 6" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
