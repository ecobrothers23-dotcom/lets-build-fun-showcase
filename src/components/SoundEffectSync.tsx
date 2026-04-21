import { useEffect } from 'react';
import { SoundManager } from '../utils/SoundManager';
import { useStore } from '../hooks/useStore';

export const SoundEffectSync = () => {
  const muted = useStore((state) => state.muted);
  
  useEffect(() => {
    SoundManager.setMute(muted);
  }, [muted]);

  return null;
};