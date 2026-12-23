"use client";

import { motion } from "motion/react";
import type { Card } from "@/lib/cards";
import { type CardSize, PlayingCard } from "./PlayingCard";

const STEPS: Record<CardSize, string> = {
  sm: "max-w-5 sm:max-w-7",
  md: "max-w-7 sm:max-w-9",
  lg: "max-w-9 sm:max-w-12",
  stage: "max-w-10",
};

/**
 * A row of overlapping cards. Every card but the last sits in a slot that shrinks to fit,
 * so a long run tightens its overlap instead of spilling out of its box.
 */
export function CardSpread({ cards, size = "md", className = "" }: { cards: Card[]; size?: CardSize; className?: string }) {
  return (
    <div className={`flex w-full justify-center ${className}`}>
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0, delay: index * 0.03 }}
          className={`min-w-0 flex-1 last:max-w-none last:flex-none ${STEPS[size]}`}
        >
          <PlayingCard card={card} size={size} />
        </motion.div>
      ))}
    </div>
  );
}
