import { type Card, hand } from "./cards.ts";

export type Spot = {
  table: Card[];
  hand: Card[];
  /** One play that works, for the hint. Any play the rules accept counts as solved. */
  hint: string[];
};

function spot(index: number, spec: { table: string; hand: string; hint: number[] }): Spot {
  const cards = hand(spec.hand, `spot${index}`);
  return { table: hand(spec.table, `table${index}`), hand: cards, hint: spec.hint.map((position) => cards[position].id) };
}

export const SPOTS: Spot[] = [
  spot(0, { table: "9s 9d", hand: "3d 6s 6h Jc Js Qd Ah 2c", hint: [3, 4] }),
  spot(1, { table: "4d 5c 6h 7s 8d", hand: "5s 6d 7c 8h 9s Tc Kd 2s", hint: [1, 2, 3, 4, 5] }),
  spot(2, { table: "Ts Th Tc 4d", hand: "3c 5h 5d 5s Qs Qh Qd 8c", hint: [4, 5, 6, 0] }),
  spot(3, { table: "2d", hand: "4s 4h 4c 4d 9c Jh Ks As", hint: [0, 1, 2, 3] }),
];
