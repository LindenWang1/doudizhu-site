import assert from "node:assert/strict";
import { test } from "node:test";
import type { Card } from "./cards.ts";
import { beats, classify, type Combo } from "./combos.ts";
import { settle } from "./scoring.ts";
import { BEATS, cardsFor, type ScriptEvent, SEATS, type Seat, STATES } from "./script.ts";

const everyCard = (state = STATES[0]) => [...SEATS.flatMap((seat) => state.hands[seat]), ...state.kitty];

test("the deal uses all 54 cards exactly once, 17 each and 3 in the kitty", () => {
  const start = STATES[0];
  const ids = everyCard(start).map((card) => card.id);
  assert.equal(ids.length, 54);
  assert.equal(new Set(ids).size, 54);
  SEATS.forEach((seat) => assert.equal(start.hands[seat].length, 17));
  assert.equal(start.kitty.length, 3);
});

/** Every non-empty subset of a hand, for checking that a pass really had no answer. */
function* subsets(cards: Card[]): Generator<Card[]> {
  for (let mask = 1; mask < 2 ** cards.length; mask += 1) yield cards.filter((_, index) => mask & (2 ** index));
}

const BOMB_SIZE = 4;
const ROCKET_SIZE = 2;

const canBeat = (cards: Card[], table: Combo) => {
  const sizesThatCouldBeat = [table.cards.length, BOMB_SIZE, ROCKET_SIZE];
  for (const subset of subsets(cards)) {
    if (!sizesThatCouldBeat.includes(subset.length)) continue;
    const combo = classify(subset);
    if (combo && beats(combo, table)) return true;
  }
  return false;
};

type Walk = { hands: Record<Seat, Card[]>; toBeat: Combo | null; passes: number };

function walkPlay(walk: Walk, event: Extract<ScriptEvent, { type: "play" }>) {
  const cards = cardsFor(event.cards);
  const combo = classify(cards);
  assert.ok(combo, `${event.cards} should be a combination`);
  const ids = new Set(walk.hands[event.seat].map((card) => card.id));
  assert.ok(cards.every((card) => ids.has(card.id)), `${event.seat} should hold ${event.cards}`);
  const leading = walk.toBeat === null || walk.passes >= 2;
  if (!leading) assert.ok(beats(combo, walk.toBeat as Combo), `${event.cards} should beat the table`);
  walk.hands[event.seat] = walk.hands[event.seat].filter((card) => !cards.includes(card));
  walk.toBeat = combo;
  walk.passes = 0;
}

function walkPass(walk: Walk, event: Extract<ScriptEvent, { type: "pass" }>) {
  assert.ok(walk.toBeat, "nobody passes on a lead");
  const couldBeat = canBeat(walk.hands[event.seat], walk.toBeat);
  assert.equal(couldBeat, event.saving === true, `${event.seat}'s pass should ${event.saving ? "be a choice" : "be forced"}`);
  walk.passes += 1;
}

test("every play is legal and beats the table, and every forced pass had no answer", () => {
  const start = STATES[0];
  const walk: Walk = { hands: { ...start.hands, south: [...start.hands.south, ...start.kitty] }, toBeat: null, passes: 0 };
  for (const event of BEATS.flat()) {
    if (event.type === "play") walkPlay(walk, event);
    if (event.type === "pass") walkPass(walk, event);
  }
});

test("one grab makes south the landlord with 2 points at stake", () => {
  assert.equal(STATES[1].landlord, "south");
  assert.deepEqual(STATES[1].bids, { south: "grab", east: "pass_grab", west: "pass_grab" });
  assert.equal(STATES[1].stake, 2);
  assert.equal(STATES[1].hands.south.length, 17);
  assert.equal(STATES[2].hands.south.length, 20);
});

test("the lesson shows the airplane, straight, bomb, pair, rocket and winged airplane it narrates", () => {
  const kinds = BEATS.flat()
    .filter((event) => event.type === "play")
    .map((event) => classify(cardsFor(event.cards))?.kind);
  assert.deepEqual(kinds, ["airplane_singles", "straight", "straight", "bomb", "pair", "rocket", "airplane_pairs"]);
});

test("south is left one card short, and east goes out", () => {
  const last = STATES[STATES.length - 1];
  assert.equal(last.hands.south.length, 1);
  assert.equal(last.hands.east.length, 0);
  assert.equal(last.hands.west.length, 17);
  assert.equal(last.winner, "east");
});

test("the stake climbs 2, 4, 8 and settles at minus 16 for the landlord", () => {
  assert.deepEqual(STATES.map((state) => state.stake), [0, 2, 2, 2, 2, 4, 4, 8, 8, 8]);
  const settlement = STATES[STATES.length - 1].settlement;
  assert.ok(settlement);
  assert.equal(settlement.landlord, -16);
  assert.deepEqual(settlement, settle({ grabs: 1, bombs: 1, rockets: 1, spring: false, landlordWins: false }));
});

test("no card is created or lost at any beat", () => {
  for (const state of STATES) {
    const played = Object.values(state.actions).flatMap((action) => (action?.kind === "play" ? action.cards : []));
    const inHands = SEATS.flatMap((seat) => state.hands[seat]);
    assert.ok(new Set([...inHands, ...played]).size === inHands.length + played.length);
    assert.ok(inHands.length + played.length <= 54);
  }
});
