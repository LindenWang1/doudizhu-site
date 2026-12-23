import assert from "node:assert/strict";
import { test } from "node:test";
import { beats, classify } from "./combos.ts";
import { SPOTS } from "./puzzles.ts";

SPOTS.forEach((spot, index) => {
  test(`spot ${index + 1}: the hint is legal and beats the table`, () => {
    const play = classify(spot.hand.filter((card) => spot.hint.includes(card.id)));
    const table = classify(spot.table);
    assert.ok(play && table);
    assert.ok(beats(play, table));
  });
});
