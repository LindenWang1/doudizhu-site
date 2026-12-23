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
  ["Qs Qh Qc", "trio"],
  ["Qs Qh Qc 4d", "trioSingle"],
  ["Qs Qh Qc 4d 4s", "trioPair"],
  ["3s 4h 5c 6d 7s", "chain"],
  ["9s Th Jc Qd Ks Ah", "chain"],
  ["5s 5h 6c 6d 7s 7h", "pairChain"],
  ["8s 8h 8c 9s 9h 9c", "airplane"],
  ["8s 8h 8c 9s 9h 9c 3d 4d", "airplaneSingles"],
  ["8s 8h 8c 9s 9h 9c 3d 3s Kd Ks", "airplanePairs"],
  ["Js Jh Jc Jd 3s 5h", "fourTwoSingles"],
  ["Js Jh Jc Jd 3s 3h 5h 5d", "fourTwoPairs"],
  ["6s 6h 6c 6d", "bomb"],
  ["SJ BJ", "rocket"],
];

for (const [codes, kind] of SHAPES) {
  test(`${codes} is a ${kind}`, () => assert.equal(kindOf(codes), kind));
}

const NOT_COMBOS = [
  ["a chain through the 2", "Ts Jh Qc Kd As 2h"],
  ["a four-card chain", "3s 4h 5c 6d"],
  ["two pairs in a row", "5s 5h 6c 6d"],
  ["an airplane through the 2", "As Ah Ac 2s 2h 2c"],
  ["a trio with both jokers as wings", "8s 8h 8c 9s 9h 9c SJ BJ"],
  ["a pair that isn't one", "4s 5s"],
];

for (const [label, codes] of NOT_COMBOS) {
  test(`${label} is not a combination`, () => assert.equal(kindOf(codes), null));
}

test("a higher pair beats a lower pair", () => assert.ok(beats(play("Ks Kd"), play("9s 9d"))));
test("a 2 beats an Ace", () => assert.ok(beats(play("2c"), play("As"))));
test("a chain must match length", () => assert.ok(!beats(play("4s 5h 6c 7d 8s 9h"), play("3s 4h 5c 6d 7s"))));
test("a higher chain of the same length wins", () => assert.ok(beats(play("4s 5h 6c 7d 8s"), play("3s 4h 5c 6d 7s"))));
test("any bomb beats a 2", () => assert.ok(beats(play("3s 3h 3c 3d"), play("2s"))));
test("a higher bomb beats a lower bomb", () => assert.ok(beats(play("4s 4h 4c 4d"), play("3s 3h 3c 3d"))));
test("the rocket beats the best bomb", () => assert.ok(beats(play("SJ BJ"), play("2s 2h 2c 2d"))));
test("nothing beats the rocket", () => assert.ok(!beats(play("2s 2h 2c 2d"), play("SJ BJ"))));
test("a trio with a single is ranked by its trio", () =>
  assert.ok(beats(play("Ts Th Tc 3d"), play("9s 9h 9c Ad"))));
test("different shapes never beat each other", () => assert.ok(!beats(play("Ks Kd"), play("3s"))));

test("the deck has 54 cards with 17 for each player and 3 left over", () => {
  const deck = fullDeck();
  assert.equal(deck.length, 54);
  assert.equal(new Set(deck.map((card) => card.id)).size, 54);
  assert.equal(deck.length - 17 * 3, 3);
});
