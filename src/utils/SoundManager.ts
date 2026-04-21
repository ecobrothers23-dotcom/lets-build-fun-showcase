import { Howl } from 'howler';

const sounds: Record<string, string> = {
  shoot: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  jetpack: 'https://assets.mixkit.co/active_storage/sfx/2591/2591-preview.mp3',
  break: 'https://assets.mixkit.co/active_storage/sfx/1706/1706-preview.mp3',
  explode: 'https://assets.mixkit.co/active_storage/sfx/1699/1699-preview.mp3',
  music: 'https://assets.mixkit.co/active_storage/sfx/123/123-preview.mp3', // Placeholder for ambient
};

class SoundManagerClass {
  private instances: Record<string, Howl> = {};
  private muted: boolean = localStorage.getItem('muted') === 'true';

  constructor() {
    Object.entries(sounds).forEach(([key, src]) => {
      this.instances[key] = new Howl({
        src: [src],
        volume: key === 'jetpack' ? 0.3 : 0.5,
        loop: key === 'jetpack' || key === 'music',
        mute: this.muted,
      });
    });
  }

  play(key: string) {
    if (this.instances[key]) {
      this.instances[key].play();
    }
  }

  playLoop(key: string) {
    if (this.instances[key] && !this.instances[key].playing()) {
      this.instances[key].play();
    }
  }

  stop(key: string) {
    if (this.instances[key]) {
      this.instances[key].stop();
    }
  }

  setMute(mute: boolean) {
    this.muted = mute;
    Object.values(this.instances).forEach((h) => h.mute(mute));
  }
}

export const SoundManager = new SoundManagerClass();