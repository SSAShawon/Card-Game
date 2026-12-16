/* ITALY engine test-suite. Run: npx tsx scripts/test-engine.ts */
import { aiDecide } from "../src/lib/game/ai";
import { createDeck, makeCard } from "../src/lib/game/cards";
import { applyAction, applyActionMut, createGame, getActor, getView, GameError, trickWinner } from "../src/lib/game/engine";
import { DEFAULT_RULES, OPPONENT_MIN_TRICKS, normalizeRules } from "../src/lib/game/rules";
import { matchWinner, scoreRound } from "../src/lib/game/scoring";
import type { Difficulty, GameState, RulesConfig, Seat } from "../src/lib/game/types";

let passed = 0;
function ok(cond: unknown, msg: string) {
  if (!cond) {
    console.error("✗ FAIL:", msg);
    process.exit(1);
  }
  passed++;
}
function throws(fn: () => void, msg: string) {
  let t = false;
  try {
    fn();
  } catch (e) {
    t = e instanceof GameError;
  }
  ok(t, msg);
}
const names = ["You", "Marco", "Giulia", "Luca"];

// 1. Deck
const deck = createDeck();
ok(deck.length === 52 && new Set(deck.map((c) => c.id)).size === 52, "52 unique cards");

// 2. Distribution 5 + 4 + 4, forced bid and pass
{
  let st = createGame(names, DEFAULT_RULES, 3);
  ok(st.hands.every((h) => h.length === 5) && st.deck.length === 32, "stage 1 deals 5 each");
  ok(st.turn === 0, "left of dealer calls first");
  throws(() => applyAction(st, 0, { type: "bid", value: 6 }), "bid below 7 rejected");
  throws(() => applyAction(st, 1, { type: "pass" }), "out-of-turn pass rejected");
  st = applyAction(st, 0, { type: "pass" });
  st = applyAction(st, 1, { type: "pass" });
  st = applyAction(st, 2, { type: "pass" });
  const v3 = getView(st, 3);
  ok(v3.legal.bid && !v3.legal.bid.canPass && v3.legal.bid.forcedReason, "4th player cannot pass after 3 passes");
  throws(() => applyAction(st, 3, { type: "pass" }), "forced player pass rejected");
  st = applyAction(st, 3, { type: "bid", value: 7 });
  ok(st.phase === "trump" && st.trumpSelector === 3, "stage 1 winner selects trump");
  ok(getView(st, 3).legal.selectTrump && !getView(st, 0).legal.selectTrump, "only caller can select trump");
  const pick = st.hands[3][2];
  throws(() => applyAction(st, 3, { type: "selectTrump", cardId: st.hands[0][0].id }), "cannot pick a card you don't hold");
  st = applyAction(st, 3, { type: "selectTrump", cardId: pick.id });
  ok(st.trump?.card.id === pick.id && !st.hands[3].some((c) => c.id === pick.id), "physical card moved to trump area");
  ok(st.phase === "bid2" && st.hands[3].length === 8 && st.hands[0].length === 9, "stage 2 deals 4 more (9 total incl. trump)");
  for (const s of [0, 1, 2] as Seat[]) {
    const v = getView(st, s);
    ok(v.trump && v.trump.card === null, "opponents/partner can't see hidden trump");
    ok(!JSON.stringify(v).includes(`"id":"${pick.id}"`) || v.hand.some((c) => c.id === pick.id), "trump id not leaked");
  }
  ok(getView(st, 3).trump?.card?.id === pick.id, "caller sees their hidden trump");
  ok(getView(st, 3).legal.bid === null && st.turn === 0, "stage 2 starts with opponent of caller");
  ok(getView(st, 0).legal.bid?.min === 10, "team bid minimum 10");
  st = applyAction(st, 0, { type: "pass" });
  ok(st.turn === 1, "teammate of caller may raise");
  st = applyAction(st, 1, { type: "pass" });
  ok(st.turn === 2, "second opponent acts");
  st = applyAction(st, 2, { type: "pass" });
  ok(st.phase === "bid3" && st.contract?.value === 7, "opponents passed → previous bid final");
  ok(st.hands.every((h, i) => h.length === (i === 3 ? 12 : 13)), "stage 3: 13 cards each (caller 12 + trump)");
  ok(getView(st, 0).legal.bid?.min === 10, "single hand minimum 10");
}

// 3. Stage 2 takeover forces new trump selection; old card returns
{
  let st = createGame(names, DEFAULT_RULES, 3);
  st = applyAction(st, 0, { type: "bid", value: 8 });
  for (const s of [1, 2, 3] as Seat[]) st = applyAction(st, s, { type: "pass" });
  const t1 = st.hands[0][0];
  st = applyAction(st, 0, { type: "selectTrump", cardId: t1.id });
  ok(st.turn === 1, "stage 2 starts left of holder");
  st = applyAction(st, 1, { type: "bid", value: 10 });
  ok(st.contract?.bidder === 1, "opponent takes over contract");
  st = applyAction(st, 2, { type: "pass" });
  ok(st.turn === 3, "holder's teammate gets a turn");
  st = applyAction(st, 3, { type: "pass" });
  ok(st.turn === 0, "original caller can respond");
  st = applyAction(st, 0, { type: "pass" });
  ok(st.phase === "trump" && st.trumpSelector === 1, "new holder selects trump");
  ok(st.hands[0].some((c) => c.id === t1.id) && st.hands[0].length === 9, "old trump card returned");
  st = applyAction(st, 1, { type: "selectTrump", cardId: st.hands[1][0].id });
  ok(st.phase === "bid3", "then final deal");
  // single hand
  st = applyAction(st, 0, { type: "pass" });
  st = applyAction(st, 1, { type: "pass" });
  st = applyAction(st, 2, { type: "bid", value: 11 });
  st = applyAction(st, 3, { type: "pass" });
  ok(st.contract?.singleHand && st.contract.bidder === 2 && st.phase === "trump", "single hand declarer selects trump");
}

// 4. Trick winner rules
{
  const H = (r: number) => makeCard("H", r);
  const S = (r: number) => makeCard("S", r);
  ok(trickWinner([{ seat: 0, card: H(5), trumpPower: false }, { seat: 1, card: H(14), trumpPower: false }, { seat: 2, card: S(14), trumpPower: false }, { seat: 3, card: H(2), trumpPower: false }]) === 1, "highest of lead suit wins");
  ok(trickWinner([{ seat: 0, card: H(5), trumpPower: false }, { seat: 1, card: H(14), trumpPower: false }, { seat: 2, card: S(2), trumpPower: true }, { seat: 3, card: S(3), trumpPower: true }]) === 3, "highest trump wins");
  ok(trickWinner([{ seat: 0, card: H(5), trumpPower: false }, { seat: 1, card: S(14), trumpPower: false }, { seat: 2, card: H(6), trumpPower: false }, { seat: 3, card: H(2), trumpPower: false }]) === 2, "unrevealed trump suit discard has no power");
}

// 5. Scoring
{
  const cfg = DEFAULT_RULES;
  const r = scoreRound(1, { bidder: 0, value: 8, singleHand: false }, [4, 2, 4, 3], cfg);
  ok(r.callerSuccess && r.deltas[0] === 8 && r.oppSuccess && r.deltas[1] === 5, "call 8 made, opp 5 made");
  const r2 = scoreRound(1, { bidder: 0, value: 8, singleHand: false }, [3, 3, 4, 3], cfg);
  ok(r2.deltas[0] === -8 && r2.deltas[1] === 5, "call failed -8");
  const r3 = scoreRound(1, { bidder: 1, value: 8, singleHand: false }, [5, 4, 5, 0], cfg);
  ok(r3.deltas[1] === -8 && r3.deltas[0] === 5, "opp scoring direction");
  const r4 = scoreRound(1, { bidder: 0, value: 8, singleHand: false }, [5, 2, 4, 2], cfg);
  ok(r4.deltas[1] === -5, "opp under 5 = -5");
  const r5 = scoreRound(1, { bidder: 2, value: 10, singleHand: true }, [1, 1, 10, 1], cfg);
  ok(r5.callerSuccess && r5.deltas[0] === 13, "single hand +3 bonus");
  const r6 = scoreRound(1, { bidder: 2, value: 10, singleHand: true }, [4, 0, 9, 0], cfg);
  ok(!r6.callerSuccess && r6.deltas[0] === -10, "single hand counts caller's own tricks only");
  ok(matchWinner([42, 30], 42, 1) === 0 && matchWinner([41, 30], 42, 0) === null, "42 points wins");
  const legacyComplement: RulesConfig = { ...cfg, opponentTargetMode: "complement", opponentFixedTarget: 9 };
  const shotCases = [
    { call: 7, tricks: [5, 2, 4, 2], callerTricks: 9, callerSuccess: true, oppTricks: 4, avoidsShot: false, oppPoints: -5 },
    { call: 8, tricks: [4, 2, 4, 3], callerTricks: 8, callerSuccess: true, oppTricks: 5, avoidsShot: true, oppPoints: 5 },
    { call: 9, tricks: [2, 4, 2, 5], callerTricks: 4, callerSuccess: false, oppTricks: 9, avoidsShot: true, oppPoints: 5 },
    { call: 10, tricks: [5, 1, 5, 2], callerTricks: 10, callerSuccess: true, oppTricks: 3, avoidsShot: false, oppPoints: -5 },
  ];
  for (const scenario of shotCases) {
    const result = scoreRound(
      1,
      { bidder: 0, value: scenario.call, singleHand: false },
      scenario.tricks,
      legacyComplement,
    );
    ok(result.callerTarget === scenario.call, `call ${scenario.call} remains the caller target`);
    ok(result.callerTricks === scenario.callerTricks && result.callerSuccess === scenario.callerSuccess, `call ${scenario.call} is evaluated against the caller's actual target`);
    ok(result.oppTarget === OPPONENT_MIN_TRICKS, `call ${scenario.call} keeps defenders' target at five`);
    ok(result.oppTricks === scenario.oppTricks, `call ${scenario.call} defender trick count`);
    ok(result.oppSuccess === scenario.avoidsShot, `call ${scenario.call} SHOT threshold`);
    ok(result.oppPoints === scenario.oppPoints, `call ${scenario.call} awards fixed defender points`);
  }
  const normalizedLegacy = normalizeRules({ opponentTargetMode: "complement", opponentFixedTarget: 8 });
  ok(
    normalizedLegacy.opponentTargetMode === "fixed" && normalizedLegacy.opponentFixedTarget === OPPONENT_MIN_TRICKS,
    "legacy complement settings normalize to fixed five",
  );
}

// 6. Full AI simulations with invariants and privacy checks
function simulate(diffs: Difficulty[], cfg: RulesConfig, rounds: number) {
  let st: GameState = createGame(names, cfg);
  let roundsDone = 0;
  let revealsSeen = 0;
  let guard = 0;
  while (roundsDone < rounds && guard++ < 20000) {
    if (st.phase === "gameOver") break;
    if (st.phase === "roundEnd") {
      const played = st.completedTricks.flatMap((t) => t.plays.map((p) => p.card.id));
      ok(st.completedTricks.length === 13, "13 tricks played");
      ok(played.length === 52 && new Set(played).size === 52, "all 52 cards played exactly once");
      ok(st.tricksWon.reduce((a, b) => a + b, 0) === 13, "13 tricks awarded");
      for (const t of st.completedTricks) {
        ok(new Set(t.plays.map((p) => p.seat)).size === 4, "each player plays once per trick");
      }
      if (st.trump?.revealed) revealsSeen++;
      roundsDone++;
      applyActionMut(st, null, { type: "nextRound" });
      ok(st.hands.every((h) => h.length === 5), "new round deals 5");
      continue;
    }
    if (st.phase === "play" && st.trick.winner !== null) {
      applyActionMut(st, null, { type: "collect" });
      continue;
    }
    const actor = getActor(st)!;
    const v = getView(st, actor);
    // privacy: view never includes other hands
    const json = JSON.stringify(v);
    for (const s of [0, 1, 2, 3] as Seat[]) {
      if (s === actor) continue;
      for (const c of st.hands[s]) {
        const visibleElsewhere = st.trump?.revealed && st.trump.card.id === c.id;
        if (!visibleElsewhere) ok(!json.includes(`"id":"${c.id}"`) || v.hand.some((h) => h.id === c.id), `hand privacy (${c.id})`);
      }
    }
    if (st.trump && !st.trump.revealed && st.trump.holder !== actor) ok(v.trump?.card === null, "hidden trump privacy");
    const a = aiDecide(v, diffs[actor]);
    ok(a, "AI produced an action");
    // follow-suit check
    if (a!.type === "play" && st.trick.plays.length) {
      const lead = st.trick.plays[0].card.suit;
      const hasLead = st.hands[actor].some((c) => c.suit === lead);
      const card = [...st.hands[actor], st.trump?.card].find((c) => c?.id === (a as { cardId: string }).cardId)!;
      if (hasLead) ok(card.suit === lead, "follow suit enforced");
    }
    applyActionMut(st, actor, a!);
  }
  return { st, roundsDone, revealsSeen };
}

const combos: Difficulty[][] = [
  ["easy", "easy", "easy", "easy"],
  ["medium", "hard", "medium", "hard"],
  ["expert", "hard", "expert", "medium"],
];
for (const d of combos) {
  const r = simulate(d, DEFAULT_RULES, 6);
  ok(r.roundsDone >= 1, "rounds completed");
  console.log(`  sim ${d.join("/")}: ${r.roundsDone} rounds, scores ${r.st.scores.join("-")}, reveals ${r.revealsSeen}`);
}
const r2 = simulate(["medium", "medium", "hard", "hard"], { ...DEFAULT_RULES, trumpCardMode: "playable-indicator", firstLead: "caller" }, 6);
console.log(`  sim playable-indicator: ${r2.roundsDone} rounds`);

// full match to 42
{
  const r = simulate(["hard", "hard", "hard", "hard"], DEFAULT_RULES, 200);
  ok(r.st.phase === "gameOver" && r.st.winner !== null && Math.max(...r.st.scores) >= 42, "match completes at 42");
  console.log(`  full match: ${r.roundsDone + 1} rounds, final ${r.st.scores.join("-")}`);
}

console.log(`✓ ${passed} assertions passed`);
