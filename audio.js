// Syed Razi — Lightweight Web Audio Engine (Fresh Soft Tune, Claps, SFX & Voice)
(function () {
  let ctx = null;
  let noiseBuffer = null;
  let musicEnabled = true;
  let sfxEnabled = true;
  let musicTimer = null;
  let noteIndex = 0;

  // Fresh gentle G-major pentatonic melody (uplifting & calm for focus)
  const MELODY = [
    392.00, 0, 493.88, 587.33, 659.25, 0, 587.33, 493.88,
    587.33, 0, 783.99, 659.25, 587.33, 0, 493.88, 0,
    440.00, 0, 493.88, 587.33, 659.25, 0, 587.33, 440.00,
    493.88, 587.33, 440.00, 0, 392.00, 0, 0, 0
  ];

  const BASS = [
    196.00, 196.00, 246.94, 220.00,
    164.81, 164.81, 220.00, 196.00
  ];

  function ensureContext() {
    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (!noiseBuffer && ctx) {
        const len = Math.floor(ctx.sampleRate * 0.2);
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, duration, volume, type, delay) {
    const c = ensureContext();
    if (!c || !freq) return;
    try {
      const t0 = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(volume || 0.08, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (duration || 0.25));

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + (duration || 0.25) + 0.03);
    } catch (e) {}
  }

  function singleClap(delay, volume) {
    const c = ensureContext();
    if (!c || !noiseBuffer) return;
    try {
      const t0 = c.currentTime + (delay || 0);
      const src = c.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1180 + Math.random() * 720, t0);
      filter.Q.setValueAtTime(1.5 + Math.random() * 0.9, t0);

      const gain = c.createGain();
      const vol = volume || (0.12 + Math.random() * 0.07);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.085 + Math.random() * 0.045);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start(t0);
      src.stop(t0 + 0.14);
    } catch (e) {}
  }

  function playClaps(count, spreadSec, volScale) {
    if (!sfxEnabled) return;
    ensureContext();
    const total = count || 10;
    const spread = spreadSec || 1.05;
    const scale = volScale || 1;
    for (let i = 0; i < total; i++) {
      const base = (i / total) * spread;
      const jitter = (Math.random() - 0.5) * 0.08;
      singleClap(Math.max(0, base + jitter), (0.09 + Math.random() * 0.06) * scale);
    }
  }

  function startMusicLoop() {
    if (musicTimer || !musicEnabled) return;
    musicTimer = setInterval(() => {
      if (!musicEnabled || !ctx || ctx.state !== 'running') return;
      const note = MELODY[noteIndex % MELODY.length];
      if (note > 0) {
        playTone(note, 0.38, 0.025, 'triangle', 0);
      }
      if (noteIndex % 4 === 0) {
        const bassNote = BASS[Math.floor(noteIndex / 4) % BASS.length];
        playTone(bassNote, 0.72, 0.017, 'sine', 0);
      }
      noteIndex++;
    }, 360);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  window.GameAudio = {
    unlock() {
      ensureContext();
      if (musicEnabled) startMusicLoop();
    },

    setMusic(on) {
      musicEnabled = !!on;
      if (musicEnabled) {
        ensureContext();
        startMusicLoop();
      } else {
        stopMusicLoop();
      }
    },

    setSfx(on) {
      sfxEnabled = !!on;
    },

    playTap() {
      if (!sfxEnabled) return;
      playTone(720, 0.07, 0.045, 'sine', 0);
    },

    playCorrect() {
      if (!sfxEnabled) return;
      ensureContext();
      playTone(587.33, 0.14, 0.09, 'triangle', 0.00);
      playTone(739.99, 0.15, 0.09, 'triangle', 0.09);
      playTone(880.00, 0.22, 0.10, 'triangle', 0.18);
      playTone(1174.66, 0.32, 0.08, 'sine', 0.27);
      playClaps(10, 0.95, 0.9);
    },

    playWrong() {
      if (!sfxEnabled) return;
      ensureContext();
      playTone(270, 0.16, 0.06, 'sine', 0.00);
      playTone(215, 0.24, 0.06, 'triangle', 0.14);
    },

    playFanfare() {
      if (!sfxEnabled) return;
      ensureContext();
      const notes = [587.33, 739.99, 880.00, 1174.66, 880.00, 1174.66];
      const times = [0, 0.12, 0.24, 0.36, 0.52, 0.64];
      const durs = [0.16, 0.16, 0.16, 0.22, 0.14, 0.55];
      for (let i = 0; i < notes.length; i++) {
        playTone(notes[i], durs[i], 0.11, 'triangle', times[i]);
      }
      playClaps(24, 1.85, 1.05);
    },

    playClaps,

    speak(text) {
      try {
        if (!('speechSynthesis' in window) || !text) return;
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = 0.9;
        utter.pitch = 1.05;
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    },

    stopSpeak() {
      try {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      } catch (e) {}
    }
  };
})();
