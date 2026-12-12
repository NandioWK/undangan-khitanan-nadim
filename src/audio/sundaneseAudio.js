/**
 * Background Audio Player for Undangan Digital Walimatul Khitan Nadim Athar Muammar
 * Plays the user-provided MP3 track (/audio/backsound.mp3) cleanly on loop
 * with smooth volume fade-in/out and reliable mobile tap autoplay unlock.
 */

const AUDIO_SRC = '/audio/backsound.mp3';

class InvitationAudioEngine {
  constructor() {
    this.audio = null;
    this.playing = false;
    this.fadeTimer = null;
    this.targetVolume = 0.85;
  }

  _ensureAudio() {
    if (this.audio) return this.audio;
    const el = new Audio(AUDIO_SRC);
    el.loop = true;
    el.preload = 'auto';
    el.playsInline = true;
    el.volume = 0;
    this.audio = el;
    return el;
  }

  _clearFade() {
    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  _fadeVolume(to, durationMs = 600, onDone) {
    this._clearFade();
    if (!this.audio) return;

    const steps = 16;
    const stepMs = Math.max(16, Math.round(durationMs / steps));
    const startVol = this.audio.volume;
    const delta = (to - startVol) / steps;
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      if (!this.audio) {
        this._clearFade();
        return;
      }
      if (currentStep >= steps) {
        this.audio.volume = Math.max(0, Math.min(1, to));
        this._clearFade();
        if (onDone) onDone();
      } else {
        this.audio.volume = Math.max(0, Math.min(1, startVol + delta * currentStep));
      }
    }, stepMs);
  }

  async start() {
    try {
      const el = this._ensureAudio();
      if (this.playing && !el.paused) return true;

      el.volume = Math.max(el.volume, 0.05);
      await el.play();
      this.playing = true;
      this._fadeVolume(this.targetVolume, 750);
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  pause() {
    this.playing = false;
    if (!this.audio) return;
    this._fadeVolume(0, 260, () => {
      if (!this.playing && this.audio) {
        this.audio.pause();
      }
    });
  }

  async toggle() {
    if (this.playing) {
      this.pause();
      return false;
    }
    return this.start();
  }

  dispose() {
    this._clearFade();
    this.playing = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }
}

export const sundaneseAudio = new InvitationAudioEngine();
