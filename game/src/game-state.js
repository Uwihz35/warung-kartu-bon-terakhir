// Warung Kartu rules engine: seeded deck, rival AI intent, combo scoring,
// the "bon dulu" (pay-later) gamble, draft picks and the final verdict.
import { CARDS, CUSTOMERS, COMBOS, START_DECK, DRAFT_POOL, NIGHT_EVENTS, rivalTierForRound, cardByName } from './cards-catalogue.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const shuffle = (rng, arr) => { const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a; };

export const ROUNDS = 8;
export function newGame(seed = 20261218) {
  const rng = mulberry32(seed);
  const state = {
    rng, seed, screen: 'title', round: 1, modal: 6, selected: new Set(), bonMode: false,
    deck: shuffle(rng, START_DECK.map(cardByName)), hand: [], discard: [],
    customers: shuffle(rng, CUSTOMERS).slice(0, ROUNDS), customer: null,
    events: shuffle(rng, NIGHT_EVENTS), event: null, rivalTier: rivalTierForRound(1),
    rivalHand: [], rivalIntent: [], rivalScore: 0,
    cash: 20, rivalCash: 20, reputation: 3, piutang: [], log: [],
    stats: { won: 0, lost: 0, combos: 0, bonPaid: 0, bonFailed: 0, drafted: [], eventsSeen: [] },
    draftChoices: [], lastResult: null, message: '',
  };
  return state;
}
function draw(state, n) {
  for (let i = 0; i < n; i++) {
    if (!state.deck.length) { state.deck = shuffle(state.rng, state.discard); state.discard = []; }
    if (state.deck.length) state.hand.push(state.deck.pop());
  }
}
// The rival warung across the street cooks in the open: 3 intent cards face up,
// so the player can read exactly what must be beaten and counter it.
function rivalCooks(state) {
  const pool = shuffle(state.rng, CARDS);
  state.rivalHand = pool.slice(0, 5);
  const wants = state.customer.wants;
  const scored = state.rivalHand.map(c => ({ c, s: c.rasa + c.tags.filter(t => wants.includes(t)).length * 5 - c.cost }))
    .sort((a, b) => b.s - a.s);
  state.rivalIntent = scored.slice(0, state.rivalTier.intentCards).map(x => x.c);
  // Tier sets how close to face value the rival plates: sloppy stall early,
  // near-perfect sultan late, plus tonight's event swing.
  state.rivalScore = Math.max(8, Math.round(scoreServe(state.rivalIntent, state.customer).rasa * state.rivalTier.scoreFactor) - 1 + (state.event ? state.event.rival : 0));
}
export const effectiveBudget = state => Math.max(8, state.customer.budget + (state.event ? state.event.budget : 0));
export const effectiveBonRisk = state => Math.min(80, Math.max(1, state.customer.bonRisk + (state.event ? state.event.bonRisk : 0)));
export function startRound(state) {
  state.customer = state.customers[state.round - 1];
  state.event = state.events[(state.round - 1) % state.events.length];
  if (!state.stats.eventsSeen.includes(state.event.name)) state.stats.eventsSeen.push(state.event.name);
  state.rivalTier = rivalTierForRound(state.round);
  state.modal = Math.max(4, 6 + state.event.modal); state.selected.clear(); state.bonMode = false; state.lastResult = null;
  while (state.hand.length < 5) draw(state, 1);
  rivalCooks(state);
  resolveBon(state);
  state.screen = 'play';
  state.message = `${state.customer.name} datang. Rival mengincar rasa ${state.rivalScore} — kalahkan, atau tawarkan bon!`;
}
export function scoreServe(cards, customer) {
  let rasa = cards.reduce((s, c) => s + c.rasa, 0);
  let price = cards.reduce((s, c) => s + c.price, 0);
  const tags = cards.flatMap(c => c.tags);
  let matched = 0;
  for (const want of customer.wants) {
    const i = tags.indexOf(want);
    if (i >= 0) { matched++; tags.splice(i, 1); rasa += 7; }
  }
  const combo = COMBOS.find(k => k.needs.every(n => cards.some(c => c.name === n))) || null;
  if (combo) { rasa += combo.bonusRasa; price += combo.bonusPrice; }
  return { rasa, price, matched, combo, cost: cards.reduce((s, c) => s + c.cost, 0) };
}
export function preview(state) {
  const cards = [...state.selected].map(i => state.hand[i]).filter(Boolean);
  const s = scoreServe(cards, state.customer);
  return { cards, ...s, beats: s.rasa > state.rivalScore, overBudget: s.price > effectiveBudget(state) };
}
function resolveBon(state) {
  for (const bon of state.piutang.filter(b => !b.resolved && b.dueRound <= state.round)) {
    bon.resolved = true;
    if (state.rng() * 100 >= bon.risk) {
      state.cash += bon.amount; state.stats.bonPaid++;
      state.log.unshift(`💸 Bon ${bon.who} LUNAS +Rp${bon.amount}rb`);
    } else {
      state.stats.bonFailed++; state.reputation = Math.max(0, state.reputation - 1);
      state.log.unshift(`🧾 Bon ${bon.who} GAGAL bayar — piutang hangus`);
    }
  }
}
export function serve(state) {
  const p = preview(state);
  if (!p.cards.length || p.cost > state.modal) return null;
  state.modal -= p.cost;
  let result;
  if (p.beats) {
    state.stats.won++; if (p.combo) state.stats.combos++;
    if (state.bonMode) {
      const amount = Math.round(p.price * 1.5);
      state.piutang.push({ who: state.customer.name, amount, risk: effectiveBonRisk(state),
        dueRound: state.round + 1, resolved: false });
      state.reputation = Math.min(10, state.reputation + 1);
      result = { win: true, title: 'BON DITERIMA!', detail: `${state.customer.name} makan dulu, bayar Rp${amount}rb besok (risiko gagal ${effectiveBonRisk(state)}%). Reputasi +1.` };
      state.log.unshift(`🧾 Bon baru: ${state.customer.name} Rp${amount}rb`);
    } else {
      const paid = Math.min(p.price, effectiveBudget(state));
      const tip = p.matched === state.customer.wants.length && !p.overBudget ? 5 : 0;
      state.cash += paid + tip;
      if (p.overBudget) state.reputation = Math.max(0, state.reputation - 1);
      else if (tip) state.reputation = Math.min(10, state.reputation + 1);
      result = { win: true, title: p.combo ? `COMBO: ${p.combo.name}!` : 'PELANGGAN PUAS!',
        detail: `Rasa ${p.rasa} vs rival ${state.rivalScore}. Bayar Rp${paid}rb${tip ? ' + tip Rp5rb' : ''}${p.overBudget ? ' (di atas budget, reputasi -1)' : ''}.` };
      state.log.unshift(`✅ ${state.customer.name} bayar Rp${paid + tip}rb`);
    }
  } else {
    state.stats.lost++;
    const rivalPaid = Math.min(scoreServe(state.rivalIntent, state.customer).price, effectiveBudget(state));
    state.rivalCash += rivalPaid;
    result = { win: false, title: 'DIREBUT RIVAL!',
      detail: `Rasa ${p.rasa} kalah dari rival ${state.rivalScore}. ${state.customer.name} menyeberang, rival dapat Rp${rivalPaid}rb.` };
    state.log.unshift(`❌ Rival merebut ${state.customer.name} (+Rp${rivalPaid}rb)`);
  }
  state.discard.push(...p.cards);
  state.hand = state.hand.filter((_, i) => !state.selected.has(i));
  state.selected.clear(); state.lastResult = result; state.screen = 'result';
  return result;
}
export function skipCustomer(state) {
  state.stats.lost++; state.reputation = Math.max(0, state.reputation - 1);
  state.rivalCash += 8;
  state.lastResult = { win: false, title: 'PELANGGAN PERGI',
    detail: `${state.customer.name} tidak dilayani dan menyeberang ke rival (+Rp8rb). Reputasi -1. Tanganmu diganti baru.` };
  state.discard.push(...state.hand); state.hand = []; state.selected.clear();
  state.screen = 'result';
}
export function nextAfterResult(state) {
  if (state.round >= ROUNDS) return finish(state);
  if ([2, 4, 6].includes(state.round)) {
    state.draftChoices = shuffle(state.rng, DRAFT_POOL).slice(0, 3).map(cardByName);
    state.screen = 'draft';
  } else { state.round++; startRound(state); }
}
export function pickDraft(state, card) {
  state.deck.push(card); state.stats.drafted.push(card.name);
  state.log.unshift(`🃏 Draft: ${card.name} masuk dek`);
  state.round++; startRound(state);
}
export function finish(state) {
  state.round = ROUNDS + 1; resolveBon(state);
  const open = state.piutang.filter(b => !b.resolved);
  for (const bon of open) { bon.resolved = true;
    if (state.rng() * 100 >= bon.risk) { state.cash += bon.amount; state.stats.bonPaid++; }
    else state.stats.bonFailed++; }
  state.screen = state.cash > state.rivalCash ? 'win' : 'loss';
}
export const rp = n => `Rp${n}rb`;
