import assert from "node:assert/strict";
import { test } from "node:test";
import { hand } from "./cards.ts";
import { classify } from "./combos.ts";
import { RANK_ORDER, SHAPES } from "./shapes.ts";

for (const shape of SHAPES) {
  test(`every ${shape.id} example is the shape its tab claims`, () => {
    for (const codes of shape.examples) {
      const combo = classify(hand(codes));
      assert.ok(combo, `${codes} should be a combination`);
      assert.ok(shape.kinds.includes(combo.kind), `${codes} is a ${combo.kind}, not ${shape.kinds.join(" or ")}`);
    }
  });
}

test("the order strip runs strictly upward through all 15 ranks", () => {
  const ranks = hand(RANK_ORDER).map((card) => card.rank);
  assert.equal(ranks.length, 15);
  ranks.slice(1).forEach((rank, index) => assert.ok(rank > ranks[index]));
});
