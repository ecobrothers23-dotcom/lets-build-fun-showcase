import React, { useEffect } from 'react';
import { Howl } from 'howler';
import { useStore, getStoreState } from '../hooks/useStore';

const sounds: Record<string, Howl> = {
  bgm: new Howl({
    src: ['https://assets.mixkit.co/music/preview/mixkit-techno-line-953.mp3'],
    loop: true,
    volume: 0.1,
    html5: true
  }),
  shoot: new Howl({
    src: ['https://assets.mixkit.co/sfx/preview/mixkit-laser-weapon-shot-1681.mp3'],
    volume: 0.3
  }),
  jetpack: new Howl({
    src: ['https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-rocket-engine-hum-2525.mp3'],
    volume: 0.05
  }),
  hit: new Howl({
    src: ['https://assets.mixkit.co/sfx/preview/mixkit-falling-on-metal-debris-2244.mp3'],
    volume: 0.3
  })
};

export const playSound = (name: keyof typeof sounds) => {
  const { isMuted } = getStoreState();
  if (!isMuted) {
    sounds[name].play();
  }
};

export const AudioPlayer = () => {
  const { isMuted } = useStore();

  useEffect(() => {
    if (isMuted) {
      Object.values(sounds).forEach(s => s.mute(true));
    } else {
      Object.values(sounds).forEach(s => s.mute(false));
      if (!sounds.bgm.playing()) {
        sounds.bgm.play();
      }
    }
  }, [isMuted]);

  return null;
};