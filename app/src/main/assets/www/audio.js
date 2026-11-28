/* 효과음: Web Audio로 직접 합성 (녹음 파일 없음) */
(function () {
  let ctx = null, master = null, noiseBuf = null;
  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.55;
      master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const now = () => ctx.currentTime;

  function tone({ type = 'sine', f0 = 440, f1 = null, dur = 0.3, vol = 0.4, at = 0, attack = 0.01, filter = null, vibrato = 0 }) {
    const t = now() + at;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (vibrato) {
      const l = ctx.createOscillator(), lg = ctx.createGain();
      l.frequency.value = vibrato; lg.gain.value = f0 * 0.06;
      l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.05);
    }
    if (filter) {
      const bq = ctx.createBiquadFilter();
      bq.type = filter.type || 'lowpass';
      bq.frequency.setValueAtTime(filter.f0, t);
      if (filter.f1) bq.frequency.exponentialRampToValueAtTime(filter.f1, t + dur);
      bq.Q.value = filter.q || 1;
      node.connect(bq); node = bq;
    }
    node.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function noise({ dur = 0.3, vol = 0.3, at = 0, type = 'bandpass', f0 = 1000, f1 = null, q = 1, attack = 0.01 }) {
    const t = now() + at;
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const bq = ctx.createBiquadFilter();
    bq.type = type; bq.Q.value = q;
    bq.frequency.setValueAtTime(f0, t);
    if (f1) bq.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bq); bq.connect(g); g.connect(master);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }

  const NOTES = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];

  const SFX = {
    // 귀여운 공룡 울음 (너무 무섭지 않게)
    roar() {
      tone({ type: 'sawtooth', f0: 190, f1: 85, dur: 0.9, vol: 0.35, attack: 0.08, filter: { f0: 1400, f1: 300 }, vibrato: 18 });
      tone({ type: 'square', f0: 95, f1: 60, dur: 0.85, vol: 0.12, attack: 0.08, filter: { f0: 600, f1: 200 } });
      noise({ dur: 0.8, vol: 0.18, f0: 900, f1: 300, q: 0.8, attack: 0.06 });
    },
    smallRoar() {
      tone({ type: 'sawtooth', f0: 420, f1: 260, dur: 0.45, vol: 0.25, attack: 0.03, filter: { f0: 2200, f1: 700 }, vibrato: 22 });
    },
    pop() { tone({ type: 'sine', f0: 500, f1: 1200, dur: 0.15, vol: 0.4 }); },
    boing() { tone({ type: 'sine', f0: 220, f1: 660, dur: 0.35, vol: 0.4, vibrato: 12 }); },
    chime() { [0, 0.09, 0.18, 0.3].forEach((at, i) => tone({ type: 'triangle', f0: [1046.5, 1318.5, 1568, 2093][i], dur: 0.5, vol: 0.25, at })); },
    sparkle() { [0, 0.06, 0.12, 0.18, 0.24].forEach((at) => tone({ type: 'triangle', f0: 1500 + Math.random() * 1500, dur: 0.25, vol: 0.12, at })); },
    munch() { [0, 0.16, 0.32].forEach((at) => noise({ dur: 0.1, vol: 0.35, f0: 1800, q: 1.5, at })); },
    thump() {
      tone({ type: 'sine', f0: 140, f1: 40, dur: 0.5, vol: 0.7 });
      noise({ dur: 0.25, vol: 0.3, type: 'lowpass', f0: 500 });
    },
    stomp() { this.thump(); setTimeout(() => this.thump(), 380); },
    whoosh() { noise({ dur: 0.6, vol: 0.3, f0: 400, f1: 2500, q: 2, attack: 0.15 }); },
    flap() { [0, 0.18, 0.36].forEach((at) => noise({ dur: 0.14, vol: 0.25, f0: 700, f1: 300, q: 1, at })); },
    splash() { noise({ dur: 0.5, vol: 0.35, type: 'highpass', f0: 1500, q: 0.7 }); tone({ type: 'sine', f0: 900, f1: 300, dur: 0.2, vol: 0.2 }); },
    crack() { noise({ dur: 0.08, vol: 0.5, type: 'highpass', f0: 2500 }); noise({ dur: 0.06, vol: 0.4, type: 'highpass', f0: 3000, at: 0.07 }); },
    hatch() { this.crack(); tone({ type: 'sine', f0: 600, f1: 1400, dur: 0.25, vol: 0.35, at: 0.12 }); tone({ type: 'sine', f0: 900, f1: 1800, dur: 0.2, vol: 0.3, at: 0.32 }); },
    peep() { tone({ type: 'sine', f0: 1400, f1: 2000, dur: 0.12, vol: 0.3 }); tone({ type: 'sine', f0: 1500, f1: 2200, dur: 0.12, vol: 0.3, at: 0.16 }); },
    trumpet(i = 0) {
      const f = NOTES[i % NOTES.length] / 2;
      tone({ type: 'sawtooth', f0: f * 0.94, f1: f, dur: 0.7, vol: 0.3, attack: 0.05, filter: { f0: 2400, f1: 900, q: 2 }, vibrato: 5 });
      tone({ type: 'square', f0: f / 2, dur: 0.7, vol: 0.08, attack: 0.05, filter: { f0: 800 } });
    },
    page() { noise({ dur: 0.35, vol: 0.18, f0: 3000, f1: 1200, q: 0.6, attack: 0.05 }); },
    correct() { [0, 0.12, 0.24].forEach((at, i) => tone({ type: 'triangle', f0: [783.99, 987.77, 1318.5][i], dur: 0.35, vol: 0.3, at })); },
    wrong() { tone({ type: 'sine', f0: 330, f1: 220, dur: 0.35, vol: 0.3 }); },
    fanfare() { [0, 0.15, 0.3, 0.5].forEach((at, i) => tone({ type: 'square', f0: [523.25, 659.25, 783.99, 1046.5][i], dur: i === 3 ? 0.8 : 0.2, vol: 0.15, at, filter: { f0: 3000 } })); },
    buzz() { tone({ type: 'sawtooth', f0: 180, f1: 220, dur: 0.7, vol: 0.12, attack: 0.05, filter: { f0: 900 }, vibrato: 30 }); },
    chirp() { [0, 0.12, 0.24, 0.5, 0.62, 0.74].forEach((at) => tone({ type: 'sine', f0: 4200, f1: 3900, dur: 0.07, vol: 0.12, at })); },
    cicada() { tone({ type: 'square', f0: 4000, dur: 1.1, vol: 0.05, attack: 0.15, filter: { type: 'bandpass', f0: 4500, q: 4 }, vibrato: 40 }); noise({ dur: 1.1, vol: 0.08, f0: 5000, q: 6, attack: 0.15 }); },
    blub() { [0, 0.12, 0.22].forEach((at, i) => tone({ type: 'sine', f0: 300 + i * 120, f1: 700 + i * 150, dur: 0.1, vol: 0.25, at })); },
    note(i) { tone({ type: 'triangle', f0: NOTES[i % NOTES.length], dur: 0.4, vol: 0.25 }); },
  };

  window.sfx = function (name, arg) {
    try { if (!ac()) return; SFX[name] && SFX[name](arg); } catch (e) { /* 소리 실패는 무시 */ }
  };
  window.unlockAudio = () => { try { ac(); } catch (e) { } };
})();
