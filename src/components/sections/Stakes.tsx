"use client";

import { ArrowCounterClockwiseIcon, MinusIcon, PlusIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useId, useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { type HandResult, MAX_GRABS, settle } from "@/lib/scoring";
import { LandlordMark } from "../LandlordMark";
import { RollingNumber } from "../RollingNumber";
import { Button } from "../ui/Button";
import { Section } from "../ui/Section";
import { TextLink } from "../ui/TextLink";
import { ToggleButton } from "../ui/ToggleButton";

/** The hand from the lesson: you grabbed once, then one bomb, the rocket, and East going out first. */
const LESSON_HAND: HandResult = { grabs: 1, bombs: 1, rockets: 1, spring: false, landlordWins: false };
const MAX_BOMBS = 6;
const GRABS = Array.from({ length: MAX_GRABS + 1 }, (_, grabs) => grabs);

function Control({ label, children }: { label: string; children: ReactNode }) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <span id={labelId} className="text-small text-text-muted">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1">{children}</div>
    </div>
  );
}

function BombStepper({ bombs, setBombs }: { bombs: number; setBombs: (bombs: number) => void }) {
  const { stakes } = useCopy();
  return (
    <>
      <Button variant="ghost" size="icon" onClick={() => setBombs(bombs - 1)} disabled={bombs === 0} aria-label={stakes.fewerBombs}>
        <MinusIcon size={16} weight="bold" aria-hidden="true" />
      </Button>
      <output aria-live="polite" className="numeric w-8 text-center text-lead font-semibold">
        {bombs}
      </output>
      <Button variant="ghost" size="icon" onClick={() => setBombs(bombs + 1)} disabled={bombs === MAX_BOMBS} aria-label={stakes.moreBombs}>
        <PlusIcon size={16} weight="bold" aria-hidden="true" />
      </Button>
    </>
  );
}

function YesNo({ value, onChange }: { value: boolean; onChange: (value: boolean) => void }) {
  const { stakes } = useCopy();
  return (
    <>
      <ToggleButton selected={value} onClick={() => onChange(true)}>
        {stakes.yes}
      </ToggleButton>
      <ToggleButton selected={!value} onClick={() => onChange(false)}>
        {stakes.no}
      </ToggleButton>
    </>
  );
}

function Controls({ hand, update }: { hand: HandResult; update: (change: Partial<HandResult>) => void }) {
  const { stakes } = useCopy();
  return (
    <div className="flex flex-col gap-5 rounded-panel bg-surface p-5 shadow-panel sm:p-7">
      <Control label={stakes.grabs}>
        {GRABS.map((grabs) => (
          <ToggleButton key={grabs} selected={hand.grabs === grabs} onClick={() => update({ grabs })} className="numeric w-12">
            {grabs}
          </ToggleButton>
        ))}
      </Control>
      <Control label={stakes.bombs}>
        <BombStepper bombs={hand.bombs} setBombs={(bombs) => update({ bombs })} />
      </Control>
      <Control label={stakes.rocket}>
        <YesNo value={hand.rockets === 1} onChange={(played) => update({ rockets: played ? 1 : 0 })} />
      </Control>
      <div className="flex flex-col gap-1">
        <Control label={stakes.spring}>
          <YesNo value={hand.spring} onChange={(spring) => update({ spring })} />
        </Control>
        <p className="text-caption text-text-faint">{stakes.springNote}</p>
      </div>
      <Control label={stakes.winner}>
        <ToggleButton selected={hand.landlordWins} onClick={() => update({ landlordWins: true })}>
          {stakes.landlordWon}
        </ToggleButton>
        <ToggleButton selected={!hand.landlordWins} onClick={() => update({ landlordWins: false })}>
          {stakes.farmersWon}
        </ToggleButton>
      </Control>
    </div>
  );
}

type Factor = { key: string; label: string; value: string };

function factorsFor(hand: HandResult, copy: ReturnType<typeof useCopy>["stakes"]): Factor[] {
  const doublings = (key: string, label: string, count: number): Factor[] =>
    Array.from({ length: count }, (_, index) => ({ key: `${key}-${index}`, label, value: "×2" }));
  return [
    { key: "base", label: copy.base, value: "1" },
    ...doublings("grab", copy.grabs, hand.grabs),
    ...doublings("bomb", copy.bombs, hand.bombs),
    ...doublings("rocket", copy.rocket, hand.rockets),
    ...doublings("spring", copy.spring, hand.spring ? 1 : 0),
  ];
}

/** The working, written out: 1 to begin with, then one ×2 for every doubling, as a land-deed slip. */
function Receipt({ hand }: { hand: HandResult }) {
  const { stakes } = useCopy();
  const result = settle(hand);
  const rows = [
    { label: stakes.landlord, points: result.landlord },
    { label: stakes.farmer(1), points: result.farmers[0] },
    { label: stakes.farmer(2), points: result.farmers[1] },
  ];
  return (
    <div className="theme-deed deed-rules relative flex flex-col gap-6 rounded-panel p-6 shadow-card-lifted sm:p-8">
      <LandlordMark characters="契" size={56} className="absolute top-5 right-5 -rotate-6" />
      <div>
        <p className="text-small text-text-muted">{stakes.equation}</p>
        <ol className="mt-3 flex flex-wrap items-center gap-1.5 pr-16" aria-label={`${stakes.equation}: ${result.perFarmer} ${stakes.each}`}>
          <AnimatePresence initial={false} mode="popLayout">
            {factorsFor(hand, stakes).map((factor) => (
              <motion.li
                key={factor.key}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
                title={factor.label}
                className="numeric rounded-cell bg-surface-raised px-2.5 py-1 text-lead font-semibold"
                aria-hidden="true"
              >
                {factor.value}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        <p className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-title leading-none font-black text-text">
            <RollingNumber value={result.perFarmer} decimals={0} />
          </span>
          <span className="text-body text-text-muted">{stakes.each}</span>
        </p>
      </div>
      <dl className="flex flex-col divide-y divide-line">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-body text-text-muted">{row.label}</dt>
            <dd className={`numeric text-lead font-semibold ${row.points > 0 ? "text-accent-text" : "text-text"}`}>{stakes.points(row.points)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Stakes() {
  const { stakes, paths } = useCopy();
  const [hand, setHand] = useState<HandResult>(LESSON_HAND);
  const update = (change: Partial<HandResult>) => setHand((current) => ({ ...current, ...change }));

  return (
    <Section id="stakes" title={stakes.title} intro={stakes.intro}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col gap-4">
          <Controls hand={hand} update={update} />
          <Button variant="ghost" onClick={() => setHand(LESSON_HAND)} className="self-start">
            <ArrowCounterClockwiseIcon size={16} aria-hidden="true" />
            {stakes.fromHand}
          </Button>
        </div>
        <div className="flex flex-col gap-5">
          <Receipt hand={hand} />
          <p className="text-small text-text-muted">
            {stakes.variants} <TextLink href={`${paths.rules}#variants`}>{stakes.variantsLink}</TextLink>
          </p>
        </div>
      </div>
    </Section>
  );
}
