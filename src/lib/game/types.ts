export type Suit = "S" | "H" | "D" | "C";
export type Seat = 0 | 1 | 2 | 3;
export type Team = 0 | 1;
export type Difficulty = "easy" | "medium" | "hard" | "expert";

export interface Card {
  id: string;
  suit: Suit;
  rank: number; // 2..14 (14 = Ace)
}

export type Phase = "bid1" | "trump" | "bid2" | "bid3" | "play" | "roundEnd" | "gameOver";

export interface BidEvent {
  seat: Seat;
  stage: 1 | 2 | 3;
  kind: "bid" | "pass";
  value?: number;
}

export interface Bidding {
  stage: 1 | 2 | 3;
  highest: number | null;
  holder: Seat | null;
  passed: boolean[];
  acted: boolean[];
  single: { seat: Seat; value: number } | null;
  history: BidEvent[];
}

export interface Contract {
  bidder: Seat;
  value: number;
  singleHand: boolean;
}

export interface TrumpInfo {
  holder: Seat;
  card: Card;
  revealed: boolean;
  revealedBy: Seat | null;
  /** reserve-return mode: card went back to holder's hand on reveal */
  returned: boolean;
  /** playable-indicator mode: card has been played from the trump area */
  played: boolean;
}

export interface TrickPlay {
  seat: Seat;
  card: Card;
  /** true when the card counts as trump (trump was revealed when it was played) */
  trumpPower: boolean;
}

export interface Trick {
  leader: Seat;
  plays: TrickPlay[];
  winner: Seat | null;
  completedAt: number | null;
}

export interface CompletedTrick {
  leader: Seat;
  plays: TrickPlay[];
  winner: Seat;
}

export interface RoundResult {
  round: number;
  contract: Contract;
  callerTeam: Team;
  callerTricks: number;
  callerTarget: number;
  callerSuccess: boolean;
  callerPoints: number;
  oppTeam: Team;
  oppTricks: number;
  oppTarget: number;
  oppSuccess: boolean;
  oppPoints: number;
  deltas: [number, number];
  teamTricks: [number, number];
}

export type LogKind = "bid" | "pass" | "trump" | "reveal" | "trick" | "score" | "info" | "deal";

export interface LogEntry {
  id: number;
  text: string;
  kind: LogKind;
  seat?: Seat;
}

export interface RulesConfig {
  targetScore: number;
  minBidStage1: number;
  minBidStage2: number;
  minSingleHand: number;
  singleHandBonus: number;
  singleHandFailIncludesBonus: boolean;
  /** Legacy fields retained for saved-game compatibility; scoring always requires five. */
  opponentTargetMode: "complement" | "fixed";
  opponentFixedTarget: number;
  trumpCardMode: "reserve-return" | "playable-indicator";
  firstLead: "left-of-dealer" | "caller";
}

export interface GameState {
  config: RulesConfig;
  names: string[];
  phase: Phase;
  round: number;
  dealer: Seat;
  deck: Card[];
  hands: Card[][];
  bidding: Bidding;
  contract: Contract | null;
  trump: TrumpInfo | null;
  trumpSelector: Seat | null;
  trumpStage: 1 | 2 | 3 | null;
  turn: Seat | null;
  trick: Trick;
  completedTricks: CompletedTrick[];
  tricksWon: number[];
  scores: [number, number];
  history: RoundResult[];
  lastResult: RoundResult | null;
  winner: Team | null;
  log: LogEntry[];
  logSeq: number;
  seq: number;
  lastActionAt: number;
}

export type Action =
  | { type: "bid"; value: number }
  | { type: "pass" }
  | { type: "selectTrump"; cardId: string }
  | { type: "play"; cardId: string }
  | { type: "reveal" }
  | { type: "collect" }
  | { type: "nextRound" };

export interface BidOptions {
  stage: 1 | 2 | 3;
  min: number;
  max: number;
  canBid: boolean;
  canPass: boolean;
  forcedReason: string | null;
}

export interface PlayOptions {
  cards: string[];
  canReveal: boolean;
  mustFollow: boolean;
}

export interface PublicTrump {
  holder: Seat;
  revealed: boolean;
  revealedBy: Seat | null;
  returned: boolean;
  played: boolean;
  /** Only present when revealed, or when the viewer is the holder. */
  card: Card | null;
}

export interface PlayerView {
  seat: Seat;
  names: string[];
  phase: Phase;
  round: number;
  dealer: Seat;
  hand: Card[];
  handCounts: number[];
  bidding: Bidding;
  contract: Contract | null;
  trump: PublicTrump | null;
  trumpSelector: Seat | null;
  trumpStage: 1 | 2 | 3 | null;
  turn: Seat | null;
  trick: Trick;
  completedTricks: CompletedTrick[];
  tricksWon: number[];
  scores: [number, number];
  history: RoundResult[];
  lastResult: RoundResult | null;
  winner: Team | null;
  log: LogEntry[];
  config: RulesConfig;
  legal: {
    bid: BidOptions | null;
    play: PlayOptions | null;
    selectTrump: boolean;
  };
  seq: number;
}
