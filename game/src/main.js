// Warung Kartu entry: input (mouse + keyboard), flow, sound hooks and
// deterministic screenshot presets (?shot=combo|bon|draft|final&seed=N) —
// all four are dense full-bleed duel boards, never title/result screens.
import { newGame, startRound, serve, skipCustomer, nextAfterResult, pickDraft } from './game-state.js';
import { cardByName, CUSTOMERS, NIGHT_EVENTS, rivalTierForRound } from './cards-catalogue.js';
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

// --- screenshot presets: four real duel states through the real rules ---
// combo: big combo armed vs Juragan Franchise · bon: pay-later risk live on a
// broke student · draft: rare draft inside the board · final: last customer
// vs Sultan Kuliner with a full bon book. Depth numbers ride in the header.
function preset(name) {
  const setup = (round, cash, rivalCash, reputation) => {
    state.round = round; state.cash = cash; state.rivalCash = rivalCash; state.reputation = reputation;
    startRound(state); state.screen = 'play';
  };
  if (name === 'combo' || name === 'cover') {
    setup(5, 118, 96, 7);
    state.customer = CUSTOMERS.find(c => c.name === 'Pecinta Pedas');
    state.event = NIGHT_EVENTS.find(e => e.name === 'Pasar Malam');
    state.rivalTier = rivalTierForRound(5);
    state.piutang = [{ who: 'Mahasiswa Tanggal Tua', amount: 27, risk: 45, dueRound: 6, resolved: false },
                     { who: 'Nenek Langganan', amount: 18, risk: 3, dueRound: 5, resolved: true }];
    state.log = ['💸 Bon Nenek Langganan LUNAS +Rp18rb', '✅ Ibu Kos Teliti bayar Rp29rb', '🃏 Draft: Rendang Sapi masuk dek'];
    state.stats = { won: 3, lost: 1, combos: 2, bonPaid: 1, bonFailed: 0, drafted: ['Rendang Sapi', 'Ayam Geprek'], eventsSeen: ['Hujan Deras', 'Hari Gajian', 'Pasar Malam'] };
    state.rivalHand = ['Soto Ayam', 'Mie Goreng', 'Es Teh Manis', 'Telur Dadar', 'Kerupuk Udang'].map(cardByName);
    state.rivalIntent = state.rivalHand.slice(0, 3); state.rivalScore = 31;
    state.hand = ['Nasi Pulen', 'Ayam Geprek', 'Sambal Bawang', 'Es Teh Manis', 'Bebek Madura'].map(cardByName);
    state.selected = new Set([0, 1, 2]); state.bonMode = false;
    state.message = '✨ Combo Ayam Geprek Sultan terpasang — rasa meledak, kalahkan Juragan Franchise!';
  } else if (name === 'bon') {
    setup(3, 74, 81, 5);
    state.customer = CUSTOMERS.find(c => c.name === 'Mahasiswa Tanggal Tua');
    state.event = NIGHT_EVENTS.find(e => e.name === 'Tanggal Tua');
    state.rivalTier = rivalTierForRound(3);
    state.piutang = [{ who: 'Guru Honorer', amount: 24, risk: 37, dueRound: 4, resolved: false },
                     { who: 'Ojol Buru-Buru', amount: 21, risk: 20, dueRound: 3, resolved: true }];
    state.log = ['💸 Bon Ojol Buru-Buru LUNAS +Rp21rb', '🧾 Bon baru: Guru Honorer Rp24rb', '✅ Atlet Futsal bayar Rp34rb'];
    state.stats = { won: 2, lost: 0, combos: 1, bonPaid: 1, bonFailed: 0, drafted: [], eventsSeen: ['Hari Gajian', 'Tanggal Tua'] };
    state.rivalHand = ['Bakso Sapi', 'Nasi Uduk', 'Kopi Tubruk', 'Pisang Goreng', 'Tahu Isi'].map(cardByName);
    state.rivalIntent = state.rivalHand.slice(0, 3); state.rivalScore = 27;
    state.hand = ['Nasi Padang', 'Es Teh Manis', 'Ayam Goreng', 'Klepon', 'Sambal Bawang'].map(cardByName);
    state.selected = new Set([0, 1]); state.bonMode = true;
    state.message = '🧾 BON DULU aktif: combo Padang Komplet, bayar +50% besok — berani ambil risiko gagalnya?';
  } else if (name === 'draft') {
    setup(6, 132, 110, 7);
    state.customer = CUSTOMERS.find(c => c.name === 'Streamer Kuliner');
    state.event = NIGHT_EVENTS.find(e => e.name === 'Viral di Medsos');
    state.rivalTier = rivalTierForRound(6);
    state.piutang = [{ who: 'Bos Bengkel', amount: 33, risk: 35, dueRound: 7, resolved: false }];
    state.log = ['✅ Streamer Kuliner bayar Rp41rb', '✨ COMBO: Madura Sultan!', '💸 Bon Nenek Langganan LUNAS +Rp18rb'];
    state.stats = { won: 5, lost: 1, combos: 3, bonPaid: 2, bonFailed: 1, drafted: ['Rendang Sapi', 'Bebek Madura'], eventsSeen: ['Hujan Deras', 'Pasar Malam', 'Viral di Medsos'] };
    state.rivalHand = ['Rendang Sapi', 'Sate Ayam', 'Es Campur', 'Mie Goreng', 'Kerupuk Udang'].map(cardByName);
    state.rivalIntent = state.rivalHand.slice(0, 3); state.rivalScore = 38;
    state.draftChoices = ['Nasi Campur Bali', 'Sop Iga Bakar', 'Ayam Betutu'].map(cardByName);
    state.screen = 'draft';
    state.message = '🃏 Pelanggan 6 tumbang! Draft 1 kartu sultan/langka — dek 24 kartu makin mengerikan.';
  } else if (name === 'final') {
    setup(8, 176, 169, 8);
    state.customer = CUSTOMERS.find(c => c.name === 'Anak Sultan');
    state.event = NIGHT_EVENTS.find(e => e.name === 'Hari Gajian');
    state.rivalTier = rivalTierForRound(8);
    state.piutang = [{ who: 'Mahasiswa Tanggal Tua', amount: 27, risk: 45, dueRound: 9, resolved: false },
                     { who: 'Bos Bengkel', amount: 33, risk: 35, dueRound: 9, resolved: false },
                     { who: 'Nenek Langganan', amount: 18, risk: 3, dueRound: 7, resolved: true }];
    state.log = ['🧾 Bon baru: Bos Bengkel Rp33rb', '✨ COMBO: Campur Juara!', '✅ Keluarga Minggu Pagi bayar Rp36rb'];
    state.stats = { won: 6, lost: 1, combos: 4, bonPaid: 3, bonFailed: 1, drafted: ['Rendang Sapi', 'Bebek Madura', 'Nasi Campur Bali'], eventsSeen: ['Hujan Deras', 'Gajian', 'Pasar Malam', 'Viral'] };
    state.rivalHand = ['Udang Saus Padang', 'Sop Buntut', 'Martabak Manis', 'Rawon', 'Es Jeruk Peras'].map(cardByName);
    state.rivalIntent = state.rivalHand.slice(0, 3); state.rivalScore = 39;
    state.hand = ['Nasi Campur Bali', 'Es Campur', 'Ayam Betutu', 'Es Teh Manis', 'Sambal Bawang'].map(cardByName);
    state.selected = new Set([0, 1]); state.bonMode = true;
    state.message = '👑 PELANGGAN TERAKHIR vs Sultan Kuliner: combo Campur Juara + bon +50% menentukan juara malam ini!';
  } else if (name === 'win' || name === 'loss') {
    state.round = 8; state.cash = name === 'win' ? 214 : 96; state.rivalCash = name === 'win' ? 131 : 178;
    state.reputation = name === 'win' ? 8 : 2;
    state.stats = { won: name === 'win' ? 6 : 3, lost: name === 'win' ? 2 : 5, combos: 3,
      bonPaid: 2, bonFailed: 1, drafted: ['Rendang Sapi', 'Martabak Manis', 'Sop Buntut'], eventsSeen: [] };
    state.screen = name;
  }
}
if (params.get('shot')) preset(params.get('shot'));
paint();
window.__warung = { get state() { return state; }, serve: doServe, toggle };
