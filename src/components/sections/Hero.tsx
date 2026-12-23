"use client";

import { ArrowDownIcon } from "@phosphor-icons/react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { type PointerEvent, useState } from "react";
import { HanText } from "@/i18n/HanText";
import { useCopy } from "@/i18n/LocaleProvider";
import { primaryAction } from "@/lib/game";
import { KITTY_CARDS } from "@/lib/script";
import { CardBack } from "../CardBack";
import { LandlordMark } from "../LandlordMark";
import { Magnetic } from "../Magnetic";
import { PlayingCard } from "../PlayingCard";
import { LinkButton } from "../ui/Button";
import { useSettledReducedMotion } from "../useSettledReducedMotion";
import { WheatField } from "../WheatField";

const FLIP = { type: "spring", duration: 0.7, bounce: 0.15 } as const;
const KITTY_POSES = [
  { rotate: -9, x: 8, y: 10 },
  { rotate: 0, x: 0, y: 0 },
  { rotate: 9, x: -8, y: 10 },
];

function useParallax() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20 });
  const wordX = useTransform(smoothX, (value) => value * -16);
  const wordY = useTransform(smoothY, (value) => value * -8);
  const markRotate = useTransform(smoothX, (value) => 7 + value * 6);
  const track = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };
  return { track, wordX, wordY, markRotate };
}

/** The three kitty cards, face down. Turning them over shows the same kitty the lesson deals. */
function Kitty() {
  const { hero, cards } = useCopy();
  const [shown, setShown] = useState(false);
  const label = shown ? hero.kittyShown(cards.list(KITTY_CARDS)) : hero.kittyLabel;
  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        aria-pressed={shown}
        aria-label={label}
        onClick={() => setShown((value) => !value)}
        className="group flex rounded-panel p-3 [perspective:900px] [-webkit-tap-highlight-color:transparent]"
      >
        {KITTY_CARDS.map((card, index) => (
          <motion.span
            key={card.id}
            initial={{ opacity: 0, y: 120, rotate: 0 }}
            animate={{ opacity: 1, ...KITTY_POSES[index], rotateY: shown ? 0 : 180 }}
            whileHover={{ y: KITTY_POSES[index].y - 14 }}
            transition={{ ...FLIP, delay: shown ? index * 0.09 : 0.25 + index * 0.08 }}
            className="relative -mx-2 block h-29 w-20 [transform-style:preserve-3d] sm:-mx-3 sm:h-40 sm:w-28"
            aria-hidden="true"
          >
            <span className="absolute inset-0 [backface-visibility:hidden]">
              <PlayingCard card={card} size="lg" kitty />
            </span>
            <span className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <CardBack className="size-full" />
            </span>
          </motion.span>
        ))}
      </button>
      <p className="text-center text-small text-text-faint" aria-hidden="true">
        {hero.kittyHint}
      </p>
    </div>
  );
}

function HeroActions() {
  const { hero } = useCopy();
  const action = primaryAction();
  return (
    <div className="mt-8 flex flex-col items-center gap-5">
      <div className="flex flex-wrap justify-center gap-3">
        <Magnetic>
          <LinkButton href={action.href} variant="primary" size="lg">
            {action.kind === "play" ? hero.play : hero.learn}
            {action.kind === "learn" && <ArrowDownIcon size={18} weight="bold" aria-hidden="true" />}
          </LinkButton>
        </Magnetic>
        {action.kind === "play" && (
          <LinkButton href="#hand" variant="secondary" size="lg">
            {hero.learn}
          </LinkButton>
        )}
      </div>
      {action.kind === "learn" && <p className="max-w-md text-small text-text-faint">{hero.status}</p>}
    </div>
  );
}

export function Hero() {
  const { hero, locale } = useCopy();
  const reduceMotion = useSettledReducedMotion();
  const { track, wordX, wordY, markRotate } = useParallax();
  const zh = locale === "zh";

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      onPointerMove={reduceMotion ? undefined : track}
      className="night relative isolate overflow-hidden px-5 pt-28 pb-10 sm:px-8 md:pt-36"
    >
      <WheatField className="wheat-fade absolute inset-x-0 bottom-0 -z-10 h-48 w-full sm:h-64" />
      <div className="mx-auto max-w-6xl">
        <div className="relative">
          <motion.h1
            id="hero-heading"
            style={{ x: wordX, y: wordY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`text-center text-display text-text ${zh ? "font-brush font-normal" : "font-black [font-stretch:125%]"}`}
          >
            <span aria-hidden="true">{hero.headline}</span>
            <span className="sr-only">{hero.heading}</span>
          </motion.h1>
          <motion.div
            style={{ rotate: markRotate }}
            className="absolute -top-14 right-[2%] hidden md:block"
            initial={{ opacity: 0, scale: 1.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.25, ease: "easeOut" }}
          >
            <LandlordMark characters="地主" size={96} />
          </motion.div>
          <p className="mt-4 text-center text-lead text-text-muted">
            <HanText text={zh ? hero.gloss : `${hero.han} · ${hero.gloss}`} />
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <Kitty />
        </div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center text-center">
          <p className="text-lead text-text">{hero.body}</p>
          <HeroActions />
        </div>
      </div>
      <div className="h-36 sm:h-52" aria-hidden="true" />
    </section>
  );
}
