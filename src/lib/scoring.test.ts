import assert from "node:assert/strict";
import { test } from "node:test";
import { settle } from "./scoring.ts";

const PLAIN = { grabs: 0, bombs: 0, rockets: 0, spring: false, landlordWins: true };

test("a plain win pays the landlord 2", () => {
  const result = settle(PLAIN);
  assert.equal(result.landlord, 2);
  assert.deepEqual(result.farmers, [-1, -1]);
});

test("each grab, bomb, rocket and spring doubles the stake", () => {
  const result = settle({ grabs: 2, bombs: 1, rockets: 1, spring: true, landlordWins: true });
  assert.equal(result.perFarmer, 32);
  assert.equal(result.landlord, 64);
});

test("when the farmers win, the landlord pays both", () => {
  const result = settle({ ...PLAIN, grabs: 1, bombs: 1, landlordWins: false });
  assert.equal(result.landlord, -8);
  assert.deepEqual(result.farmers, [4, 4]);
});

test("the table's points always add up to zero", () => {
  const result = settle({ ...PLAIN, bombs: 2, landlordWins: false });
  assert.equal(result.landlord + result.farmers[0] + result.farmers[1], 0);
});
