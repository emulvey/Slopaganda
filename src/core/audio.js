/**
 * Tiny zero-dependency Web Audio synth for crisp satirical console SFX.
 */
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, duration = 0.08, type = 'triangle', volume = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  click() {
    this.tone(520, 0.045, 'triangle', 0.06);
  }

  stamp() {
    this.tone(180, 0.09, 'sawtooth', 0.08);
    this.tone(110, 0.12, 'square', 0.06, 0.03);
  }

  renderWhoosh() {
    this.tone(240, 0.08, 'sine', 0.06, 0);
    this.tone(360, 0.08, 'sine', 0.06, 0.07);
    this.tone(540, 0.11, 'triangle', 0.07, 0.14);
  }

  cash() {
    this.tone(587, 0.09, 'triangle', 0.08, 0);
    this.tone(880, 0.16, 'triangle', 0.09, 0.08);
  }

  alert() {
    this.tone(220, 0.14, 'sawtooth', 0.08, 0);
    this.tone(165, 0.2, 'sawtooth', 0.08, 0.13);
  }

  victory() {
    [523, 659, 784, 1046].forEach((f, i) => {
      this.tone(f, 0.18, 'triangle', 0.09, i * 0.1);
    });
  }
}

export const sound = new SoundEngine();
