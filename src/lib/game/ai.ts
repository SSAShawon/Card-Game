import { createDeck, shuffle, SUITS } from "./cards";
import { applyActionMut, getActor, getView, partnerOf, teamOf, trickWinner } from "./engine";
import type { Action, Card, Difficulty, GameState, PlayerView, Seat, Suit, TrickPlay } from "./types";

/* ------------------------------------------------------------------ helpers */

function gauss(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function bySuit(cards: Card[]): Record<Suit, Card[]> {
  const r: Record<Suit, Card[]> = { S: [], H: [], D: [], C: [] };
  for (const c of cards) r[c.suit].push(c);
  for (const s of SUITS) r[s].sort((a, b) => b.rank - a.rank);
  return r;
}

/** Rough trick-taking estimate for a (partial) hand. */
export function handStrength(cards: Card[]): { tricks: number; bestSuit: Suit } {
  const g = bySuit(cards);
  let side = 0;
  let bestSuit: Suit = "S";
  let bestScore = -1;
  let bestBonus = 0;
  for (const s of SUITS) {
    const cs = g[s];
    const len = cs.length;
    let hcp = 0;
    for (const c of cs) {
      if (c.rank === 14) hcp += 1;
      else if (c.rank === 13) hcp += len >= 2 ? 0.8 : 0.35;
      else if (c.rank === 12) hcp += len >= 3 ? 0.5 : 0.15;
      else if (c.rank === 11) hcp += len >= 4 ? 0.25 : 0;
    }
    side += hcp;
    const trumpBonus = Math.max(0, len - 2) * 0.85 + (len >= 3 ? 0.2 : 0);
    const suitScore = len * 1.2 + hcp;
    if (suitScore > bestScore) {
      bestScore = suitScore;
      bestSuit = s;
      bestBonus = trumpBonus;
    }
  }
  return { tricks: side + bestBonus, bestSuit };
}

function own13(cards: Card[]): number {
  const n = Math.max(1, cards.length);
  return Math.min(13, handStrength(cards).tricks * (13 / n) * (n < 13 ? 0.82 : 1));
}

const NOISE: Record<Difficulty, number> = { easy: 1.8, medium: 0.9, hard: 0.4, expert: 0.15 };

/* ------------------------------------------------------------------ bidding */

function decideBid(v: PlayerView, d: Difficulty): Action {
  const opt = v.legal.bid!;
  const hand = v.hand;
  const me = v.seat;
  const partner = partnerOf(me);
  const b = v.bidding;
  const noise = gauss() * NOISE[d];

  if (opt.stage === 3) {
    if (!opt.canBid || d === "easy") return { type: "pass" };
    const est = own13(hand) + noise * 0.5;
    const margin = d === "medium" ? 1.2 : d === "hard" ? 0.6 : 0.3;
    return est >= opt.min + margin ? { type: "bid", value: opt.min } : { type: "pass" };
  }

  if (!opt.canBid) return { type: "pass" };
  if (!opt.canPass) return { type: "bid", value: opt.min };

  const partnerBid = b.history.some((e) => e.seat === partner && e.kind === "bid");
  const partnerSupport = 2.6 + (d === "hard" || d === "expert" ? (partnerBid ? 1.2 : 0) : 0);
  const est = own13(hand) + partnerSupport + noise;

  const holderIsPartner = b.holder !== null && b.holder === partner;
  if (holderIsPartner && d !== "easy") {
    // don't steal partner's call unless clearly stronger
    if (est < opt.min + 2) return { type: "pass" };
  }
  const margin = d === "easy" ? -0.3 : d === "medium" ? 0 : 0.25;
  if (est >= opt.min + margin) {
    const value = d === "easy" && Math.random() < 0.25 ? Math.min(opt.max, opt.min + 1) : opt.min;
    return { type: "bid", value };
  }
  return { type: "pass" };
}

function decideTrump(v: PlayerView, d: Difficulty): Action {
  const hand = v.hand;
  let suit: Suit;
  if (d === "easy") {
    const g = bySuit(hand);
    const maxLen = Math.max(...SUITS.map((s) => g[s].length));
    const opts = SUITS.filter((s) => g[s].length === maxLen);
    suit = opts[Math.floor(Math.random() * opts.length)];
  } else {
    suit = handStrength(hand).bestSuit;
  }
  const cs = hand.filter((c) => c.suit === suit).sort((a, b) => a.rank - b.rank);
  const pick = cs[0] ?? hand[0];
  return { type: "selectTrump", cardId: pick.id };
}

/* ------------------------------------------------------------------ play */

interface Ctx {
  v: PlayerView;
  d: Difficulty;
  me: Seat;
  partner: Seat;
  trumpKnown: Suit | null; // suit known to me (revealed or I'm the holder)
  trumpActive: Suit | null; // revealed trump
  seen: Set<string>; // remembered played cards
  voids: Set<Suit>[];
}

function buildCtx(v: PlayerView, d: Difficulty): Ctx {
  const seen = new Set<string>();
  const voids: Set<Suit>[] = [new Set(), new Set(), new Set(), new Set()];
  const remember = d === "hard" || d === "expert";
  const tricks = remember ? v.completedTricks : [];
  for (const t of tricks) {
    for (const p of t.plays) seen.add(p.card.id);
    const lead = t.plays[0].card.suit;
    for (const p of t.plays) if (p.card.suit !== lead) voids[p.seat].add(lead);
  }
  for (const p of v.trick.plays) seen.add(p.card.id);
  if (v.trick.plays.length) {
    const lead = v.trick.plays[0].card.suit;
    for (const p of v.trick.plays) if (p.card.suit !== lead) voids[p.seat].add(lead);
  }
  return {
    v,
    d,
    me: v.seat,
    partner: partnerOf(v.seat),
    trumpKnown: v.trump?.card?.suit ?? null,
    trumpActive: v.trump?.revealed && v.trump.card ? v.trump.card.suit : null,
    seen,
    voids,
  };
}

function isBoss(ctx: Ctx, card: Card, hand: Card[]): boolean {
  for (let r = card.rank + 1; r <= 14; r++) {
    const known = ctx.seen.has(cardKey(card.suit, r)) || hand.some((c) => c.suit === card.suit && c.rank === r);
    if (!known) return false;
  }
  return true;
}

function cardKey(s: Suit, r: number) {
  const label = r <= 10 ? String(r) : ({ 11: "J", 12: "Q", 13: "K", 14: "A" } as Record<number, string>)[r];
  return `${label}${s}`;
}

function wouldWin(ctx: Ctx, plays: TrickPlay[], card: Card): boolean {
  const trumpPower = !!ctx.trumpActive && card.suit === ctx.trumpActive;
  const sim = [...plays, { seat: ctx.me, card, trumpPower }];
  return trickWinner(sim) === ctx.me;
}

function cheapness(ctx: Ctx, c: Card): number {
  return (ctx.trumpKnown && c.suit === ctx.trumpKnown ? 100 : 0) + c.rank;
}

function lowest(ctx: Ctx, cards: Card[], hand: Card[]): Card {
  const g = bySuit(hand);
  return cards
    .slice()
    .sort((a, b) => {
      const d = cheapness(ctx, a) - cheapness(ctx, b);
      if (d !== 0) return d;
      // hard+: shed from shorter suits first to create voids
      return ctx.d === "hard" || ctx.d === "expert" ? g[a.suit].length - g[b.suit].length : 0;
    })[0];
}

function chooseLead(ctx: Ctx, cards: Card[], hand: Card[]): Card {
  const { d } = ctx;
  if (d === "easy") return cards[Math.floor(Math.random() * cards.length)];
  const g = bySuit(cards);
  const nonTrump = cards.filter((c) => c.suit !== ctx.trumpKnown);
  const pool = nonTrump.length ? nonTrump : cards;

  if (d === "medium") {
    const ace = pool.find((c) => c.rank === 14);
    if (ace) return ace;
  } else {
    // draw trumps when we are strong in them and trump is open
    if (ctx.trumpActive) {
      const myTrumps = g[ctx.trumpActive];
      if (myTrumps.length >= 3 && isBoss(ctx, myTrumps[0], hand)) return myTrumps[0];
    }
    const bosses = pool.filter((c) => isBoss(ctx, c, hand));
    // avoid leading into an opponent's known void when trump is active
    const safe = bosses.filter(
      (c) =>
        !ctx.trumpActive ||
        ![1, 3].some((o) => ctx.voids[(ctx.me + o) % 4].has(c.suit)),
    );
    if (safe.length) return safe.sort((a, b) => g[b.suit].length - g[a.suit].length)[0];
  }
  // lowest card from longest suit
  const longest = SUITS.filter((s) => s !== ctx.trumpKnown || !nonTrump.length)
    .filter((s) => g[s].length)
    .sort((a, b) => g[b].length - g[a].length)[0];
  const suitCards = g[longest] ?? pool;
  return suitCards[suitCards.length - 1] ?? pool[0];
}

function chooseFollow(ctx: Ctx, cards: Card[], hand: Card[]): Card {
  const { d, v } = ctx;
  if (d === "easy" && Math.random() < 0.55) return cards[Math.floor(Math.random() * cards.length)];
  const plays = v.trick.plays;
  const curWinner = trickWinner(plays);
  const curWinPlay = plays.find((p) => p.seat === curWinner)!;
  const isLast = plays.length === 3;
  const partnerWinning = curWinner === ctx.partner;

  if (partnerWinning) {
    const safe =
      isLast ||
      d === "medium" ||
      d === "easy" ||
      curWinPlay.trumpPower ||
      isBoss(ctx, curWinPlay.card, hand);
    if (safe) return lowest(ctx, cards, hand);
  }
  const winners = cards.filter((c) => wouldWin(ctx, plays, c)).sort((a, b) => cheapness(ctx, a) - cheapness(ctx, b));
  if (winners.length) {
    if (isLast) return winners[0];
    if (d === "medium") return winners[winners.length - 1].suit === winners[0].suit ? winners[winners.length - 1] : winners[0];
    const boss = winners.find((c) => isBoss(ctx, c, hand));
    if (boss) return boss;
    const ledSuit = plays[0].card.suit;
    const sameSuit = winners.filter((c) => c.suit === ledSuit);
    // ruff cheaply; otherwise contest with the strongest card of the led suit
    if (!sameSuit.length) return winners[0];
    return sameSuit[sameSuit.length - 1];
  }
  return lowest(ctx, cards, hand);
}

function decideReveal(ctx: Ctx): boolean {
  const { d, v } = ctx;
  if (d === "easy") return Math.random() < 0.5;
  const plays = v.trick.plays;
  const w = trickWinner(plays);
  const wPlay = plays.find((p) => p.seat === w)!;
  if (w === ctx.partner) {
    if (d === "medium") return false;
    if (plays.length === 3 || isBoss(ctx, wPlay.card, v.hand)) return false;
  }
  return true;
}

function heuristicPlay(v: PlayerView, d: Difficulty): Action {
  const opt = v.legal.play!;
  const ctx = buildCtx(v, d);
  if (opt.canReveal && decideReveal(ctx)) return { type: "reveal" };
  const all = [...v.hand];
  if (v.trump && v.trump.card && v.trump.holder === v.seat && !v.trump.returned && !v.trump.played) all.push(v.trump.card);
  const cards = all.filter((c) => opt.cards.includes(c.id));
  if (cards.length === 1) return { type: "play", cardId: cards[0].id };
  const card = v.trick.plays.length === 0 ? chooseLead(ctx, cards, all) : chooseFollow(ctx, cards, all);
  return { type: "play", cardId: card.id };
}

/* ------------------------------------------------------------------ expert: determinized Monte Carlo */

function sampleWorld(v: PlayerView): GameState | null {
  const me = v.seat;
  const known = new Set<string>(v.hand.map((c) => c.id));
  for (const t of v.completedTricks) for (const p of t.plays) known.add(p.card.id);
  for (const p of v.trick.plays) known.add(p.card.id);
  const t = v.trump;
  const reserveHidden = t && !t.returned && !t.played; // indicator sits in the area
  if (t?.card && reserveHidden) known.add(t.card.id);
  // revealed & returned: card is in holder's hand
  const pinned: Card[][] = [[], [], [], []];
  if (t?.card && t.returned && t.holder !== me) {
    const inHolder = !v.completedTricks.some((tr) => tr.plays.some((p) => p.card.id === t.card!.id)) &&
      !v.trick.plays.some((p) => p.card.id === t.card!.id);
    if (inHolder) {
      pinned[t.holder].push(t.card);
      known.add(t.card.id);
    }
  }
  const unknown = createDeck().filter((c) => !known.has(c.id));
  const ctx = buildCtx(v, "expert");
  const need = v.handCounts.map((n, s) => (s === me ? 0 : n - pinned[s].length));
  const needIndicator = !!(t && reserveHidden && !t.card); // hidden indicator owned by someone else

  for (let attempt = 0; attempt < 12; attempt++) {
    const pool = shuffle(unknown);
    let indicator: Card | null = null;
    if (needIndicator) indicator = pool.pop() ?? null;
    const hands: Card[][] = [[], [], [], []];
    let ok = true;
    for (const c of pool) {
      const cands = ([0, 1, 2, 3] as Seat[]).filter(
        (s) => s !== me && hands[s].length < need[s] && (attempt > 8 || !ctx.voids[s].has(c.suit)),
      );
      if (!cands.length) {
        ok = false;
        break;
      }
      // prefer the seat with most remaining need
      cands.sort((a, b) => need[b] - hands[b].length - (need[a] - hands[a].length));
      hands[cands[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * cands.length)]].push(c);
    }
    if (!ok) continue;
    hands[me] = v.hand.slice();
    for (const s of [0, 1, 2, 3]) hands[s].push(...pinned[s]);
    const trump =
      t && (t.card || indicator)
        ? {
            holder: t.holder,
            card: (t.card ?? indicator) as Card,
            revealed: t.revealed,
            revealedBy: t.revealedBy,
            returned: t.returned,
            played: t.played,
          }
        : null;
    const st: GameState = {
      config: v.config,
      names: v.names,
      phase: v.phase,
      round: v.round,
      dealer: v.dealer,
      deck: [],
      hands,
      bidding: v.bidding,
      contract: v.contract,
      trump,
      trumpSelector: null,
      trumpStage: null,
      turn: v.turn,
      trick: { ...v.trick, plays: v.trick.plays.slice() },
      completedTricks: v.completedTricks.slice(),
      tricksWon: v.tricksWon.slice(),
      scores: [v.scores[0], v.scores[1]],
      history: [],
      lastResult: null,
      winner: null,
      log: [],
      logSeq: 0,
      seq: 0,
      lastActionAt: 0,
    };
    return st;
  }
  return null;
}

function rollout(st: GameState, me: Seat): number {
  let guard = 0;
  while (st.phase === "play" && guard++ < 200) {
    if (st.trick.winner !== null) {
      applyActionMut(st, null, { type: "collect" });
      continue;
    }
    const actor = getActor(st);
    if (actor === null) break;
    const a = heuristicPlay(getView(st, actor), "hard");
    applyActionMut(st, actor, a);
  }
  const c = st.contract;
  if (c?.singleHand && c.bidder === me) return st.tricksWon[me];
  const t = teamOf(me);
  return st.tricksWon[t] + st.tricksWon[t + 2];
}

function expertPlay(v: PlayerView): Action {
  const opt = v.legal.play!;
  const all = [...v.hand];
  if (v.trump?.card && v.trump.holder === v.seat && !v.trump.returned && !v.trump.played) all.push(v.trump.card);
  const cards = all.filter((c) => opt.cards.includes(c.id));
  const candidates: Action[] = cards.map((c) => ({ type: "play", cardId: c.id }));
  if (opt.canReveal) candidates.push({ type: "reveal" });
  if (candidates.length === 1) return candidates[0];
  const samples = candidates.length > 8 ? 14 : 22;
  const totals = new Array(candidates.length).fill(0);
  let used = 0;
  for (let i = 0; i < samples; i++) {
    const world = sampleWorld(v);
    if (!world) continue;
    used++;
    candidates.forEach((cand, idx) => {
      const st = structuredClone(world);
      try {
        applyActionMut(st, v.seat, cand);
        if (cand.type === "reveal") {
          const a = heuristicPlay(getView(st, v.seat), "hard");
          applyActionMut(st, v.seat, a);
        }
        totals[idx] += rollout(st, v.seat);
      } catch {
        totals[idx] -= 100;
      }
    });
  }
  if (!used) return heuristicPlay(v, "hard");
  let best = 0;
  for (let i = 1; i < candidates.length; i++) if (totals[i] > totals[best]) best = i;
  return candidates[best];
}

/* ------------------------------------------------------------------ entry */

/** Decide an action for the seat in `v`. Uses only information visible to that seat. */
export function aiDecide(v: PlayerView, d: Difficulty): Action | null {
  if (v.phase === "roundEnd" || v.phase === "gameOver") return null;
  if (v.legal.bid) return decideBid(v, d);
  if (v.legal.selectTrump) return decideTrump(v, d);
  if (v.legal.play) {
    if (d === "expert") return expertPlay(v);
    return heuristicPlay(v, d);
  }
  return null;
}

export const DIFFICULTY_INFO: Record<Difficulty, { label: string; blurb: string }> = {
  easy: { label: "Easy", blurb: "Relaxed opponents. Loose calls, frequent random plays, no card memory." },
  medium: { label: "Medium", blurb: "Solid fundamentals: follows partner, wins cheaply, sensible calls." },
  hard: { label: "Hard", blurb: "Remembers every card, tracks voids, plays boss cards and draws trump." },
  expert: { label: "Expert", blurb: "Simulates possible hidden hands (Monte-Carlo) to find the best play." },
};
