// Web Audio API 轻量音效合成器（仿多邻国清脆反馈，零音频文件依赖）
window.DuoSound = (function () {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function playTone(freq, startOffset, duration, type = "sine", gainVal = 0.14) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + startOffset;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) { enabled = !!val; },
    isEnabled() { return enabled; },
    click() {
      playTone(520, 0, 0.06, "triangle", 0.08);
    },
    correct() {
      playTone(587.33, 0, 0.11, "triangle", 0.16);
      playTone(880.0, 0.09, 0.18, "triangle", 0.18);
    },
    wrong() {
      playTone(240, 0, 0.14, "sawtooth", 0.09);
      playTone(195, 0.11, 0.2, "sawtooth", 0.08);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => playTone(f, i * 0.09, 0.24, "triangle", 0.16));
    },
    chest() {
      const notes = [659.25, 783.99, 987.77, 1318.5];
      notes.forEach((f, i) => playTone(f, i * 0.07, 0.22, "sine", 0.15));
    }
  };
})();
