import type { Card, Suit } from "./types";

export const SUITS: Suit[] = ["S", "H", "C", "D"];
export const RANKS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

export const SUIT_NAME: Record<Suit, string> = {
  S: "Spades",
  H: "Hearts",
  D: "Diamonds",
  C: "Clubs",
};

export const SUIT_GLYPH: Record<Suit, string> = {
  S: "♠\uFE0E",
  H: "♥\uFE0E",
  D: "♦\uFE0E",
  C: "♣\uFE0E",
};

export function rankLabel(rank: number): string {
  if (rank <= 10) return String(rank);
  return ({ 11: "J", 12: "Q", 13: "K", 14: "A" } as Record<number, string>)[rank];
}

export function rankName(rank: number): string {
  if (rank <= 10) return String(rank);
  return ({ 11: "Jack", 12: "Queen", 13: "King", 14: "Ace" } as Record<number, string>)[rank];
}

export function isRed(suit: Suit): boolean {
  return suit === "H" || suit === "D";
}

export function makeCard(suit: Suit, rank: number): Card {
  return { id: `${rankLabel(rank)}${suit}`, suit, rank };
}

export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const s of SUITS) for (const r of RANKS) deck.push(makeCard(s, r));
  return deck;
}

export function shuffle<T>(input: T[], rng: () => number = Math.random): T[] {
  const a = input.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const SUIT_ORDER: Record<Suit, number> = { S: 0, H: 1, C: 2, D: 3 };

/** Sort alternating colours, highest first within a suit. */
export function sortHand(cards: Card[]): Card[] {
  return cards
    .slice()
    .sort((a, b) => SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit] || b.rank - a.rank);
}

export function cardLabel(c: Card): string {
  return `${rankLabel(c.rank)}${SUIT_GLYPH[c.suit]}`;
}

export function cardLongName(c: Card): string {
  return `${rankName(c.rank)} of ${SUIT_NAME[c.suit]}`;
}
