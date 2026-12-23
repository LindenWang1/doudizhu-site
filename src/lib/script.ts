import { byRank, type Card, hand } from "./cards.ts";
import { classify, type Combo } from "./combos.ts";
import { settle, type Settlement } from "./scoring.ts";

/** You sit south. Play goes south, then east, then west. */
export type Seat = "south" | "east" | "west";
export const SEATS: Seat[] = ["south", "east", "west"];

export type Bid = 1 | 2 | 3 | "pass";

export type ScriptEvent =
  | { type: "bid"; seat: Seat; bid: Bid }
  | { type: "kitty" }
  | { type: "play"; seat: Seat; cards: string }
  /** `saving` marks a pass made by choice, holding back a card that could have answered. */
  | { type: "pass"; seat: Seat; saving?: true }
  | { type: "settle" };

export type Action = { kind: "play"; cards: Card[]; combo: Combo } | { kind: "pass" };

export type TableState = {
  hands: Record<Seat, Card[]>;
  kitty: Card[];
  kittyShown: boolean;
  landlord: Seat | null;
  bids: Partial<Record<Seat, Bid>>;
  bid: 1 | 2 | 3 | null;
  actions: Partial<Record<Seat, Action>>;
  passesInRow: number;
  bombs: number;
  rockets: number;
  winner: Seat | null;
  settlement: Settlement | null;
};

const DEALT: Record<Seat, string> = {
  south: "3s 5s 5h 5c 6s 6h 6d 7s 7h 7c 8s 9s Ts Js Qs Ks 2s",
  east: "3h 3c 3d 4s 4h 4d 8h 8c 9h 9c Th Jh Qh Kh Ah SJ BJ",
  west: "5d 6c 8d 9d Tc Td Jc Jd Qc Qd Kc Kd As Ac Ad 2c 2d",
};
const KITTY = "7d 2h 4c";

/** Every card in the lesson, keyed by code, so the same card keeps the same id wherever it travels. */
const CARD_BY_CODE = new Map<string, Card>(
  [...Object.values(DEALT), KITTY].flatMap((codes) => codes.split(" ").map((code) => [code, hand(code, "lesson")[0]] as const)),
);

export const cardsFor = (codes: string) => codes.split(" ").map((code) => CARD_BY_CODE.get(code) as Card);

export const KITTY_CARDS = cardsFor(KITTY);

/** The lesson hand, one beat per step. Each beat applies its events on top of the last. */
export const BEATS: ScriptEvent[][] = [
  [],
  [
    { type: "bid", seat: "east", bid: 1 },
    { type: "bid", seat: "west", bid: "pass" },
    { type: "bid", seat: "south", bid: 2 },
  ],
  [{ type: "kitty" }],
  [
    { type: "play", seat: "south", cards: "5s 5h 5c 6s 6h 6d 3s 4c" },
    { type: "pass", seat: "east", saving: true },
    { type: "pass", seat: "west" },
  ],
  [
    { type: "play", seat: "south", cards: "9s Ts Js Qs Ks" },
    { type: "play", seat: "east", cards: "Th Jh Qh Kh Ah" },
    { type: "pass", seat: "west" },
  ],
  [
    { type: "play", seat: "south", cards: "7s 7h 7c 7d" },
    { type: "pass", seat: "east", saving: true },
    { type: "pass", seat: "west" },
  ],
  [{ type: "play", seat: "south", cards: "2s 2h" }],
  [
    { type: "play", seat: "east", cards: "SJ BJ" },
    { type: "pass", seat: "west" },
    { type: "pass", seat: "south" },
  ],
  [{ type: "play", seat: "east", cards: "3h 3c 3d 4s 4h 4d 8h 8c 9h 9c" }],
  [{ type: "settle" }],
];

export const initialState = (): TableState => ({
  hands: { south: cardsFor(DEALT.south), east: cardsFor(DEALT.east), west: cardsFor(DEALT.west) },
  kitty: KITTY_CARDS,
  kittyShown: false,
  landlord: null,
  bids: {},
  bid: null,
  actions: {},
  passesInRow: 0,
  bombs: 0,
  rockets: 0,
  winner: null,
  settlement: null,
});

function applyBid(state: TableState, seat: Seat, bid: Bid): TableState {
  const raises = bid !== "pass" && (state.bid === null || bid > state.bid);
  return {
    ...state,
    bids: { ...state.bids, [seat]: bid },
    bid: raises ? bid : state.bid,
    landlord: raises ? seat : state.landlord,
  };
}

function applyKitty(state: TableState): TableState {
  const landlord = state.landlord as Seat;
  const hands = { ...state.hands, [landlord]: [...state.hands[landlord], ...state.kitty].sort(byRank) };
  return { ...state, hands, kittyShown: true, bids: {} };
}

function applyPlay(state: TableState, seat: Seat, codes: string): TableState {
  const cards = cardsFor(codes);
  const combo = classify(cards) as Combo;
  const ids = new Set(cards.map((card) => card.id));
  const left = state.hands[seat].filter((card) => !ids.has(card.id));
  const newTrick = state.passesInRow >= 2 || Object.keys(state.actions).length === 0;
  return {
    ...state,
    hands: { ...state.hands, [seat]: left },
    actions: { ...(newTrick ? {} : state.actions), [seat]: { kind: "play", cards, combo } },
    passesInRow: 0,
    bombs: state.bombs + (combo.kind === "bomb" ? 1 : 0),
    rockets: state.rockets + (combo.kind === "rocket" ? 1 : 0),
    winner: left.length === 0 ? seat : state.winner,
  };
}

function applySettle(state: TableState): TableState {
  const settlement = settle({
    bid: state.bid ?? 1,
    bombs: state.bombs,
    rockets: state.rockets,
    spring: false,
    landlordWins: state.winner === state.landlord,
  });
  return { ...state, settlement };
}

function applyEvent(state: TableState, event: ScriptEvent): TableState {
  switch (event.type) {
    case "bid":
      return applyBid(state, event.seat, event.bid);
    case "kitty":
      return applyKitty(state);
    case "play":
      return applyPlay(state, event.seat, event.cards);
    case "pass":
      return { ...state, actions: { ...state.actions, [event.seat]: { kind: "pass" } }, passesInRow: state.passesInRow + 1 };
    case "settle":
      return applySettle(state);
  }
}

/** The table after every beat, worked out once. */
export const STATES: TableState[] = BEATS.reduce<TableState[]>((states, events) => {
  const before = states.length === 0 ? initialState() : states[states.length - 1];
  return [...states, events.reduce(applyEvent, before)];
}, []);

/** Points each peasant stands to win or lose right now: the bid, doubled once for every bomb and rocket so far. */
export const stakeAt = (state: TableState) => (state.bid ?? 0) * 2 ** (state.bombs + state.rockets);
