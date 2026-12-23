import { ACE, BIG_JOKER, type Card, SMALL_JOKER } from "./cards.ts";

export type ComboKind =
  | "single"
  | "pair"
  | "trio"
  | "trioSingle"
  | "trioPair"
  | "chain"
  | "pairChain"
  | "airplane"
  | "airplaneSingles"
  | "airplanePairs"
  | "fourTwoSingles"
  | "fourTwoPairs"
  | "bomb"
  | "rocket";

export type Combo = {
  kind: ComboKind;
  size: number;
  /** The rank that decides the comparison: the shared rank, the trio's rank, or the top of a run. */
  rank: number;
  /** The bottom of a run, for naming it. */
  low?: number;
};

/** Runs stop at the Ace. Neither the 2 nor a joker can sit in a chain, pair chain or airplane. */
const RUN_CEILING = ACE;

function countByRank(cards: Card[]) {
  const counts = new Map<number, number>();
  cards.forEach((card) => counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1));
  return counts;
}

type Shape = { cards: Card[]; counts: Map<number, number> };

const SAME_RANK: Record<number, ComboKind> = { 1: "single", 2: "pair", 3: "trio", 4: "bomb" };

function classifySameRank({ cards, counts }: Shape): Combo | null {
  if (counts.size !== 1) return null;
  const kind = SAME_RANK[cards.length];
  return kind ? { kind, size: cards.length, rank: cards[0].rank } : null;
}

function classifyRocket({ cards }: Shape): Combo | null {
  const ranks = cards.map((card) => card.rank).sort();
  const isRocket = ranks.length === 2 && ranks[0] === SMALL_JOKER && ranks[1] === BIG_JOKER;
  return isRocket ? { kind: "rocket", size: 2, rank: BIG_JOKER } : null;
}

/** The ranks are consecutive, all at or below the Ace, and each appears exactly `per` times. */
function runOf(counts: Map<number, number>, per: number): { low: number; high: number } | null {
  const ranks = [...counts.keys()].sort((a, b) => a - b);
  const low = ranks[0];
  const high = ranks[ranks.length - 1];
  if (high > RUN_CEILING || high - low !== ranks.length - 1) return null;
  return ranks.every((rank) => counts.get(rank) === per) ? { low, high } : null;
}

type RunShape = { kind: ComboKind; per: number; minLength: number };

const RUN_SHAPES: RunShape[] = [
  { kind: "chain", per: 1, minLength: 5 },
  { kind: "pairChain", per: 2, minLength: 3 },
  { kind: "airplane", per: 3, minLength: 2 },
];

function classifyRun({ cards, counts }: Shape): Combo | null {
  for (const shape of RUN_SHAPES) {
    const run = runOf(counts, shape.per);
    if (run && counts.size >= shape.minLength) return { kind: shape.kind, size: cards.length, rank: run.high, low: run.low };
  }
  return null;
}

/** Ranks whose count is at least `per`, highest first, so the strongest reading of a hand wins. */
const ranksWithAtLeast = (counts: Map<number, number>, per: number) =>
  [...counts.keys()].filter((rank) => (counts.get(rank) ?? 0) >= per).sort((a, b) => b - a);

/** What is left once `body` copies of each core rank are taken out. */
function leftovers(counts: Map<number, number>, core: number[], body: number) {
  const rest = new Map(counts);
  core.forEach((rank) => rest.set(rank, (rest.get(rank) ?? 0) - body));
  return new Map([...rest].filter(([, count]) => count > 0));
}

type Kicker = "singles" | "pairs";

/** Singles can be any cards except both jokers at once. Pairs must be real pairs, so jokers never count. */
function kickersFit(rest: Map<number, number>, kicker: Kicker, wanted: number) {
  const total = [...rest.values()].reduce((sum, count) => sum + count, 0);
  if (kicker === "singles") return total === wanted && !(rest.has(SMALL_JOKER) && rest.has(BIG_JOKER));
  const allPairs = [...rest.values()].every((count) => count % 2 === 0);
  return allPairs && total === wanted * 2;
}

type CarryShape = { kind: ComboKind; body: number; length: number; kicker: Kicker; kickers: number };

/** A trio, a run of trios, or four of a kind, carrying extra cards along. */
const CARRY_SHAPES: CarryShape[] = [
  { kind: "trioSingle", body: 3, length: 1, kicker: "singles", kickers: 1 },
  { kind: "trioPair", body: 3, length: 1, kicker: "pairs", kickers: 1 },
  { kind: "fourTwoSingles", body: 4, length: 1, kicker: "singles", kickers: 2 },
  { kind: "fourTwoPairs", body: 4, length: 1, kicker: "pairs", kickers: 2 },
];

function carriedSize(shape: CarryShape) {
  return shape.body * shape.length + shape.kickers * (shape.kicker === "pairs" ? 2 : 1);
}

function tryCarry({ cards, counts }: Shape, shape: CarryShape): Combo | null {
  if (cards.length !== carriedSize(shape)) return null;
  for (const top of ranksWithAtLeast(counts, shape.body)) {
    const core = Array.from({ length: shape.length }, (_, offset) => top - offset);
    const coreFits = core.every((rank) => (counts.get(rank) ?? 0) >= shape.body);
    if (shape.length > 1 && top > RUN_CEILING) continue;
    if (coreFits && kickersFit(leftovers(counts, core, shape.body), shape.kicker, shape.kickers)) {
      return { kind: shape.kind, size: cards.length, rank: top, low: core[core.length - 1] };
    }
  }
  return null;
}

/** Airplanes with wings: two or more trios in a row, each bringing one single or one pair. */
function airplaneShapes(size: number): CarryShape[] {
  const shapes: CarryShape[] = [];
  if (size % 4 === 0 && size >= 8) shapes.push({ kind: "airplaneSingles", body: 3, length: size / 4, kicker: "singles", kickers: size / 4 });
  if (size % 5 === 0 && size >= 10) shapes.push({ kind: "airplanePairs", body: 3, length: size / 5, kicker: "pairs", kickers: size / 5 });
  return shapes;
}

function classifyCarry(shape: Shape): Combo | null {
  for (const carry of [...airplaneShapes(shape.cards.length), ...CARRY_SHAPES]) {
    const combo = tryCarry(shape, carry);
    if (combo) return combo;
  }
  return null;
}

const CLASSIFIERS = [classifyRocket, classifySameRank, classifyRun, classifyCarry];

export function classify(cards: Card[]): Combo | null {
  if (cards.length === 0) return null;
  const shape = { cards, counts: countByRank(cards) };
  for (const classifier of CLASSIFIERS) {
    const combo = classifier(shape);
    if (combo) return combo;
  }
  return null;
}

export const isBomb = (combo: Combo) => combo.kind === "bomb" || combo.kind === "rocket";

/** The rocket beats everything. A bomb beats any ordinary play and any lower bomb. Otherwise, same shape and size, higher rank. */
export function beats(play: Combo, table: Combo) {
  if (play.kind === "rocket") return true;
  if (table.kind === "rocket") return false;
  if (play.kind === "bomb" && table.kind !== "bomb") return true;
  return play.kind === table.kind && play.size === table.size && play.rank > table.rank;
}
