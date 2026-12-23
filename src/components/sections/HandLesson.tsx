"use client";

import { ArrowCounterClockwiseIcon, ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "motion/react";
import { type KeyboardEvent, useCallback, useRef, useState } from "react";
import { HanText } from "@/i18n/HanText";
import { useCopy } from "@/i18n/LocaleProvider";
import { STATES } from "@/lib/script";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { PhraseText } from "../PhraseText";
import { KittyCards, OpponentSeat, SeatAction, Settlement, StakeBox, YourHand } from "../table/TableParts";
import { Button } from "../ui/Button";
import { ClothSurface } from "../ui/ClothSurface";
import { SectionHeader } from "../ui/Section";
import { useSettledReducedMotion } from "../useSettledReducedMotion";

const TOTAL = STATES.length;
const LAST = TOTAL - 1;
const clampBeat = (beat: number) => Math.min(LAST, Math.max(0, beat));

/** How much page each beat takes up while the table is pinned. */
const SCROLL_PER_BEAT_VH = 70;

/** On wide screens with motion allowed, scrolling drives the beats. Buttons scroll the page to the beat they pick. */
function useScrollBeats(enabled: boolean) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (enabled) setBeat(clampBeat(Math.floor(progress * TOTAL)));
  });

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track) return;
      const travel = track.offsetHeight - window.innerHeight;
      const top = track.getBoundingClientRect().top + window.scrollY + ((clampBeat(target) + 0.5) / TOTAL) * travel;
      if (lenis) lenis.scrollTo(top, { duration: 0.9 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [lenis],
  );
  return { trackRef, beat, goTo };
}

function useBeats(pinned: boolean) {
  const scrolled = useScrollBeats(pinned);
  const [stepped, setStepped] = useState(0);
  if (pinned) return scrolled;
  return { trackRef: scrolled.trackRef, beat: stepped, goTo: (target: number) => setStepped(clampBeat(target)) };
}

function BeatRail({ beat, goTo }: { beat: number; goTo: (beat: number) => void }) {
  const { hand } = useCopy();
  return (
    <ol className="flex gap-1" aria-label={hand.step(beat + 1, TOTAL)}>
      {hand.beats.map((item, index) => (
        <li key={item.title} className="flex-1">
          <button
            type="button"
            onClick={() => goTo(index)}
            aria-label={`${hand.step(index + 1, TOTAL)}: ${item.title}`}
            aria-current={index === beat ? "step" : undefined}
            className="group flex h-6 w-full items-center"
          >
            <span
              className={`h-1 w-full rounded-full transition-colors duration-300 ${
                index <= beat ? "bg-accent" : "bg-line group-hover:bg-text-faint"
              }`}
            />
          </button>
        </li>
      ))}
    </ol>
  );
}

function Caption({ beat }: { beat: number }) {
  const { hand, locale } = useCopy();
  const caption = hand.beats[beat];
  return (
    <div aria-live="polite" className="min-h-48 sm:min-h-40">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={beat}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.12 } }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <p className="text-small text-text-faint">{hand.step(beat + 1, TOTAL)}</p>
          <h3 className="mt-2 text-heading font-bold text-text">
            {locale === "zh" ? <PhraseText text={caption.title} /> : <HanText text={caption.title} />}
          </h3>
          <p className="mt-3 text-body text-text-muted">{caption.body}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StepControls({ beat, goTo }: { beat: number; goTo: (beat: number) => void }) {
  const { hand } = useCopy();
  const atEnd = beat === LAST;
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" onClick={() => goTo(beat - 1)} disabled={beat === 0} aria-label={hand.back}>
        <ArrowLeftIcon size={18} aria-hidden="true" />
      </Button>
      <Button variant="primary" onClick={() => goTo(atEnd ? 0 : beat + 1)} className="flex-1 sm:flex-none">
        {atEnd ? hand.again : hand.next}
        {atEnd ? <ArrowCounterClockwiseIcon size={16} aria-hidden="true" /> : <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />}
      </Button>
    </div>
  );
}

function Table({ beat, wide }: { beat: number; wide: boolean }) {
  const { hand } = useCopy();
  const state = STATES[beat];
  return (
    <ClothSurface role="group" aria-label={hand.tableLabel} className="rounded-panel-outer px-3 pt-4 pb-5 shadow-panel sm:px-6 sm:pt-6">
      <LayoutGroup id="lesson-table">
        <div className="relative flex items-start justify-between gap-3">
          <StakeBox state={state} />
          <KittyCards state={state} />
          <div className="hidden min-w-24 sm:block" />
        </div>
        <div className="relative mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2 sm:gap-4">
          <OpponentSeat seat="west" state={state} />
          <div className="grid min-h-60 content-start gap-1 sm:min-h-72">
            <SeatAction seat="west" action={state.actions.west} />
            <SeatAction seat="east" action={state.actions.east} />
            <SeatAction seat="south" action={state.actions.south} />
          </div>
          <OpponentSeat seat="east" state={state} />
          <Settlement state={state} />
        </div>
        <SouthSeat beat={beat} wide={wide} />
      </LayoutGroup>
    </ClothSurface>
  );
}

function SouthSeat({ beat, wide }: { beat: number; wide: boolean }) {
  const { hand } = useCopy();
  const state = STATES[beat];
  const role = state.landlord === "south" ? hand.landlord : state.landlord ? hand.peasant : null;
  return (
    <div className="mt-4 flex flex-col items-center gap-3">
      <YourHand state={state} wide={wide} />
      <span className="flex items-center gap-2 text-small font-semibold text-text">
        {hand.seat("south")}
        {role && <span className="text-caption font-medium text-landlord">{role}</span>}
        {state.bids.south !== undefined && state.bids.south !== "pass" && (
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-caption font-semibold text-on-accent">{hand.bid(state.bids.south)}</span>
        )}
      </span>
    </div>
  );
}

const KEY_STEPS: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

function Lesson({ beat, goTo, wide }: { beat: number; goTo: (beat: number) => void; wide: boolean }) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = KEY_STEPS[event.key];
    if (!step || (event.target as HTMLElement).closest("button") === null) return;
    event.preventDefault();
    goTo(beat + step);
  };
  return (
    <div onKeyDown={onKeyDown} className="grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-10">
      <Table beat={beat} wide={wide} />
      <div className="flex flex-col gap-5">
        <BeatRail beat={beat} goTo={goTo} />
        <Caption beat={beat} />
        <StepControls beat={beat} goTo={goTo} />
      </div>
    </div>
  );
}

export function HandLesson() {
  const { hand } = useCopy();
  const reduceMotion = useSettledReducedMotion();
  const large = useMediaQuery("(min-width: 1024px) and (min-height: 760px)", false);
  const wide = useMediaQuery("(min-width: 768px)", false);
  const pinned = large && !reduceMotion;
  const { trackRef, beat, goTo } = useBeats(pinned);

  return (
    <section id="hand" aria-labelledby="hand-heading" className="relative px-5 pt-24 sm:px-8 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="hand-heading" title={hand.title} intro={hand.intro} />
      </div>
      <div ref={trackRef} style={pinned ? { height: `calc(${TOTAL * SCROLL_PER_BEAT_VH}vh + 100dvh)` } : undefined} className="relative pb-24 md:pb-36">
        <div className={pinned ? "sticky top-0 flex h-dvh items-center pt-16" : ""}>
          <div className="mx-auto w-full max-w-6xl">
            <Lesson beat={beat} goTo={goTo} wide={wide} />
          </div>
        </div>
      </div>
    </section>
  );
}
