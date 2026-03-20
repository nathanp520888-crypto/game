KOF.Audio = {
  ctx: null,
  initialized: false,

  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio not available');
    }
  },

  _play(freq, type, duration, volume, filterFreq) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume || 0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    if (filterFreq) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = filterFreq;
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  _noise(duration, volume) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume || 0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000;
    filter.Q.value = 1;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    source.start();
  },

  playHit() {
    this._noise(0.08, 0.35);
    this._play(200, 'sine', 0.06, 0.25);
  },

  playHeavyHit() {
    this._noise(0.12, 0.4);
    this._play(120, 'sine', 0.1, 0.3);
    this._play(80, 'square', 0.08, 0.15);
  },

  playBlock() {
    this._play(800, 'sine', 0.04, 0.2);
    this._play(1200, 'sine', 0.03, 0.15);
  },

  playWhiff() {
    this._noise(0.06, 0.1);
  },

  playFireball() {
    this._play(400, 'sine', 0.2, 0.2);
    this._play(300, 'sawtooth', 0.15, 0.1, 800);
  },

  playSpecial() {
    this._play(300, 'square', 0.15, 0.2);
    this._play(450, 'sine', 0.2, 0.15);
  },

  playSuper() {
    this._play(200, 'sawtooth', 0.3, 0.25, 1200);
    this._play(400, 'sine', 0.25, 0.2);
    this._play(600, 'sine', 0.2, 0.15);
  },

  playKO() {
    this._play(150, 'sawtooth', 0.5, 0.3, 600);
    this._noise(0.3, 0.2);
  },

  playMenuSelect() {
    this._play(440, 'sine', 0.08, 0.2);
    this._play(660, 'sine', 0.06, 0.15);
  },

  playMenuMove() {
    this._play(330, 'sine', 0.04, 0.15);
  },

  playRoundStart() {
    this._play(330, 'sine', 0.1, 0.2);
    setTimeout(() => this._play(440, 'sine', 0.1, 0.2), 100);
    setTimeout(() => this._play(660, 'sine', 0.15, 0.25), 200);
  },

  playGuardBreak() {
    this._noise(0.15, 0.35);
    this._play(1500, 'sine', 0.1, 0.25);
    this._play(800, 'sine', 0.15, 0.2);
  }
};
