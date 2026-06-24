'use client';

import { useEffect, useState } from 'react';

const KEY = 'vitalis-state-v1';

interface AppState {
  streak: number;
  lastVisit: string;
  xp: number;
}

const defaultState: AppState = {
  streak: 0,
  lastVisit: '',
  xp: 0,
};

export function useStreak() {
  const [state, setState] = useState<AppState>(defaultState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const s: AppState = raw ? JSON.parse(raw) : defaultState;
      const today = new Date().toDateString();
      const last = s.lastVisit ? new Date(s.lastVisit).toDateString() : '';
      const yesterday = new Date(Date.now() - 86400000).toDateString();

      let next = { ...s };
      if (last === today) {
        // ja visitou hoje
      } else if (last === yesterday) {
        next.streak = (s.streak || 0) + 1;
        next.lastVisit = today;
        next.xp = (s.xp || 0) + 10;
      } else {
        next.streak = 1;
        next.lastVisit = today;
        next.xp = (s.xp || 0) + 5;
      }

      setState(next);
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  function addXP(amount: number) {
    setState((prev) => {
      const next = { ...prev, xp: prev.xp + amount };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  return { ...state, addXP };
}
