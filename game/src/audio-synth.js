// Tiny WebAudio synth: card flips, coin chimes, bon stamp, win flourish. No files.
let ctx = null;
function ac() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); return ctx; }
function tone(freq, t0, dur, type = 'sine', gain = 0.12) {
  const a = ac(), o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur);
}
export const sfx = {
  flip() { tone(520, 0, 0.07, 'triangle', 0.06); tone(780, 0.05, 0.07, 'triangle', 0.05); },
  coin() { tone(988, 0, 0.12, 'square', 0.05); tone(1319, 0.09, 0.2, 'square', 0.05); },
  stamp() { tone(140, 0, 0.18, 'sine', 0.25); tone(90, 0.02, 0.22, 'sine', 0.2); },
  lose() { tone(392, 0, 0.2, 'triangle'); tone(311, 0.16, 0.2, 'triangle'); tone(262, 0.32, 0.34, 'triangle'); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.28, 'triangle', 0.11)); },
  draft() { tone(659, 0, 0.12, 'triangle'); tone(880, 0.1, 0.2, 'triangle'); },
};
