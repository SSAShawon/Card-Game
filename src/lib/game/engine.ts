import { createDeck, shuffle, sortHand, SUIT_NAME, cardLongName } from "./cards";
import { DEFAULT_RULES, TOTAL_TRICKS } from "./rules";
import { matchWinner, scoreRound, teamOf } from "./scoring";
import type {
  Action,
  BidOptions,
  Card,
  GameState,
  LogKind,
  PlayOptions,
  PlayerView,
  RulesConfig,
  Seat,
  Suit,
  TrickPlay,
} from "./types";

export { teamOf };

export class GameError extends Error {}

export const nextSeat = (s: Seat, n = 1): Seat => (((s + n) % 4) + 4) % 4 as Seat;
export const partnerOf = (s: Seat): Seat => nextSeat(s, 2);
export const SEATS: Seat[] = [0, 1, 2, 3];

function emptyBidding(stage: 1 | 2 | 3): GameState["bidding"] {
  return {
    stage,
    highest: null,
    holder: null,
    passed: [false, false, false, false],
    acted: [false, false, false, false],
    single: null,
    history: [],
  };
}

function addLog(st: GameState, text: string, kind: LogKind, seat?: Seat) {
  st.logSeq += 1;
  st.log.push({ id: st.logSeq, text, kind, seat });
  if (st.log.length > 80) st.log.splice(0, st.log.length - 80);
}

export function createGame(
  names: string[],
  config: RulesConfig = DEFAULT_RULES,
  dealer: Seat = Math.floor(Math.random() * 4) as Seat,
  rng: () => number = Math.random,
): GameState {
  const st: GameState = {
    config,
    names: names.slice(0, 4),
    phase: "bid1",
    round: 0,
    dealer,
    deck: [],
    hands: [[], [], [], []],
    bidding: emptyBidding(1),
    contract: null,
    trump: null,
    trumpSelector: null,
    trumpStage: null,
    turn: null,
    trick: { leader: nextSeat(dealer), plays: [], winner: null, completedAt: null },
    completedTricks: [],
    tricksWon: [0, 0, 0, 0],
    scores: [0, 0],
    history: [],
    lastResult: null,
    winner: null,
    log: [],
    logSeq: 0,
    seq: 0,
    lastActionAt: Date.now(),
  };
  startRound(st, rng);
  return st;
}

function startRound(st: GameState, rng: () => number = Math.random) {
  st.round += 1;
  st.deck = shuffle(createDeck(), rng);
  st.hands = [[], [], [], []];
  st.bidding = emptyBidding(1);
  st.contract = null;
  st.trump = null;
  st.trumpSelector = null;
  st.trumpStage = null;
  st.trick = { leader: nextSeat(st.dealer), plays: [], winner: null, completedAt: null };
  st.completedTricks = [];
  st.tricksWon = [0, 0, 0, 0];
  st.lastResult = null;
  st.phase = "bid1";
  addLog(st, `Round ${st.round} — ${st.names[st.dealer]} deals 5 cards each.`, "deal");
  deal(st, 5);
  st.turn = nextSeat(st.dealer);
}

function deal(st: GameState, n: number) {
  for (let i = 1; i <= 4; i++) {
    const seat = nextSeat(st.dealer, i);
    const cards = st.deck.splice(0, n);
    if (cards.length !== n) throw new GameError("Deck exhausted");
    st.hands[seat] = sortHand([...st.hands[seat], ...cards]);
  }
}

/** Seat that must act now, or null (e.g. trick being collected, round over). */
export function getActor(st: GameState): Seat | null {
  switch (st.phase) {
    case "bid1":
    case "bid2":
    case "bid3":
      return st.turn;
    case "trump":
      return st.trumpSelector;
    case "play":
      return st.trick.winner === null ? st.turn : null;
    default:
      return null;
  }
}

export function bidOptions(st: GameState, seat: Seat): BidOptions | null {
  if (!(st.phase === "bid1" || st.phase === "bid2" || st.phase === "bid3")) return null;
  if (st.turn !== seat) return null;
  const b = st.bidding;
  const cfg = st.config;
  let min: number;
  let canPass = true;
  let forcedReason: string | null = null;
  if (st.phase === "bid1") {
    min = Math.max(cfg.minBidStage1, (b.highest ?? 0) + 1);
    const passes = b.passed.filter(Boolean).length;
    if (b.highest === null && passes === 3) {
      canPass = false;
      forcedReason = "The first three players passed — you must make a call.";
    }
  } else if (st.phase === "bid2") {
    min = Math.max(cfg.minBidStage2, (b.highest ?? 0) + 1);
  } else {
    min = Math.max(cfg.minSingleHand, st.contract?.value ?? 0, (b.single?.value ?? 0) + 1);
  }
  const max = TOTAL_TRICKS;
  return { stage: b.stage, min, max, canBid: min <= max, canPass, forcedReason };
}

/** Cards a seat may physically play (hand + indicator in playable-indicator mode). */
export function playableCards(st: GameState, seat: Seat): Card[] {
  const hand = st.hands[seat];
  const t = st.trump;
  if (st.config.trumpCardMode === "playable-indicator" && t && t.holder === seat && !t.played && !t.returned) {
    return [...hand, t.card];
  }
  return hand;
}

export function playOptions(st: GameState, seat: Seat): PlayOptions | null {
  if (st.phase !== "play" || st.turn !== seat || st.trick.winner !== null) return null;
  const cards = playableCards(st, seat);
  const lead = st.trick.plays[0]?.card.suit;
  let legal = cards;
  let mustFollow = false;
  if (lead) {
    const follow = cards.filter((c) => c.suit === lead);
    if (follow.length) {
      legal = follow;
      mustFollow = true;
    }
  }
  const canReveal = !!(st.trump && !st.trump.revealed && lead && !mustFollow);
  return { cards: legal.map((c) => c.id), canReveal, mustFollow };
}

export function trumpSuitIfRevealed(st: { trump: { revealed: boolean; card: Card | null } | null }): Suit | null {
  return st.trump && st.trump.revealed && st.trump.card ? st.trump.card.suit : null;
}

export function trickWinner(plays: TrickPlay[]): Seat {
  const lead = plays[0].card.suit;
  const trumps = plays.filter((p) => p.trumpPower);
  const pool = trumps.length ? trumps : plays.filter((p) => p.card.suit === lead);
  let best = pool[0];
  for (const p of pool) if (p.card.rank > best.card.rank) best = p;
  return best.seat;
}

function revealTrump(st: GameState, by: Seat, auto = false) {
  const t = st.trump;
  if (!t || t.revealed) return;
  t.revealed = true;
  t.revealedBy = by;
  if (st.config.trumpCardMode === "reserve-return") {
    t.returned = true;
    st.hands[t.holder] = sortHand([...st.hands[t.holder], t.card]);
  }
  addLog(
    st,
    auto
      ? `Trump revealed automatically: ${SUIT_NAME[t.card.suit]} (${cardLongName(t.card)}).`
      : `${st.names[by]} called for Trump — ${SUIT_NAME[t.card.suit]} is Trump! (${cardLongName(t.card)})`,
    "reveal",
    by,
  );
}

/** reserve-return safety net: holder with an empty hand must get the indicator back. */
function ensurePlayable(st: GameState) {
  if (st.phase !== "play" || st.turn === null) return;
  const t = st.trump;
  if (t && !t.revealed && t.holder === st.turn && playableCards(st, st.turn).length === 0) {
    revealTrump(st, st.turn, true);
  }
}

function startStage2(st: GameState) {
  deal(st, 4);
  addLog(st, "Second deal — 4 more cards each. Team calling begins (minimum 10).", "deal");
  const c = st.contract!;
  st.bidding = { ...emptyBidding(2), highest: c.value, holder: c.bidder, history: st.bidding.history };
  if (c.value >= TOTAL_TRICKS) {
    startStage3(st);
    return;
  }
  st.phase = "bid2";
  st.turn = nextEligible2(st, c.bidder);
  if (st.turn === null) startStage3(st);
}

function nextEligible2(st: GameState, from: Seat): Seat | null {
  for (let i = 1; i <= 4; i++) {
    const s = nextSeat(from, i);
    if (!st.bidding.passed[s] && s !== st.bidding.holder) return s;
  }
  return null;
}

function startStage3(st: GameState) {
  deal(st, 4);
  addLog(st, "Final deal — everyone holds 13 cards. Single Hand opportunity (minimum 10).", "deal");
  st.bidding = { ...emptyBidding(3), highest: st.contract!.value, holder: st.contract!.bidder, history: st.bidding.history };
  st.phase = "bid3";
  st.turn = nextSeat(st.dealer);
}

function startPlay(st: GameState) {
  st.phase = "play";
  const leader = st.config.firstLead === "caller" ? st.contract!.bidder : nextSeat(st.dealer);
  st.trick = { leader, plays: [], winner: null, completedAt: null };
  st.turn = leader;
  const c = st.contract!;
  addLog(
    st,
    `${st.names[c.bidder]}${c.singleHand ? " plays a SINGLE HAND of" : "'s team must win"} ${c.value} tricks. ${st.names[leader]} leads.`,
    "info",
  );
  ensurePlayable(st);
}

function requireTrumpSelection(st: GameState, seat: Seat, stage: 1 | 2 | 3) {
  if (st.trump && st.trump.holder !== seat) {
    // previous indicator returns to its owner's hand
    const old = st.trump;
    st.hands[old.holder] = sortHand([...st.hands[old.holder], old.card]);
    addLog(st, `${st.names[old.holder]}'s hidden trump card returns to their hand.`, "trump", old.holder);
    st.trump = null;
  }
  if (st.trump && st.trump.holder === seat) return false;
  st.phase = "trump";
  st.trumpSelector = seat;
  st.trumpStage = stage;
  st.turn = seat;
  return true;
}

function afterTrumpSet(st: GameState) {
  const stage = st.trumpStage;
  st.trumpSelector = null;
  st.trumpStage = null;
  if (stage === 1) startStage2(st);
  else if (stage === 2) startStage3(st);
  else startPlay(st);
}

function endBid1(st: GameState) {
  const b = st.bidding;
  st.contract = { bidder: b.holder!, value: b.highest!, singleHand: false };
  addLog(st, `${st.names[b.holder!]} wins the first call with ${b.highest}. Choose a trump card.`, "bid", b.holder!);
  requireTrumpSelection(st, b.holder!, 1);
}

function endBid2(st: GameState) {
  const b = st.bidding;
  st.contract = { bidder: b.holder!, value: b.highest!, singleHand: false };
  addLog(st, `Team call final: ${st.names[b.holder!]}'s team at ${b.highest}.`, "bid", b.holder!);
  if (!requireTrumpSelection(st, b.holder!, 2)) startStage3(st);
}

function endBid3(st: GameState) {
  const s = st.bidding.single;
  if (s) {
    st.contract = { bidder: s.seat, value: s.value, singleHand: true };
    addLog(st, `${st.names[s.seat]} plays a SINGLE HAND of ${s.value}!`, "bid", s.seat);
    if (requireTrumpSelection(st, s.seat, 3)) return;
  }
  startPlay(st);
}

function applyBid(st: GameState, seat: Seat, action: { type: "bid"; value: number } | { type: "pass" }) {
  const opts = bidOptions(st, seat);
  if (!opts) throw new GameError("It is not your turn to call.");
  const b = st.bidding;
  if (action.type === "pass") {
    if (!opts.canPass) throw new GameError(opts.forcedReason ?? "You cannot pass now.");
    b.passed[seat] = true;
    b.acted[seat] = true;
    b.history.push({ seat, stage: b.stage, kind: "pass" });
    addLog(st, `${st.names[seat]} passes.`, "pass", seat);
  } else {
    const v = Math.floor(action.value);
    if (!opts.canBid || v < opts.min || v > opts.max) throw new GameError(`Call must be between ${opts.min} and ${opts.max}.`);
    b.acted[seat] = true;
    b.history.push({ seat, stage: b.stage, kind: "bid", value: v });
    if (st.phase === "bid3") {
      b.single = { seat, value: v };
      addLog(st, `${st.names[seat]} declares SINGLE HAND — ${v}!`, "bid", seat);
    } else {
      b.highest = v;
      b.holder = seat;
      if (st.phase === "bid2") st.contract = { bidder: seat, value: v, singleHand: false };
      addLog(st, `${st.names[seat]} calls ${v}${st.phase === "bid2" ? " for the team" : ""}.`, "bid", seat);
    }
  }

  if (st.phase === "bid1") {
    if (b.highest !== null && (b.highest >= TOTAL_TRICKS || SEATS.every((s) => s === b.holder || b.passed[s]))) {
      endBid1(st);
      return;
    }
    for (let i = 1; i <= 4; i++) {
      const s = nextSeat(seat, i);
      if (!b.passed[s]) {
        st.turn = s;
        return;
      }
    }
  } else if (st.phase === "bid2") {
    const holderTeam = teamOf(b.holder!);
    const oppsPassed = SEATS.filter((s) => teamOf(s) !== holderTeam).every((s) => b.passed[s]);
    if (oppsPassed || b.highest! >= TOTAL_TRICKS) {
      endBid2(st);
      return;
    }
    const n = nextEligible2(st, seat);
    if (n === null) endBid2(st);
    else st.turn = n;
  } else {
    if (b.acted.every(Boolean)) {
      endBid3(st);
      return;
    }
    st.turn = nextSeat(seat);
  }
}

function applySelectTrump(st: GameState, seat: Seat, cardId: string) {
  if (st.phase !== "trump" || st.trumpSelector !== seat) throw new GameError("You are not selecting trump.");
  const idx = st.hands[seat].findIndex((c) => c.id === cardId);
  if (idx < 0) throw new GameError("That card is not in your hand.");
  const [card] = st.hands[seat].splice(idx, 1);
  st.trump = { holder: seat, card, revealed: false, revealedBy: null, returned: false, played: false };
  addLog(st, `${st.names[seat]} places a trump card face down.`, "trump", seat);
  afterTrumpSet(st);
}

function applyPlay(st: GameState, seat: Seat, cardId: string) {
  const opts = playOptions(st, seat);
  if (!opts) throw new GameError("It is not your turn to play.");
  if (!opts.cards.includes(cardId)) {
    throw new GameError(opts.mustFollow ? "You must follow the leading suit." : "That card cannot be played.");
  }
  const t = st.trump;
  let card: Card;
  if (t && !t.returned && !t.played && t.holder === seat && t.card.id === cardId) {
    // playable-indicator mode: playing the face-down card reveals trump
    if (!t.revealed) revealTrump(st, seat);
    t.played = true;
    card = t.card;
  } else {
    const idx = st.hands[seat].findIndex((c) => c.id === cardId);
    [card] = st.hands[seat].splice(idx, 1);
  }
  const trumpPower = !!(st.trump && st.trump.revealed && st.trump.card.suit === card.suit);
  st.trick.plays.push({ seat, card, trumpPower });
  if (st.trick.plays.length === 4) {
    const w = trickWinner(st.trick.plays);
    st.trick.winner = w;
    st.trick.completedAt = Date.now();
    st.turn = null;
    addLog(st, `${st.names[w]} wins trick ${st.completedTricks.length + 1}.`, "trick", w);
  } else {
    st.turn = nextSeat(seat);
    ensurePlayable(st);
  }
}

function applyReveal(st: GameState, seat: Seat) {
  const opts = playOptions(st, seat);
  if (!opts) throw new GameError("It is not your turn.");
  if (!opts.canReveal) throw new GameError("You may only call for Trump when you cannot follow the leading suit.");
  revealTrump(st, seat);
}

function applyCollect(st: GameState) {
  if (st.phase !== "play" || st.trick.winner === null) throw new GameError("No trick to collect.");
  const w = st.trick.winner;
  st.tricksWon[w] += 1;
  st.completedTricks.push({ leader: st.trick.leader, plays: st.trick.plays, winner: w });
  if (st.completedTricks.length >= TOTAL_TRICKS) {
    finishRound(st);
    return;
  }
  st.trick = { leader: w, plays: [], winner: null, completedAt: null };
  st.turn = w;
  ensurePlayable(st);
}

function finishRound(st: GameState) {
  const res = scoreRound(st.round, st.contract!, st.tricksWon, st.config);
  st.scores = [st.scores[0] + res.deltas[0], st.scores[1] + res.deltas[1]];
  st.lastResult = res;
  st.history.push(res);
  st.turn = null;
  addLog(
    st,
    `Round ${st.round}: Team A ${res.deltas[0] >= 0 ? "+" : ""}${res.deltas[0]}, Team B ${res.deltas[1] >= 0 ? "+" : ""}${res.deltas[1]}.`,
    "score",
  );
  const w = matchWinner(st.scores, st.config.targetScore, res.callerTeam);
  if (w !== null) {
    st.winner = w;
    st.phase = "gameOver";
    addLog(st, `Team ${w === 0 ? "A" : "B"} wins the match!`, "score");
  } else {
    st.phase = "roundEnd";
  }
}

/** Mutating action application (used by rollouts). Throws GameError on illegal actions. */
export function applyActionMut(st: GameState, seat: Seat | null, action: Action, rng?: () => number) {
  switch (action.type) {
    case "bid":
    case "pass":
      applyBid(st, seat as Seat, action);
      break;
    case "selectTrump":
      applySelectTrump(st, seat as Seat, action.cardId);
      break;
    case "play":
      applyPlay(st, seat as Seat, action.cardId);
      break;
    case "reveal":
      applyReveal(st, seat as Seat);
      break;
    case "collect":
      applyCollect(st);
      break;
    case "nextRound":
      if (st.phase !== "roundEnd") throw new GameError("Round is not over.");
      st.dealer = nextSeat(st.dealer);
      startRound(st, rng);
      break;
    default:
      throw new GameError("Unknown action");
  }
  st.seq += 1;
  st.lastActionAt = Date.now();
}

/** Immutable action application. */
export function applyAction(st: GameState, seat: Seat | null, action: Action): GameState {
  const copy = structuredClone(st);
  applyActionMut(copy, seat, action);
  return copy;
}

/** Redacted per-seat view. Never contains other players' hands or a hidden trump card. */
export function getView(st: GameState, seat: Seat): PlayerView {
  const t = st.trump;
  return {
    seat,
    names: st.names,
    phase: st.phase,
    round: st.round,
    dealer: st.dealer,
    hand: st.hands[seat],
    handCounts: st.hands.map((h) => h.length),
    bidding: st.bidding,
    contract: st.contract,
    trump: t
      ? {
          holder: t.holder,
          revealed: t.revealed,
          revealedBy: t.revealedBy,
          returned: t.returned,
          played: t.played,
          card: t.revealed || t.holder === seat ? t.card : null,
        }
      : null,
    trumpSelector: st.trumpSelector,
    trumpStage: st.trumpStage,
    turn: getActor(st),
    trick: st.trick,
    completedTricks: st.completedTricks,
    tricksWon: st.tricksWon,
    scores: st.scores,
    history: st.history,
    lastResult: st.lastResult,
    winner: st.winner,
    log: st.log.slice(-40),
    config: st.config,
    legal: {
      bid: bidOptions(st, seat),
      play: playOptions(st, seat),
      selectTrump: st.phase === "trump" && st.trumpSelector === seat,
    },
    seq: st.seq,
  };
}
