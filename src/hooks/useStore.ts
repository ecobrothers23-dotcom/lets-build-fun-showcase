import { useState, useEffect } from 'react';

// Simple singleton store for game state
let state = {
  fuel: 100,
  health: 100,
  score: 0,
  isMuted: localStorage.getItem('muted') === 'true',
};

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const notify = () => listeners.forEach((l) => l());

export const useStore = () => {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    return subscribe(() => forceUpdate((s) => s + 1));
  }, []);

  return {
    ...state,
    setFuel: (val: number) => {
      state.fuel = val;
      notify();
    },
    setHealth: (val: number) => {
      state.health = val;
      notify();
    },
    incrementScore: () => {
      state.score += 1;
      notify();
    },
    toggleMute: () => {
      state.isMuted = !state.isMuted;
      localStorage.setItem('muted', String(state.isMuted));
      notify();
    },
  };
};

// Static access for outside React components
export const getStoreState = () => state;