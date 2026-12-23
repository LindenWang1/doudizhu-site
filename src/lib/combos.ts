import { type Card as EngineCard, type Combo, primaryCombo, type Suit as EngineSuit } from "../engine/index.ts";
import type { Card, Suit } from "./cards.ts";

export { canBeat as beats, type Combo, type ComboKind } from "../engine/index.ts";

const ENGINE_SUITS: Record<Suit, EngineSuit> = { spades: "S", hearts: "H", clubs: "C", diamonds: "D", joker: "J" };

/** The same card as the game's engine knows it, under a number that is unique within its deal. */
export const toEngineCard = (card: Card, id: number): EngineCard => ({ id, rank: card.rank, suit: ENGINE_SUITS[card.suit] });

export const classify = (cards: Card[]): Combo | null => primaryCombo(cards.map(toEngineCard));

/** The bottom of a run, for naming it. */
export const lowestRank = (combo: Combo) => combo.weight - combo.length + 1;
