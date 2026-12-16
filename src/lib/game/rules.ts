import type { RulesConfig } from "./types";

/**
 * Central, configurable rule set for ITALY.
 *
 * trumpCardMode — how the face-down Trump indicator card keeps the 13-trick game intact:
 *  - "reserve-return" (default): the chosen card leaves the caller's playable hand and sits face
 *     down in the Trump Area. When Trump is revealed (first time a player who cannot follow suit
 *     calls for it, or automatically if the caller has no other card left) the card returns to the
 *     caller's hand and can be played normally. The caller therefore still plays exactly 13 cards.
 *  - "playable-indicator": the card stays in the Trump Area, but the caller may play it directly
 *     from there as one of their 13 cards (playing it reveals Trump). It counts for follow-suit.
 *
 * The opposing team always needs five tricks, regardless of the call. The legacy
 * opponentTargetMode/opponentFixedTarget fields remain for saved-game compatibility, but are
 * normalized to this fixed target.
 */
export const TOTAL_TRICKS = 13;
export const OPPONENT_MIN_TRICKS = 5;
export const DEAL_PATTERN = [5, 4, 4] as const;

export const DEFAULT_RULES: RulesConfig = {
  targetScore: 42,
  minBidStage1: 7,
  minBidStage2: 10,
  minSingleHand: 10,
  singleHandBonus: 3,
  singleHandFailIncludesBonus: false,
  opponentTargetMode: "fixed",
  opponentFixedTarget: OPPONENT_MIN_TRICKS,
  trumpCardMode: "reserve-return",
  firstLead: "left-of-dealer",
};

export function normalizeRules(input: Partial<RulesConfig> | undefined): RulesConfig {
  const r = { ...DEFAULT_RULES, ...(input ?? {}) };
  return {
    ...DEFAULT_RULES,
    opponentTargetMode: "fixed",
    opponentFixedTarget: OPPONENT_MIN_TRICKS,
    trumpCardMode: r.trumpCardMode === "playable-indicator" ? "playable-indicator" : "reserve-return",
    firstLead: r.firstLead === "caller" ? "caller" : "left-of-dealer",
  };
}
