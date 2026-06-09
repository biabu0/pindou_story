class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.currentMusicNodes = [];
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API 不可用');
      return;
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.8;
    this.masterGain.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.25;
    this.musicGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.4;
    this.sfxGain.connect(this.masterGain);
  }

  ensureContext() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // ==================== 音效 ====================

  playBeadPlace() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.03);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  playBeadRemove() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.06);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  playButtonClick() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, t);
    osc.frequency.setValueAtTime(600, t + 0.02);

    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  playSubmit() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;

    // 熨斗滑过声（白噪声 + 滤波器）
    const bufferSize = this.ctx.sampleRate * 0.3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.linearRampToValueAtTime(200, t + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.linearRampToValueAtTime(0.01, t + 0.3);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(t);
    noise.stop(t + 0.3);
  }

  playScore3Star() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = [523, 659, 784]; // C5, E5, G5
    const duration = 0.15;

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const start = t + i * duration;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, start + duration + 0.1);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + duration + 0.1);
    });
  }

  playScore2Star() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const notes = [523, 659]; // C5, E5
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const start = t + i * 0.15;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, start + 0.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.2);
    });
  }

  playScore1Star() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523, t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.2);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  playScore0Star() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(400, t);
    osc.frequency.linearRampToValueAtTime(200, t + 0.3);
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  playCoin() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(988, t);
    osc.frequency.setValueAtTime(1319, t + 0.06);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.setValueAtTime(0.15, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  playCheckHint() {
    if (!this.sfxEnabled) return;
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.setValueAtTime(660, t + 0.05);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  // ==================== 背景音乐 ====================

  _stopMusicNodes() {
    this.currentMusicNodes.forEach(n => {
      try { n.stop(); } catch(e) {}
    });
    this.currentMusicNodes = [];
  }

  stopMusic() {
    if (this._musicTimer) clearTimeout(this._musicTimer);
    this._musicTimer = null;
    this._stopMusicNodes();
  }

  playMenuMusic() {
    if (!this.musicEnabled) return;
    this.ensureContext();
    this.stopMusic();

    // 温暖的八音盒风格循环
    const melody = [
      523, 587, 659, 784,  // C E G C
      659, 587, 523, 440,  // G E C A
      494, 523, 587, 659,  // B C E G
      523, 494, 440, 392   // C B A G
    ];
    const noteLen = 0.5;
    const loopLen = melody.length * noteLen;

    const playLoop = () => {
      if (!this.musicEnabled) return;
      const t = this.ctx.currentTime + 0.05;
      const now = this.ctx.currentTime;

      melody.forEach((freq, i) => {
        const start = t + i * noteLen;
        if (start < now) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.06, start + 0.03);
        gain.gain.setValueAtTime(0.06, start + noteLen * 0.7);
        gain.gain.exponentialRampToValueAtTime(0.01, start + noteLen);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(start);
        osc.stop(start + noteLen + 0.05);
        this.currentMusicNodes.push(osc);
      });

      // 循环
      this._musicTimer = setTimeout(playLoop, loopLen * 1000 - 100);
    };

    playLoop();
  }

  playCraftMusic() {
    if (!this.musicEnabled) return;
    this.ensureContext();
    this.stopMusic();

    // 安静的持续环境音（缓慢变换的和弦）
    const chords = [
      [262, 330, 392], // C major
      [220, 330, 392], // Am
      [247, 330, 392], // Em/B
      [196, 294, 392]  // G
    ];
    const chordLen = 4;

    const playLoop = () => {
      if (!this.musicEnabled) return;
      const t = this.ctx.currentTime + 0.1;
      const chord = chords[Math.floor(Math.random() * chords.length)];

      chord.forEach(freq => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.015, t);
        gain.gain.linearRampToValueAtTime(0.015, t + chordLen - 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, t + chordLen);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(t);
        osc.stop(t + chordLen + 0.05);
        this.currentMusicNodes.push(osc);
      });

      this._musicTimer = setTimeout(playLoop, chordLen * 1000 - 200);
    };

    playLoop();
  }

  playScoreMusic(stars) {
    if (!this.musicEnabled) return;
    this.ensureContext();
    this.stopMusic();

    const t = this.ctx.currentTime;
    let melody;
    if (stars >= 3) {
      melody = [523, 659, 784, 1047];
    } else if (stars >= 2) {
      melody = [523, 659, 784];
    } else if (stars >= 1) {
      melody = [440, 523];
    } else {
      melody = [400, 350];
    }
    const noteLen = 0.25;

    melody.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const start = t + i * noteLen;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.01, start + noteLen + 0.1);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(start);
      osc.stop(start + noteLen + 0.1);
      this.currentMusicNodes.push(osc);
    });
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (!this.musicEnabled) {
      this.stopMusic();
      if (this._musicTimer) clearTimeout(this._musicTimer);
    }
    return this.musicEnabled;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }
}

// 全局单例
const AUDIO = new AudioManager();
