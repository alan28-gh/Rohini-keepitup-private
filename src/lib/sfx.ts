// Lightweight WebAudio SFX (no files needed). Editable: replace with real mp3s in /public/media/sfx
let ctx: AudioContext | null = null;
function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

function tone(freq: number, dur = 0.2, type: OscillatorType = "sine", gain = 0.2, slide = 0) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + dur);
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start(); o.stop(a.currentTime + dur);
}
function noise(dur = 0.4, gain = 0.3) {
  const a = ac(); if (!a) return;
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = a.createBufferSource(); s.buffer = buf;
  const g = a.createGain(); g.gain.value = gain;
  s.connect(g).connect(a.destination); s.start();
}

export const sfx = {
  tick: () => tone(660, 0.15, "sine", 0.18),
  bass: () => { tone(80, 0.6, "sine", 0.5, -40); noise(0.2, 0.15); },
  firework: () => { tone(900, 0.05, "sine", 0.2, 800); setTimeout(() => noise(0.6, 0.4), 50); },
  sparkle: () => { tone(2200, 0.12, "triangle", 0.12); setTimeout(() => tone(2800, 0.1, "triangle", 0.1), 60); },
  pop: () => { tone(400, 0.08, "square", 0.2, 200); noise(0.15, 0.2); },
  paper: () => noise(0.5, 0.12),
  step: () => tone(180, 0.08, "sine", 0.18),
  blow: () => noise(0.7, 0.18),
  open: () => { tone(523, 0.15, "triangle", 0.18); setTimeout(() => tone(784, 0.2, "triangle", 0.18), 100); setTimeout(() => tone(1047, 0.25, "triangle", 0.18), 220); },
};
