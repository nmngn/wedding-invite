/**
 * =========================================================================
 * ROMANTIC WEDDING AUDIO ENGINE
 * - Hỗ trợ file .mp3 riêng từ config.music.audioUrl
 * - Nếu chưa có file .mp3, tự động phát bản Piano & Warm Pad lãng mạn
 *   (Canon-inspired / Debussy-esque gentle arpeggio) bằng Web Audio API
 *   mượt mà, ấm áp, không bị chói tai, fade-in/fade-out tinh tế.
 * =========================================================================
 */

class WeddingMusicPlayer {
  constructor(config) {
    this.config = config || {};
    this.isPlaying = false;
    this.audioEl = null;
    this.ctx = null;
    this.masterGain = null;
    this.schedulerTimer = null;
    this.stepIndex = 0;

    // Gentle romantic progression in F major / D minor (warm, dreamy wedding piano feel)
    // Frequencies in Hz
    this.sequence = [
      // Bar 1: Fmaj7 (F3, C4, E4, A4)
      { bass: 174.61, arp: [261.63, 329.63, 440.00, 523.25], melody: 659.25 },
      // Bar 2: C/E (E3, G3, C4, G4)
      { bass: 164.81, arp: [261.63, 329.63, 392.00, 523.25], melody: 587.33 },
      // Bar 3: Dm9 (D3, A3, E4, F4)
      { bass: 146.83, arp: [220.00, 293.66, 349.23, 440.00], melody: 523.25 },
      // Bar 4: Am7 (A2, E3, G3, C4)
      { bass: 110.00, arp: [220.00, 261.63, 329.63, 392.00], melody: 440.00 },
      // Bar 5: Bbmaj7 (Bb2, F3, A3, D4)
      { bass: 116.54, arp: [233.08, 293.66, 349.23, 440.00], melody: 587.33 },
      // Bar 6: F/A (A2, F3, A3, C4)
      { bass: 110.00, arp: [261.63, 349.23, 440.00, 523.25], melody: 523.25 },
      // Bar 7: Gm7 (G2, D3, F3, Bb3)
      { bass: 98.00, arp: [196.00, 293.66, 349.23, 466.16], melody: 440.00 },
      // Bar 8: C9sus4 -> C7 (C3, G3, Bb3, D4)
      { bass: 130.81, arp: [261.63, 329.63, 392.00, 523.25], melody: 392.00 }
    ];
  }

  start() {
    if (this.isPlaying) return;

    if (this.config.audioUrl && this.config.audioUrl.trim() !== "") {
      if (!this.audioEl) {
        this.audioEl = new Audio(this.config.audioUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.55;
      }
      this.audioEl.play().then(() => {
        this.isPlaying = true;
        this._syncUI();
      }).catch(() => {});
      return;
    }

    // Web Audio Warm Piano Arpeggio
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Gentle lowpass filter for silky felt-piano warmth
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = "lowpass";
      this.filter.frequency.setValueAtTime(1650, this.ctx.currentTime);

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.18, now, 0.9);

    this.isPlaying = true;
    this._syncUI();
    this._playBar();
    this.schedulerTimer = setInterval(() => {
      if (this.isPlaying) this._playBar();
    }, 3400);
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this._syncUI();

    if (this.audioEl) {
      this.audioEl.pause();
      return;
    }

    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  _playBar() {
    if (!this.ctx || !this.isPlaying) return;
    const bar = this.sequence[this.stepIndex % this.sequence.length];
    const now = this.ctx.currentTime + 0.05;

    // Warm soft bass note
    this._triggerFeltNote(bar.bass, now, 3.2, 0.28, "sine");
    this._triggerFeltNote(bar.bass * 2, now, 2.8, 0.12, "triangle");

    // Delicate arpeggio notes
    bar.arp.forEach((freq, i) => {
      this._triggerFeltNote(freq, now + i * 0.52, 2.1, 0.16, "triangle");
    });

    // Expressive top melody shimmer
    this._triggerFeltNote(bar.melody, now + 0.3, 2.6, 0.11, "sine");
    if (this.stepIndex % 2 === 1) {
      this._triggerFeltNote(bar.arp[3], now + 2.1, 1.6, 0.1, "sine");
    }

    this.stepIndex++;
  }

  _triggerFeltNote(freq, startTime, duration, volume, type = "sine") {
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(noteGain);
    noteGain.connect(this.filter);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  _syncUI() {
    const btn = document.getElementById("music-toggle");
    if (!btn) return;
    btn.classList.toggle("is-playing", this.isPlaying);
    btn.setAttribute("aria-pressed", String(this.isPlaying));
  }
}

window.WeddingMusicPlayer = WeddingMusicPlayer;
