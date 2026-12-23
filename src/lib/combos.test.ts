import assert from "node:assert/strict";
import { test } from "node:test";
import { fullDeck, hand } from "./cards.ts";
import { beats, classify, type ComboKind } from "./combos.ts";

const kindOf = (codes: string) => classify(hand(codes))?.kind ?? null;
const play = (codes: string) => {
  const combo = classify(hand(codes));
  assert.ok(combo, `${codes} should be a combination`);
  return combo;
};

const SHAPES: [string, ComboKind][] = [
  ["7h", "single"],
  ["9s 9d", "pair"],
  ["Qs Qh Qc", "triple"],
  ["Qs Qh Qc 4d", "triple_single"],
  ["Qs Qh Qc 4d 4s", "triple_pair"],
  ["3s 4h 5c 6d 7s", "straight"],
  ["9s Th Jc Qd Ks Ah", "straight"],
  ["5s 5h 6c 6d 7s 7h", "pair_chain"],
  ["8s 8h 8c 9s 9h 9c", "airplane"],
  ["8s 8h 8c 9s 9h 9c 3d 4d", "airplane_singles"],
  ["8s 8h 8c 9s 9h 9c 3d 3s Kd Ks", "airplane_pairs"],
  ["Js Jh Jc Jd 3s 5h", "four_two_singles"],
  ["Js Jh Jc Jd 3s 3h 5h 5d", "four_two_pairs"],
  ["6s 6h 6c 6d", "bomb"],
  ["SJ BJ", "rocket"],
];

for (const [codes, kind] of SHAPES) {
  test(`${codes} is a ${kind}`, () => assert.equal(kindOf(codes), kind));
}

const NOT_COMBOS = [
  ["a straight through the 2", "Ts Jh Qc Kd As 2h"],
  ["a four-card straight", "3s 4h 5c 6d"],
  ["two pairs in a row", "5s 5h 6c 6d"],
  ["an airplane through the 2", "As Ah Ac 2s 2h 2c"],
  ["a triple with both jokers as wings", "8s 8h 8c 9s 9h 9c SJ BJ"],
  ["a pair that isn't one", "4s 5s"],
  ["four of a kind with a pair", "8s 8h 8c 8d 5s 5h"],
  ["two fours of a kind together", "8s 8h 8c 8d 5s 5h 5c 5d"],
];

for (const [label, codes] of NOT_COMBOS) {
  test(`${label} is not a combination`, () => assert.equal(kindOf(codes), null));
}

test("a higher pair beats a lower pair", () => assert.ok(beats(play("Ks Kd"), play("9s 9d"))));
test("a 2 beats an Ace", () => assert.ok(beats(play("2c"), play("As"))));
test("a straight must match length", () => assert.ok(!beats(play("4s 5h 6c 7d 8s 9h"), play("3s 4h 5c 6d 7s"))));
test("a higher straight of the same length wins", () => assert.ok(beats(play("4s 5h 6c 7d 8s"), play("3s 4h 5c 6d 7s"))));
test("any bomb beats a 2", () => assert.ok(beats(play("3s 3h 3c 3d"), play("2s"))));
test("a higher bomb beats a lower bomb", () => assert.ok(beats(play("4s 4h 4c 4d"), play("3s 3h 3c 3d"))));
test("the rocket beats the best bomb", () => assert.ok(beats(play("SJ BJ"), play("2s 2h 2c 2d"))));
test("nothing beats the rocket", () => assert.ok(!beats(play("2s 2h 2c 2d"), play("SJ BJ"))));
test("a triple with a single is ranked by its triple", () =>
  assert.ok(beats(play("Ts Th Tc 3d"), play("9s 9h 9c Ad"))));
test("different shapes never beat each other", () => assert.ok(!beats(play("Ks Kd"), play("3s"))));

test("the deck has 54 cards with 17 for each player and 3 left over", () => {
  const deck = fullDeck();
  assert.equal(deck.length, 54);
  assert.equal(new Set(deck.map((card) => card.id)).size, 54);
  assert.equal(deck.length - 17 * 3, 3);
});
