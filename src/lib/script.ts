import {
  applyBid,
  applyPlay,
  type BidAction,
  type Card as EngineCard,
  type Combo,
  createGame,
  type GameState,
  type PlayAction,
  type Seat as EngineSeat,
  type SeatAction,
} from "../engine/index.ts";
import { byRank, type Card, hand } from "./cards.ts";
import { classify, toEngineCard } from "./combos.ts";
import type { Settlement } from "./scoring.ts";

/** You sit south. Play goes south, then east, then west. */
export type Seat = "south" | "east" | "west";
export const SEATS: Seat[] = ["south", "east", "west"];

export type Bid = BidAction["type"];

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
  actions: Partial<Record<Seat, Action>>;
  /** Points each farmer stands to win or lose right now. Nothing is at stake until someone is the landlord. */
  stake: number;
  /** How many times the stake has doubled from 1. */
  doublings: number;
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
const DECK = [...Object.values(DEALT), KITTY].flatMap((codes) => codes.split(" ")).map((code) => ({ code, card: hand(code, "lesson")[0] }));
const CARD_BY_CODE = new Map(DECK.map(({ code, card }) => [code, card]));
const ENGINE_ID_BY_CARD = new Map(DECK.map(({ card }, index) => [card.id, index]));

export const cardsFor = (codes: string) => codes.split(" ").map((code) => CARD_BY_CODE.get(code) as Card);

const toEngine = (cards: Card[]) => cards.map((card) => toEngineCard(card, ENGINE_ID_BY_CARD.get(card.id) as number));
const fromEngine = (cards: EngineCard[]) => cards.map((card) => DECK[card.id].card);

export const KITTY_CARDS = cardsFor(KITTY);

/** The lesson hand, one beat per step. Each beat applies its events on top of the last. */
export const BEATS: ScriptEvent[][] = [
  [],
  [
    { type: "bid", seat: "east", bid: "call" },
    { type: "bid", seat: "west", bid: "pass_grab" },
    { type: "bid", seat: "south", bid: "grab" },
    { type: "bid", seat: "east", bid: "pass_grab" },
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

/** The hand as the game's own engine plays it, plus the two moments the lesson holds back for a beat of their own. */
type Lesson = { game: GameState; kittyShown: boolean; settled: boolean };

const engineSeat = (seat: Seat) => SEATS.indexOf(seat) as EngineSeat;

const START: Lesson = {
  game: {
    ...createGame(1, engineSeat("east")),
    hands: SEATS.map((seat) => toEngine(cardsFor(DEALT[seat]))),
    kitty: toEngine(KITTY_CARDS),
  },
  kittyShown: false,
  settled: false,
};

function playOf(codes: string): PlayAction {
  const cards = cardsFor(codes);
  return { type: "play", combo: { ...(classify(cards) as Combo), cards: toEngine(cards) } };
}

/** The engine throws on anything illegal or out of turn, so a lesson that breaks the rules can't be shown. */
function applyEvent(lesson: Lesson, event: ScriptEvent): Lesson {
  const { game } = lesson;
  switch (event.type) {
    case "bid":
      return { ...lesson, game: applyBid(game, engineSeat(event.seat), { type: event.bid }) };
    case "kitty":
      return { ...lesson, kittyShown: true };
    case "play":
      return { ...lesson, game: applyPlay(game, engineSeat(event.seat), playOf(event.cards)) };
    case "pass":
      return { ...lesson, game: applyPlay(game, engineSeat(event.seat), { type: "pass" }) };
    case "settle":
      return { ...lesson, settled: true };
  }
}

const isPlayAction = (action: SeatAction | null): action is PlayAction => action?.type === "play" || action?.type === "pass";

function shownAction(action: SeatAction | null): Action | undefined {
  if (!isPlayAction(action)) return undefined;
  return action.type === "pass" ? { kind: "pass" } : { kind: "play", cards: fromEngine(action.combo.cards), combo: action.combo };
}

function shownBid(action: SeatAction | null): Bid | undefined {
  return action && !isPlayAction(action) ? (action.type as Bid) : undefined;
}

const bySeat = <T>(valueFor: (seat: EngineSeat) => T) =>
  Object.fromEntries(SEATS.map((seat) => [seat, valueFor(engineSeat(seat))])) as Record<Seat, T>;

const seatName = (seat: EngineSeat | null) => (seat === null ? null : SEATS[seat]);

function settlementOf({ scores }: GameState): Settlement {
  const [south, east, west] = scores;
  return { perFarmer: Math.abs(east), landlord: south, farmers: [east, west] };
}

/** What the table shows. The engine hands over the kitty at once, so it stays out of the hand until it turns over. */
function tableFor({ game, kittyShown, settled }: Lesson): TableState {
  const kitty = new Set(kittyShown ? [] : KITTY_CARDS);
  const { landlord } = game.bid;
  return {
    hands: bySeat((seat) => fromEngine(game.hands[seat]).filter((card) => !kitty.has(card)).sort(byRank)),
    kitty: KITTY_CARDS,
    kittyShown,
    landlord: seatName(landlord),
    bids: kittyShown ? {} : bySeat((seat) => shownBid(game.seatActions[seat])),
    actions: bySeat((seat) => shownAction(game.seatActions[seat])),
    stake: landlord === null ? 0 : game.multiplier,
    doublings: Math.log2(game.multiplier),
    winner: seatName(game.winner),
    settlement: settled ? settlementOf(game) : null,
  };
}

/** The table after every beat, worked out once. */
export const STATES: TableState[] = BEATS.reduce<Lesson[]>((lessons, events) => {
  const before = lessons.at(-1) ?? START;
  return [...lessons, events.reduce(applyEvent, before)];
}, []).map(tableFor);
