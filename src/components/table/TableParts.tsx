"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCopy } from "@/i18n/LocaleProvider";
import type { Card } from "@/lib/cards";
import { type Action, type Bid, type Seat, stakeAt, type TableState } from "@/lib/script";
import { CardBack } from "../CardBack";
import { LandlordMark } from "../LandlordMark";
import { type CardSize, PlayingCard } from "../PlayingCard";
import { RollingNumber } from "../RollingNumber";

export const MOVE = { type: "spring", duration: 0.5, bounce: 0 } as const;

const FROM_SEAT: Record<Seat, { x: number; y: number }> = { south: { x: 0, y: 40 }, east: { x: 60, y: -10 }, west: { x: -60, y: -10 } };

/** Who a seat is this hand, spelled out in words so the role never rests on color alone. */
function RoleTag({ seat, landlord }: { seat: Seat; landlord: Seat | null }) {
  const { hand } = useCopy();
  if (!landlord) return null;
  const isLandlord = seat === landlord;
  return (
    <span className={`text-caption font-medium ${isLandlord ? "text-landlord" : "text-peasant"}`}>
      {isLandlord ? hand.landlord : hand.peasant}
    </span>
  );
}

function BidChip({ bid }: { bid: Bid | undefined }) {
  const { hand } = useCopy();
  return (
    <AnimatePresence>
      {bid !== undefined && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className={`rounded-full px-2.5 py-0.5 text-caption font-semibold ${
            bid === "pass" ? "bg-surface-raised text-text-muted" : "bg-accent text-on-accent"
          }`}
        >
          {bid === "pass" ? hand.pass : hand.bid(bid)}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/** A peasant seat: name, role, bid and a stack of backs with the count of cards still held. */
export function OpponentSeat({ seat, state }: { seat: Seat; state: TableState }) {
  const { hand } = useCopy();
  const count = state.hands[seat].length;
  return (
    <div className="flex w-16 flex-col items-center gap-2 text-center sm:w-28">
      <span className="flex items-center gap-1.5 text-small font-semibold text-text">
        {state.landlord === seat && <LandlordMark characters="主" size={20} />}
        {hand.seat(seat)}
      </span>
      <RoleTag seat={seat} landlord={state.landlord} />
      <span className="relative block h-20 w-14 sm:h-26 sm:w-18" aria-hidden="true">
        {count > 0 && <CardBack className="absolute inset-0 translate-x-1 -translate-y-1 rotate-3 opacity-70" />}
        {count > 0 && <CardBack className="absolute inset-0" />}
        {count === 0 && <span className="absolute inset-0 rounded-card shadow-ring" />}
      </span>
      <span className="numeric text-caption text-text-muted">{hand.cardsLeft(count)}</span>
      <BidChip bid={state.bids[seat]} />
    </div>
  );
}

function CardRow({ cards, size, tossFrom }: { cards: Card[]; size: CardSize; tossFrom?: Seat }) {
  return (
    <div className="flex" aria-hidden="true">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          layoutId={tossFrom === "south" ? card.id : undefined}
          initial={tossFrom && tossFrom !== "south" ? { opacity: 0, ...FROM_SEAT[tossFrom] } : false}
          animate={{ opacity: 1, x: 0, y: 0, rotate: (index - (cards.length - 1) / 2) * 1.5 }}
          transition={{ ...MOVE, delay: index * 0.02 }}
          className="-ml-6 first:ml-0 sm:-ml-7"
        >
          <PlayingCard card={card} size={size} />
        </motion.div>
      ))}
    </div>
  );
}

const PLAY_ALIGN: Record<Seat, string> = { west: "justify-self-start", east: "justify-self-end", south: "justify-self-center" };

/** What a seat did this trick: the cards it played, named, or a pass. */
export function SeatAction({ seat, action }: { seat: Seat; action: Action | undefined }) {
  const { hand, cards } = useCopy();
  return (
    <div className={`flex min-h-20 flex-col items-center gap-1.5 sm:min-h-28 ${PLAY_ALIGN[seat]}`}>
      <AnimatePresence mode="popLayout">
        {action?.kind === "play" && (
          <motion.div
            key={action.cards.map((card) => card.id).join()}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="flex flex-col items-center gap-1.5"
          >
            <CardRow cards={action.cards} size="sm" tossFrom={seat} />
            <span className="rounded-full bg-page/70 px-2.5 py-0.5 text-caption text-text">
              {hand.played(seat, cards.combo(action.combo))}
            </span>
          </motion.div>
        )}
        {action?.kind === "pass" && (
          <motion.span
            key="pass"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="mt-6 rounded-full bg-page/60 px-3 py-1 text-small text-text-muted"
          >
            {hand.passed(seat)}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The kitty in the middle of the table: three backs until the landlord turns them up. */
export function KittyCards({ state }: { state: TableState }) {
  const { hand, cards } = useCopy();
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-caption text-text-muted">{hand.kitty}</span>
      <div className="flex gap-1.5 [perspective:600px]" role="img" aria-label={state.kittyShown ? `${hand.kitty}: ${cards.list(state.kitty)}` : hand.kitty}>
        {state.kitty.map((card, index) => (
          <motion.span
            key={card.id}
            animate={{ rotateY: state.kittyShown ? 0 : 180 }}
            transition={{ ...MOVE, delay: index * 0.08 }}
            className="relative block h-13 w-9 [transform-style:preserve-3d] sm:h-17 sm:w-12"
            aria-hidden="true"
          >
            <span className="absolute inset-0 [backface-visibility:hidden]">
              <PlayingCard card={card} size="sm" kitty />
            </span>
            <span className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <CardBack className="size-full" />
            </span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function StakeBox({ state }: { state: TableState }) {
  const { hand } = useCopy();
  const stake = stakeAt(state);
  const doublings = state.bombs + state.rockets;
  return (
    <div className="flex min-w-24 flex-col items-start rounded-control bg-page/55 px-3 py-2 shadow-ring">
      <span className="text-caption text-text-muted">{hand.stake}</span>
      <span className="font-display text-heading leading-none font-bold text-accent-text">
        {state.bid ? <RollingNumber value={stake} decimals={0} /> : "–"}
      </span>
      <span className="mt-1 text-caption text-text-muted">
        {state.bid ? hand.stakeDetail(state.bid, doublings) : hand.stakeWaiting}
      </span>
    </div>
  );
}

/**
 * Your 20 cards: one row on wide screens, two rows of ten on narrow ones. Every card but the last sits in a
 * slot that shrinks to fit, so the overlap tightens instead of the hand spilling past the cloth.
 * Kitty cards keep a wheat ring.
 */
export function YourHand({ state, wide }: { state: TableState; wide: boolean }) {
  const { hand, cards } = useCopy();
  const held = state.hands.south;
  const kittyIds = new Set(state.kittyShown ? state.kitty.map((card) => card.id) : []);
  const rows = wide || held.length <= 10 ? [held] : [held.slice(0, 10), held.slice(10)];
  return (
    <div role="img" aria-label={`${hand.yourHand}: ${cards.list(held)}`} className="flex w-full flex-col items-center gap-1">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex w-full justify-center px-1" aria-hidden="true">
          {row.map((card) => (
            <motion.div
              key={card.id}
              layoutId={card.id}
              transition={MOVE}
              className="max-w-6 min-w-0 flex-1 last:max-w-none last:flex-none sm:max-w-9"
            >
              <PlayingCard card={card} size={wide ? "md" : "sm"} kitty={kittyIds.has(card.id)} />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Settlement({ state }: { state: TableState }) {
  const { hand, stakes } = useCopy();
  const result = state.settlement;
  if (!result) return null;
  const rows = [
    { label: hand.settlement.landlord, points: result.landlord },
    { label: hand.settlement.east, points: result.peasants[0] },
    { label: hand.settlement.west, points: result.peasants[1] },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={MOVE}
      className="theme-deed deed-rules absolute inset-x-4 top-1/2 z-10 mx-auto max-w-xs -translate-y-1/2 rounded-panel p-5 shadow-card-lifted"
    >
      <p className="font-display text-lead font-bold">{hand.settlementTitle}</p>
      <dl className="mt-3 flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4">
            <dt className="text-small text-text-muted">{row.label}</dt>
            <dd className={`numeric text-lead font-semibold ${row.points > 0 ? "text-accent-text" : "text-text"}`}>
              {stakes.points(row.points)}
            </dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}
