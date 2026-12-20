import { audioManifest, type AudioEntry, type AudioKey } from './audioManifest';

class AudioService {
  private currentVoice: HTMLAudioElement | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopVoice();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getEntry(key: AudioKey): AudioEntry {
    return audioManifest[key];
  }

  public stopVoice() {
    if (this.currentVoice) {
      this.currentVoice.pause();
      this.currentVoice.currentTime = 0;
      this.currentVoice = null;
    }
  }

  public async play(key: AudioKey): Promise<void> {
    if (this.muted) return;

    const entry = audioManifest[key];
    if (!entry) {
      console.warn(`[AudioService] Unknown audio key: ${key}`);
      return;
    }

    if (entry.channel === 'voice') {
      this.stopVoice();
    }

    const audio = new Audio(entry.url);

    if (entry.channel === 'voice') {
      this.currentVoice = audio;
    }

    try {
      await audio.play();
    } catch (err) {
      console.warn(`[AudioService] Could not play "${key}" (${entry.url}):`, err);
    }
  }
}

export const audioService = new AudioService();