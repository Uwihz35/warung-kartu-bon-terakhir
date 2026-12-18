// Warung Kartu entry: input (mouse + keyboard), flow, sound hooks and
// deterministic screenshot presets (?shot=cover|title|draft|win|loss&seed=N).
import { newGame, startRound, serve, skipCustomer, nextAfterResult, pickDraft } from './game-state.js';
import { cardByName } from './cards-catalogue.js';
import { render } from './render-table.js';
import { sfx } from './audio-synth.js';

const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
let state = newGame(Number(params.get('seed') || 20261218));
startRound(state); state.screen = 'title';

function paint() { render(state, root); bind(); }
function toggle(i) {
  if (state.screen !== 'play') return;
  if (state.selected.has(i)) state.selected.delete(i);
  else if (state.selected.size < 3) { state.selected.add(i); sfx.flip(); }
  paint();
}
function doServe() {
  if (state.screen === 'title') { state.screen = 'play'; paint(); return; }
  if (state.screen === 'result') { nextAfterResult(state); paint(); return; }
  if (state.screen === 'win' || state.screen === 'loss') { state = newGame(state.seed + 1); startRound(state); paint(); return; }
  if (state.screen !== 'play' || !state.selected.size) return;
  const bon = state.bonMode;
  const r = serve(state);
  if (r) { if (bon && r.win) sfx.stamp(); else if (r.win) sfx.coin(); else sfx.lose(); }
  paint();
}
function bind() {
  root.querySelectorAll('[data-card]').forEach(el =>
    el.addEventListener('click', () => toggle(Number(el.dataset.card))));
  root.querySelectorAll('[data-draft]').forEach(el =>
    el.addEventListener('click', () => { sfx.draft(); pickDraft(state, state.draftChoices[Number(el.dataset.draft)]); paint(); }));
  const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  on('start', doServe); on('serve', doServe); on('next', doServe); on('again', doServe);
  on('bon', () => { state.bonMode = !state.bonMode; sfx.stamp(); paint(); });
  on('skip', () => { if (state.screen === 'play') { skipCustomer(state); sfx.lose(); paint(); } });
}
addEventListener('keydown', e => {
  if (e.key >= '1' && e.key <= '5') toggle(Number(e.key) - 1);
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doServe(); }
  else if (e.key.toLowerCase() === 'b' && state.screen === 'play') { state.bonMode = !state.bonMode; paint(); }
  else if (e.key.toLowerCase() === 'd' && state.screen === 'play') { skipCustomer(state); paint(); }
});

// --- screenshot presets: real states reached through the real rules ---
function preset(name) {
  if (name === 'cover') {
    state.round = 3; state.cash = 86; state.rivalCash = 64; state.reputation = 6;
    state.piutang = [{ who: 'Mahasiswa Tanggal Tua', amount: 27, risk: 45, dueRound: 4, resolved: false },
                     { who: 'Nenek Langganan', amount: 18, risk: 3, dueRound: 3, resolved: true }];
    state.log = ['💸 Bon Nenek Langganan LUNAS +Rp18rb', '✅ Ibu Kos Teliti bayar Rp29rb', '🃏 Draft: Rendang Sapi masuk dek'];
    state.hand = ['Nasi Pulen', 'Ayam Geprek', 'Sambal Bawang', 'Es Teh Manis', 'Rendang Sapi'].map(cardByName);
    startRound(state);
    state.hand = ['Nasi Pulen', 'Ayam Geprek', 'Sambal Bawang', 'Es Teh Manis', 'Rendang Sapi'].map(cardByName);
    state.selected = new Set([0, 1, 2]); state.bonMode = true; // combo + bon decision, both live
    state.message = '✨ Combo Ayam Geprek Sultan terpasang! Sajikan, atau bon dulu +50%?';
  } else if (name === 'draft') {
    state.round = 2; state.cash = 58; state.rivalCash = 49; state.reputation = 5;
    state.draftChoices = ['Rendang Sapi', 'Martabak Manis', 'Udang Saus Padang'].map(cardByName);
    state.screen = 'draft';
  } else if (name === 'win' || name === 'loss') {
    state.round = 8; state.cash = name === 'win' ? 214 : 96; state.rivalCash = name === 'win' ? 131 : 178;
    state.reputation = name === 'win' ? 8 : 2;
    state.stats = { won: name === 'win' ? 6 : 3, lost: name === 'win' ? 2 : 5, combos: 3,
      bonPaid: 2, bonFailed: 1, drafted: ['Rendang Sapi', 'Martabak Manis', 'Sop Buntut'] };
    state.screen = name;
  }
}
if (params.get('shot')) preset(params.get('shot'));
paint();
window.__warung = { get state() { return state; }, serve: doServe, toggle };
