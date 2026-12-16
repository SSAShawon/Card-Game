import { OPPONENT_MIN_TRICKS } from "./rules";
import type { Contract, RoundResult, RulesConfig, Seat, Team } from "./types";

export const teamOf = (s: Seat): Team => (s % 2) as Team;

/** The defending team always needs five tricks, regardless of the call or legacy config. */
export function opponentTarget(_value: number, _config: RulesConfig): number {
  return OPPONENT_MIN_TRICKS;
}

/** Pure, centralized round scoring. */
export function scoreRound(
  round: number,
  contract: Contract,
  tricksWon: number[],
  config: RulesConfig,
): RoundResult {
  const callerTeam = teamOf(contract.bidder);
  const oppTeam = (1 - callerTeam) as Team;
  const teamTricks: [number, number] = [tricksWon[0] + tricksWon[2], tricksWon[1] + tricksWon[3]];

  const callerTricks = contract.singleHand ? tricksWon[contract.bidder] : teamTricks[callerTeam];
  const callerTarget = contract.value;
  const callerSuccess = callerTricks >= callerTarget;
  let callerPoints: number;
  if (callerSuccess) {
    callerPoints = callerTarget + (contract.singleHand ? config.singleHandBonus : 0);
  } else {
    callerPoints = -(
      callerTarget + (contract.singleHand && config.singleHandFailIncludesBonus ? config.singleHandBonus : 0)
    );
  }

  const oppTricks = teamTricks[oppTeam];
  const oppTarget = opponentTarget(contract.value, config);
  const oppSuccess = oppTricks >= oppTarget;
  const oppPoints = oppSuccess ? oppTarget : -oppTarget;

  const deltas: [number, number] = [0, 0];
  deltas[callerTeam] += callerPoints;
  deltas[oppTeam] += oppPoints;

  return {
    round,
    contract,
    callerTeam,
    callerTricks,
    callerTarget,
    callerSuccess,
    callerPoints,
    oppTeam,
    oppTricks,
    oppTarget,
    oppSuccess,
    oppPoints,
    deltas,
    teamTricks,
  };
}

/** Returns the winning team once someone reaches the target, otherwise null. */
export function matchWinner(scores: [number, number], target: number, callerTeam: Team): Team | null {
  const a = scores[0] >= target;
  const b = scores[1] >= target;
  if (!a && !b) return null;
  if (a && !b) return 0;
  if (b && !a) return 1;
  if (scores[0] === scores[1]) return callerTeam;
  return scores[0] > scores[1] ? 0 : 1;
}
