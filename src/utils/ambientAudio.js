class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.bgGain = null;
    this.bgInterval = null;
    this.snippetTimeout = null;
    this.snippetInterval = null;
    this.isBgPlaying = false;
    this.activeTrackId = null;
    this.htmlAudio = null;
    this.isTrackMuted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);

      this.bgGain = this.ctx.createGain();
      this.bgGain.gain.value = 1.0;
      this.bgGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      return this.ctx.resume().catch(() => {});
    }
    return Promise.resolve();
  }

  playSoftChord(freqs, duration = 3.2, volume = 0.08, targetNode = null) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(950, now);
    filter.Q.value = 0.7;
    filter.connect(targetNode || this.masterGain);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      // Subtle detune for warm lo-fi feel
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume / freqs.length, now + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(filter);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  }

  startBackground() {
    this.ensureContext();
    if (this.isBgPlaying) return true;

    this.isBgPlaying = true;
    if (this.bgGain && this.ctx) {
      this.bgGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.bgGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
    }
    const progression = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0], // G6
    ];
    let step = 0;
    this.playSoftChord(progression[step % progression.length], 3.8, 0.14, this.bgGain);
    this.bgInterval = setInterval(() => {
      if (!this.isBgPlaying) return;
      step += 1;
      this.playSoftChord(progression[step % progression.length], 3.8, 0.14, this.bgGain);
    }, 3400);
    return true;
  }

  toggleBackground() {
    this.ensureContext();
    if (this.isBgPlaying) {
      this.stopBackground();
      return false;
    }
    return this.startBackground();
  }

  stopBackground() {
    this.isBgPlaying = false;
    if (this.bgInterval) {
      clearInterval(this.bgInterval);
      this.bgInterval = null;
    }
    if (this.bgGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.bgGain.gain.cancelScheduledValues(now);
      this.bgGain.gain.setTargetAtTime(0.0001, now, 0.02);
    }
  }

  playTrackSnippet(track, onEnd) {
    this.stopBackground();
    this.stopTrackSnippet();
    this.ensureContext();
    this.activeTrackId = track.id;
    this.isTrackMuted = false;

    if (track.audioUrl) {
      this.htmlAudio = new Audio(track.audioUrl);
      this.htmlAudio.volume = 0.65;
      this.htmlAudio.muted = false;
      this.htmlAudio.onended = () => {
        this.stopTrackSnippet();
        onEnd?.();
      };
      this.htmlAudio.play().catch(() => {});
      return;
    }

    const chords = track.chords || [[261.63, 329.63, 392.0]];
    let idx = 0;
    this.playSoftChord(chords[0], 3.6, 0.22);
    this.snippetInterval = setInterval(() => {
      idx += 1;
      this.playSoftChord(chords[idx % chords.length], 3.6, 0.22);
    }, 3200);

    this.snippetTimeout = setTimeout(() => {
      this.stopTrackSnippet();
      onEnd?.();
    }, 15000);
  }

  toggleTrackMute() {
    this.isTrackMuted = !this.isTrackMuted;
    if (this.htmlAudio) {
      this.htmlAudio.muted = this.isTrackMuted;
    }
    return this.isTrackMuted;
  }

  stopTrackSnippet() {
    this.activeTrackId = null;
    this.isTrackMuted = false;
    if (this.snippetInterval) {
      clearInterval(this.snippetInterval);
      this.snippetInterval = null;
    }
    if (this.snippetTimeout) {
      clearTimeout(this.snippetTimeout);
      this.snippetTimeout = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
  }
}

export const audioEngine = new AmbientAudioEngine();
