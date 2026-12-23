export type Suit = "spades" | "hearts" | "clubs" | "diamonds" | "joker";

export type Card = {
  id: string;
  rank: number;
  suit: Suit;
};

/** Ranks run 3 (lowest) to Ace (14), then the 2 (15), the Small Joker (16) and the Big Joker (17). */
export const ACE = 14;
export const TWO = 15;
export const SMALL_JOKER = 16;
export const BIG_JOKER = 17;

const RANK_LABELS: Record<number, string> = { 11: "J", 12: "Q", 13: "K", [ACE]: "A", [TWO]: "2" };

const SUIT_GLYPHS: Record<Suit, string> = {
  spades: "♠",
  hearts: "♥",
  clubs: "♣",
  diamonds: "♦",
  joker: "★",
};

const SUIT_ORDER: Record<Suit, number> = { spades: 0, hearts: 1, clubs: 2, diamonds: 3, joker: 4 };

export const rankLabel = (rank: number) => RANK_LABELS[rank] ?? String(rank);
export const suitGlyph = (suit: Suit) => SUIT_GLYPHS[suit];
export const isJoker = (card: Card) => card.rank >= SMALL_JOKER;
export const isRed = (card: Card) => card.suit === "hearts" || card.suit === "diamonds" || card.rank === BIG_JOKER;

const SUIT_CODES: Record<string, Suit> = { s: "spades", h: "hearts", c: "clubs", d: "diamonds" };
const RANK_CODES: Record<string, number> = { T: 10, J: 11, Q: 12, K: 13, A: ACE, "2": TWO, SJ: SMALL_JOKER, BJ: BIG_JOKER };

function parseCode(code: string): Omit<Card, "id"> {
  if (code === "SJ" || code === "BJ") return { rank: RANK_CODES[code], suit: "joker" };
  const rankCode = code.slice(0, -1);
  return { rank: RANK_CODES[rankCode] ?? Number(rankCode), suit: SUIT_CODES[code.slice(-1)] };
}

/** Builds cards from short codes such as "7h", "Ts", "2c", "SJ". Repeated codes get unique ids. */
export function hand(codes: string, prefix = "c"): Card[] {
  const seen = new Map<string, number>();
  return codes.split(" ").map((code) => {
    const copy = (seen.get(code) ?? 0) + 1;
    seen.set(code, copy);
    return { id: `${prefix}-${code}-${copy}`, ...parseCode(code) };
  });
}

/** Low to high, the way most players hold their cards. */
export const byRank = (a: Card, b: Card) => a.rank - b.rank || SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit];

/** The full 54-card deck, 3s first and the Big Joker last. */
export function fullDeck(prefix = "deck"): Card[] {
  const suits = ["s", "h", "c", "d"];
  const ranks = ["3", "4", "5", "6", "7", "8", "9", "T", "J", "Q", "K", "A", "2"];
  const codes = ranks.flatMap((rank) => suits.map((suit) => `${rank}${suit}`));
  return hand([...codes, "SJ", "BJ"].join(" "), prefix);
}
