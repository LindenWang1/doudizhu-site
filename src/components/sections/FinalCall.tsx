"use client";

import { useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { GAME, playUrlIn } from "@/lib/game";
import { KITTY_CARDS } from "@/lib/script";
import { CardBack } from "../CardBack";
import { Magnetic } from "../Magnetic";
import { PlayingCard } from "../PlayingCard";
import { LinkButton } from "../ui/Button";
import { WheatField } from "../WheatField";
import { motion } from "motion/react";

/** The kitty again, face down where the page began. A hover turns it over. */
function ClosingKitty() {
  const [shown, setShown] = useState(false);
  return (
    <div
      aria-hidden="true"
      onPointerEnter={() => setShown(true)}
      onPointerLeave={() => setShown(false)}
      className="flex [perspective:900px]"
    >
      {KITTY_CARDS.map((card, index) => (
        <motion.span
          key={card.id}
          animate={{ rotateY: shown ? 0 : 180, rotate: (index - 1) * 8, y: index === 1 ? 0 : 8 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.15, delay: index * 0.06 }}
          className="relative -mx-2 block h-20 w-14 [transform-style:preserve-3d] sm:h-26 sm:w-18"
        >
          <span className="absolute inset-0 [backface-visibility:hidden]">
            <PlayingCard card={card} size="md" kitty />
          </span>
          <span className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <CardBack className="size-full" />
          </span>
        </motion.span>
      ))}
    </div>
  );
}

export function FinalCall() {
  const { final, paths, locale } = useCopy();
  return (
    <section aria-labelledby="final-heading" className="night relative isolate overflow-hidden px-5 pt-28 pb-40 sm:px-8 md:pt-36 md:pb-56">
      <WheatField className="wheat-fade absolute inset-x-0 bottom-0 -z-10 h-48 w-full sm:h-64" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <ClosingKitty />
        <h2 id="final-heading" className="mt-12 text-title font-bold">
          {final.title}
        </h2>
        <p className="prose-measure mt-5 text-lead text-text-muted">{GAME.released ? final.live : final.upcoming}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <LinkButton href={GAME.released ? playUrlIn(locale) : paths.rules} variant="primary" size="lg">
              {GAME.released ? final.play : final.rules}
            </LinkButton>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { final } = useCopy();
  return (
    <footer className="px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-small text-text-faint">
        <p>{final.credit}</p>
        <p>{final.sources}</p>
      </div>
    </footer>
  );
}
