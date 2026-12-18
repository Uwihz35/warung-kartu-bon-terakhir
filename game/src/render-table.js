// Rendering the living warung board: rival hand, customer order, player hand,
// bon book, combo recipes and every overlay (title / draft / result / win / loss).
import { TAGS, COMBOS, CONTENT_COUNTS } from './cards-catalogue.js';
import { ROUNDS, preview, rp, effectiveBudget, effectiveBonRisk } from './game-state.js';

const tagChip = t => `<span class="tag" style="--c:${TAGS[t].color}">${TAGS[t].shape} ${TAGS[t].label}</span>`;
export function cardHtml(card, opts = {}) {
  if (opts.back) return `<div class="card back ${opts.small ? 'small' : ''}"><div class="back-art">🍜</div><div>WARUNG<br>RIVAL</div></div>`;
  return `<button class="card rarity-${card.rarity} ${opts.small ? 'small' : ''} ${opts.selected ? 'selected' : ''} ${opts.intent ? 'intent' : ''}"
    ${opts.index !== undefined ? `data-card="${opts.index}"` : ''} ${opts.draft !== undefined ? `data-draft="${opts.draft}"` : ''}
    aria-label="${card.name}">
    <span class="cost" title="Modal">${card.cost}</span>
    <span class="rasa" title="Rasa">♥${card.rasa}</span>
    <span class="art">${card.icon}</span>
    <span class="cname">${card.name}</span>
    <span class="tags">${card.tags.map(tagChip).join('')}</span>
    <span class="price">${rp(card.price)}</span>
    ${opts.key ? `<span class="key">${opts.key}</span>` : ''}
  </button>`;
}
function header(state) {
  const open = state.piutang.filter(b => !b.resolved).reduce((s, b) => s + b.amount, 0);
  return `<header>
    <div class="brand">🍜 WARUNG KARTU <span>Bon Terakhir v2</span><small class="depth-strip">48 kartu bahan · 16 pelanggan · 12 combo resep · 6 event malam · 3 tingkat rival · 8 pelanggan penentu</small></div>
    <div class="hud">
      <span class="pill gold">💰 Kamu ${rp(state.cash)}</span>
      <span class="pill red">🏪 Rival ${rp(state.rivalCash)}</span>
      <span class="pill">⭐ Reputasi ${state.reputation}</span>
      <span class="pill">🧾 Piutang ${rp(open)}</span>
      <span class="pill">📅 Pelanggan ${Math.min(state.round, ROUNDS)}/${ROUNDS}</span>
      <span class="pill">🂠 Dek ${state.deck.length}</span>
    </div></header>`;
}
function customerHtml(state) {
  const c = state.customer;
  return `<section class="customer">
    <div class="cust-icon">${c.icon}</div>
    <div><h2>${c.name}</h2><p>${c.trait}</p>
    <div class="wants">Mau: ${c.wants.map(tagChip).join(' ')}
      <span class="budget">Budget ${rp(effectiveBudget(state))}</span>
      <span class="bonrisk">Bon: +50% besok · risiko gagal ${effectiveBonRisk(state)}%</span></div></div>
    ${state.event ? `<div class="event-banner">${state.event.icon} <b>EVENT: ${state.event.name}</b><span>${state.event.text}</span></div>` : ''}
  </section>`;
}
function sidePanel(state) {
  const bons = state.piutang.slice(-4).reverse().map(b =>
    `<li class="${b.resolved ? 'done' : ''}">${b.resolved ? '✔' : '⏳'} ${b.who} — ${rp(b.amount)} (gagal ${b.risk}%)</li>`).join('')
    || '<li class="muted">Belum ada bon. Berani?</li>';
  const combos = COMBOS.map(k => `<li><b>${k.name}</b> <span>+${k.bonusRasa}♥ +${rp(k.bonusPrice)}</span><br><small>${k.needs.join(' + ')}</small></li>`).join('');
  const log = state.log.slice(0, 4).map(l => `<li>${l}</li>`).join('') || '<li class="muted">Warung baru buka.</li>';
  return `<aside>
    <div class="panel"><h3>🧾 Buku Bon</h3><ul>${bons}</ul></div>
    <div class="panel recipes"><h3>📖 12 Combo Resep</h3><ul>${combos}</ul></div>
    <div class="panel run-stats"><h3>📊 Statistik Malam Ini</h3><ul>
      <li>Pelanggan dimenangkan <b>${state.stats.won}/${ROUNDS}</b> · combo <b>${state.stats.combos}</b></li>
      <li>Bon lunas <b>${state.stats.bonPaid}</b> · bon gagal <b>${state.stats.bonFailed}</b></li>
      <li>Event terlewati: ${state.stats.eventsSeen.join(', ') || '—'}</li>
      <li>Draft masuk dek: ${state.stats.drafted.join(', ') || '—'}</li></ul></div>
    <div class="panel"><h3>📣 Kabar Warung</h3><ul>${log}</ul></div>
  </aside>`;
}
function board(state) {
  const p = state.screen === 'play' ? preview(state) : null;
  const rival = state.rivalHand.map(c =>
    state.rivalIntent.includes(c) ? cardHtml(c, { small: true, intent: true }) : cardHtml(c, { small: true, back: true })).join('');
  const hand = state.screen === 'draft'
    ? state.draftChoices.map((c, i) => cardHtml(c, { draft: i })).join('')
    : state.hand.map((c, i) => cardHtml(c, { index: i, key: i + 1, selected: state.selected.has(i) })).join('');
  const previewBar = p ? `<div class="preview ${p.cards.length ? (p.beats ? 'good' : 'bad') : ''}">
      ${p.cards.length
        ? `${p.combo ? `✨ COMBO <b>${p.combo.name}</b> · ` : ''}Rasa <b>${p.rasa}</b> vs rival <b>${state.rivalScore}</b> ·
           ${p.beats ? 'MENANG ✅' : 'KALAH ❌ tambah kartu!'} · Bayar <b>${rp(p.price)}</b>${p.overBudget && !state.bonMode ? ' ⚠ di atas budget' : ''}
           · Modal ${p.cost}/${state.modal}${state.bonMode ? ` · 🧾 BON: terima ${rp(Math.round(p.price * 1.5))} besok` : ''}`
        : `Pilih 1–3 kartu (klik / tombol 1–5). Kalahkan rasa rival <b>${state.rivalScore}</b>. Modalmu ${state.modal}.`}
    </div>` : '';
  return `${header(state)}<main>
    <div class="table">
      <div class="row-label">${state.rivalTier.icon} RIVAL TINGKAT ${state.round <= 3 ? 1 : state.round <= 6 ? 2 : 3}/3: ${state.rivalTier.name.toUpperCase()} (pelanggan ${state.rivalTier.rounds}) — 3 kartu niatnya terbuka, baca &amp; lawan!</div>
      <div class="hand rival-hand">${rival}<div class="rival-score">Rival<br><b>♥${state.rivalScore}</b></div></div>
      ${customerHtml(state)}
      <div class="message">${state.message}</div>
      <div class="row-label">${state.screen === 'draft'
        ? '🃏 DRAFT LANGKA — pilih 1 dari 3 kartu masuk dekmu (draft sesudah pelanggan 2 · 4 · 6)'
        : `🙋 TANGANMU — modal ${'🪙'.repeat(state.modal)}${'·'.repeat(Math.max(0, 6 - state.modal))}`}</div>
      <div class="hand player-hand">${hand}</div>
      ${state.screen === 'draft' ? '<div class="preview good">Dekmu sekarang ' + state.deck.length + ' kartu · kartu draft langka/sultan memperkuat combo 12 resep · klik 1 kartu untuk mengambilnya</div>' : previewBar}
      <div class="actions">
        <button id="serve" class="primary" ${!p || !p.cards.length || p.cost > state.modal ? 'disabled' : ''}>🍽️ SAJIKAN (Enter)</button>
        <button id="bon" class="${state.bonMode ? 'bon-on' : ''}">🧾 BON DULU +50% (B)</button>
        <button id="skip">🚶 Tolak Pelanggan (D)</button>
      </div>
    </div>${sidePanel(state)}</main>`;
}
function overlay(state) {
  if (state.screen === 'title') return `<div class="overlay"><div class="sheet title-sheet">
    <div class="title-art">🍜🃏🧾</div><h1>WARUNG KARTU</h1><h2>— Bon Terakhir —</h2>
    <p class="lede">Duel kartu 5 menit melawan warung rival di seberang jalan.
    <b>48 kartu bahan · 16 pelanggan · 12 combo resep · 6 event malam · 3 tingkat rival · 8 pelanggan penentu.</b></p>
    <div class="rules">
      <div>🃏<b>Susun 1–3 kartu</b><span>Modal 6 koin. Cocokkan selera pelanggan (+7♥ per selera) dan kejar combo.</span></div>
      <div>👀<b>Baca rival</b><span>3 kartu niat rival terbuka. Rasa sajianmu harus mengalahkan rasanya.</span></div>
      <div>🧾<b>Bon dulu?</b><span>Pelanggan makan sekarang, bayar +50% besok — kalau tidak gagal bayar. Risiko tertulis di tiap pelanggan.</span></div>
      <div>🏆<b>Menang / kalah</b><span>Kas terbanyak sesudah 8 pelanggan menang. Rival naik tingkat: Warung Sebelah → Juragan Franchise → Sultan Kuliner. Draft kartu langka tiap 2 pelanggan, 1 event malam tiap pelanggan.</span></div>
    </div>
    <button id="start" class="primary big">▶ BUKA WARUNG (Enter)</button>
    <p class="keys">Klik / 1–5 pilih kartu · Enter sajikan · B bon · D tolak · Suara &amp; animasi hidup · Offline penuh</p>
  </div></div>`;
  if (state.screen === 'result') { const r = state.lastResult; return `<div class="overlay dim"><div class="sheet result ${r.win ? 'win' : 'lose'}">
    <div class="title-art">${r.win ? '🎉🍽️💰' : '😱🏪💨'}</div><h1>${r.title}</h1><p class="lede">${r.detail}</p>
    <p class="score-line">💰 Kamu ${rp(state.cash)} · 🏪 Rival ${rp(state.rivalCash)} · ⭐ ${state.reputation}</p>
    <button id="next" class="primary big">${state.round >= ROUNDS ? '🏁 LIHAT HASIL AKHIR' : '▶ PELANGGAN BERIKUTNYA'} (Enter)</button>
  </div></div>`; }
  if (state.screen === 'win' || state.screen === 'loss') { const win = state.screen === 'win';
    return `<div class="overlay"><div class="sheet result ${win ? 'win' : 'lose'}">
    <div class="title-art">${win ? '🏆🍜👑' : '🌧️🏪🧾'}</div>
    <h1>${win ? 'WARUNGMU MENANG!' : 'RIVAL MENANG…'}</h1>
    <p class="lede">${win ? 'Antrean pindah ke warungmu. Buku bon lunas, reputasi naik, rival tutup lebih awal.'
      : 'Rival lebih kaya malam ini. Buku bon dan combo yang meleset jadi pelajaran — besok balas dendam.'}</p>
    <div class="final-score"><span>💰 Kamu<b>${rp(state.cash)}</b></span><span>🏪 Rival<b>${rp(state.rivalCash)}</b></span><span>⭐ Reputasi<b>${state.reputation}</b></span></div>
    <p class="stats">Pelanggan dimenangkan ${state.stats.won}/${ROUNDS} · Combo ${state.stats.combos} ·
      Bon lunas ${state.stats.bonPaid} · Bon gagal ${state.stats.bonFailed} ·
      Draft: ${state.stats.drafted.join(', ') || '—'}</p>
    <button id="again" class="primary big">↻ MAIN LAGI (Enter)</button>
  </div></div>`; }
  return '';
}
export function render(state, root) {
  root.innerHTML = (state.screen === 'title' ? boardPreview(state) : board(state)) + overlay(state);
}
function boardPreview(state) {
  // Title sits over a live, dealt table so the first screenshot shows the game itself.
  return board({ ...state, screen: 'play' });
}
