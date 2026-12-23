import type { ComboKind } from "./combos.ts";

export type ShapeId = "single" | "pair" | "triple" | "straight" | "pair_chain" | "airplane" | "four_two" | "bomb" | "rocket";

/** The nine tabs of the explorer. Each example's name comes from the rules engine, so it can't drift from the rules. */
export const SHAPES: { id: ShapeId; examples: string[]; kinds: ComboKind[] }[] = [
  { id: "single", examples: ["3s", "2h", "BJ"], kinds: ["single"] },
  { id: "pair", examples: ["9h 9c", "2s 2d"], kinds: ["pair"] },
  { id: "triple", examples: ["Qs Qh Qc", "Qs Qh Qc 4d", "Qs Qh Qc 4d 4s"], kinds: ["triple", "triple_single", "triple_pair"] },
  { id: "straight", examples: ["3s 4h 5c 6d 7s", "9s Th Jc Qd Ks Ah"], kinds: ["straight"] },
  { id: "pair_chain", examples: ["5s 5h 6c 6d 7s 7h", "Ts Th Jc Jd Qs Qh Kd Kc"], kinds: ["pair_chain"] },
  {
    id: "airplane",
    examples: ["8s 8h 8c 9s 9h 9c", "8s 8h 8c 9s 9h 9c 3d 4d", "8s 8h 8c 9s 9h 9c 3d 3s Kd Ks"],
    kinds: ["airplane", "airplane_singles", "airplane_pairs"],
  },
  { id: "four_two", examples: ["Js Jh Jc Jd 3s 5h", "Js Jh Jc Jd 3s 3h 5h 5d"], kinds: ["four_two_singles", "four_two_pairs"] },
  { id: "bomb", examples: ["6s 6h 6c 6d", "2s 2h 2c 2d"], kinds: ["bomb"] },
  { id: "rocket", examples: ["SJ BJ"], kinds: ["rocket"] },
];

/** Every rank, lowest first, for the order strip: 3 up to the 2, then the two jokers. */
export const RANK_ORDER = "3s 4h 5c 6d 7s 8h 9c Td Js Qh Kc Ad 2s SJ BJ";

/** Bombs from four 3s to four 2s. The rocket tops the ladder. */
export const BOMB_RANKS = ["3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A", "2"];
