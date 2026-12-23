import assert from "node:assert/strict";
import { test } from "node:test";
import { settle } from "./scoring.ts";

test("a plain 1-point win pays the landlord 2", () => {
  const result = settle({ bid: 1, bombs: 0, rockets: 0, spring: false, landlordWins: true });
  assert.equal(result.landlord, 2);
  assert.deepEqual(result.peasants, [-1, -1]);
});

test("each bomb, rocket and spring doubles the stake", () => {
  const result = settle({ bid: 3, bombs: 1, rockets: 1, spring: true, landlordWins: true });
  assert.equal(result.doublings, 3);
  assert.equal(result.multiplier, 8);
  assert.equal(result.perPeasant, 24);
  assert.equal(result.landlord, 48);
});

test("when the peasants win, the landlord pays both", () => {
  const result = settle({ bid: 2, bombs: 1, rockets: 0, spring: false, landlordWins: false });
  assert.equal(result.landlord, -8);
  assert.deepEqual(result.peasants, [4, 4]);
});

test("the table's points always add up to zero", () => {
  const result = settle({ bid: 3, bombs: 2, rockets: 0, spring: false, landlordWins: false });
  assert.equal(result.landlord + result.peasants[0] + result.peasants[1], 0);
});
