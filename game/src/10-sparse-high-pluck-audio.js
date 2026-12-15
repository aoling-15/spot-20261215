// Sparse high plucks only — no sustained low drone, ever. M mutes.
const DW_AUDIO = {
  ctx: null, muted: false,
  ensure() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* silent */ } }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  pluck(freq, delay, gain) {
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime + (delay || 0);
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + 0.55);
  },
  found(combo) { const base = 880 * Math.pow(2, Math.min(combo, 8) / 12); this.pluck(base, 0); this.pluck(base * 1.5, 0.07, 0.08); },
  wrong() { this.pluck(392, 0, 0.07); },
  bell() { this.pluck(1568, 0, 0.1); this.pluck(2093, 0.12, 0.07); this.pluck(1568, 0.3, 0.05); },
  win() { [1047, 1319, 1568, 2093].forEach((f, i) => this.pluck(f, i * 0.11, 0.1)); },
  hint() { this.pluck(1319, 0, 0.08); this.pluck(1760, 0.09, 0.06); },
};
