"use client";

import { CourtFigure, courtOf } from "./art/CourtFigure";
import { useCopy } from "@/i18n/LocaleProvider";
import { BIG_JOKER, type Card, isJoker, isRed, rankLabel, suitGlyph } from "@/lib/cards";

export type CardSize = "sm" | "md" | "lg" | "stage";

const SIZES: Record<CardSize, { box: string; rank: string; pip: string }> = {
  sm: { box: "w-9 h-13 sm:w-12 sm:h-17", rank: "text-small", pip: "text-base sm:text-xl" },
  md: { box: "w-14 h-20 sm:w-18 sm:h-26", rank: "text-small sm:text-body", pip: "text-2xl sm:text-3xl" },
  stage: { box: "w-21 h-30", rank: "text-lead", pip: "text-4xl" },
  lg: { box: "w-20 h-29 sm:w-28 sm:h-40", rank: "text-body sm:text-lead", pip: "text-4xl sm:text-5xl" },
};

type PlayingCardProps = {
  card: Card;
  size?: CardSize;
  /** Rings the card in wheat, for the three kitty cards the landlord picks up. */
  kitty?: boolean;
  className?: string;
};

function JokerFace({ card, size }: { card: Card; size: CardSize }) {
  const { cards } = useCopy();
  const big = card.rank === BIG_JOKER;
  return (
    <>
      <span className={`font-display font-bold ${SIZES[size].rank}`} aria-hidden="true">
        ★
      </span>
      <span className={`absolute inset-0 grid place-items-center font-brush ${SIZES[size].pip}`} aria-hidden="true">
        {big ? "大" : "小"}
      </span>
      {(size === "lg" || size === "stage") && (
        <span className="absolute right-1.5 bottom-1 text-caption font-medium" aria-hidden="true">
          {cards.joker}
        </span>
      )}
    </>
  );
}

function NumberFace({ card, size }: { card: Card; size: CardSize }) {
  return (
    <>
      <span className={`flex flex-col items-center leading-none font-display font-bold ${SIZES[size].rank}`} aria-hidden="true">
        {rankLabel(card.rank)}
        <span className="mt-0.5 text-[0.85em]">{suitGlyph(card.suit)}</span>
      </span>
      {!courtOf(card.rank) && (
        <span className={`absolute right-2 bottom-1.5 ${SIZES[size].pip}`} aria-hidden="true">
          {suitGlyph(card.suit)}
        </span>
      )}
    </>
  );
}

/** The papercut general, empress or emperor. Jokers keep their brushed character here. */
function Picture({ card }: { card: Card }) {
  const court = isJoker(card) ? undefined : courtOf(card.rank);
  return court ? <CourtFigure court={court} className="absolute right-[3%] bottom-[2%] h-[62%] w-[68%]" /> : null;
}

/** A static card face. Interactive wrappers (buttons) supply their own accessible name. */
export function PlayingCard({ card, size = "md", kitty = false, className = "" }: PlayingCardProps) {
  const { cards } = useCopy();
  const ink = isRed(card) ? "text-card-red" : "text-card-ink";
  return (
    <span
      role="img"
      aria-label={cards.name(card)}
      className={`relative inline-flex shrink-0 flex-col items-start rounded-card bg-card-face p-1.5 [font-stretch:100%] ${ink} ${SIZES[size].box} ${
        kitty ? "shadow-landlord" : "shadow-card"
      } ${className}`}
    >
      <Picture card={card} />
      {isJoker(card) ? <JokerFace card={card} size={size} /> : <NumberFace card={card} size={size} />}
    </span>
  );
}
