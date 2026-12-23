"use client";

import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { hand } from "@/lib/cards";
import { classify } from "@/lib/combos";
import { BOMB_RANKS, RANK_ORDER, SHAPES } from "@/lib/shapes";
import { CardSpread } from "../CardSpread";
import { PlayingCard } from "../PlayingCard";
import { ClothSurface } from "../ui/ClothSurface";
import { Section } from "../ui/Section";

const KEY_STEPS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowDown: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  ArrowUp: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_, count) => count - 1,
};

function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const next = step(active, count);
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  return { active, setActive, tabRefs, onKeyDown };
}

const ORDER_CARDS = hand(RANK_ORDER, "order");

/** Every rank, lowest to highest, so the 2 and the jokers are seen in their place. */
function RankOrder() {
  const { shapes } = useCopy();
  return (
    <figure className="mb-14">
      <figcaption className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-heading font-bold">{shapes.orderTitle}</h3>
        <p className="text-small text-text-muted">{shapes.orderNote}</p>
      </figcaption>
      <ol className="grid grid-cols-5 gap-2 sm:grid-cols-[repeat(15,minmax(0,1fr))]">
        {ORDER_CARDS.map((card, index) => (
          <motion.li
            key={card.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, ease: "easeOut", delay: index * 0.035 }}
            className="flex justify-center"
          >
            <PlayingCard card={card} size="sm" />
          </motion.li>
        ))}
      </ol>
    </figure>
  );
}

function ShapeTabs({ tabs }: { tabs: ReturnType<typeof useTabs> }) {
  const { shapes } = useCopy();
  return (
    <div
      role="tablist"
      aria-label={shapes.tablist}
      aria-orientation="vertical"
      onKeyDown={tabs.onKeyDown}
      className="flex gap-1.5 overflow-x-auto pb-2 max-lg:-mx-5 max-lg:px-5 lg:flex-col lg:overflow-visible lg:pb-0"
    >
      {SHAPES.map((item, index) => {
        const selected = index === tabs.active;
        return (
          <button
            key={item.id}
            ref={(node) => {
              tabs.tabRefs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={selected}
            aria-controls="shape-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => tabs.setActive(index)}
            className={`relative min-h-10 shrink-0 rounded-control px-4 text-start text-small whitespace-nowrap transition-colors duration-150 ${
              selected ? "text-text" : "text-text-muted hover:text-text"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="shape-indicator"
                className="absolute inset-0 rounded-control bg-surface-raised shadow-ring"
                transition={{ type: "spring", duration: 0.4, bounce: 0 }}
              />
            )}
            <span className="relative">{shapes.items[item.id].name}</span>
          </button>
        );
      })}
    </div>
  );
}

function Example({ codes, id }: { codes: string; id: string }) {
  const { cards } = useCopy();
  const played = hand(codes, id);
  const combo = classify(played);
  return (
    <li className="flex flex-col items-center gap-2" style={{ width: `min(100%, max(${played.length - 1} * 2.25rem + 4.5rem, 6.5rem))` }}>
      <CardSpread cards={played} size="md" />
      {combo && <span className="rounded-control bg-page/70 px-3 py-1 text-center text-caption text-balance text-text">{cards.combo(combo)}</span>}
    </li>
  );
}

function BombLadder() {
  const { shapes } = useCopy();
  const steps = [...BOMB_RANKS, shapes.rocket];
  return (
    <figure className="mt-16">
      <figcaption className="mb-6 max-w-2xl">
        <h3 className="text-heading font-bold">{shapes.ladderTitle}</h3>
        <p className="mt-2 text-body text-text-muted">{shapes.ladderIntro}</p>
      </figcaption>
      <ol className="grid grid-cols-7 items-end gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
        {steps.map((label, index) => {
          const rocket = index === steps.length - 1;
          return (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.3, ease: "easeOut", delay: index * 0.04 }}
              className={`flex flex-col justify-end rounded-t-cell px-1.5 pt-2 pb-2 text-center ${
                rocket ? "col-span-7 bg-accent text-on-accent sm:col-span-1" : "bg-surface-raised text-text"
              }`}
              style={{ minHeight: `${2.75 + index * 0.45}rem` }}
            >
              <span className="font-display text-small font-bold">{rocket ? label : `${label}×4`}</span>
            </motion.li>
          );
        })}
      </ol>
    </figure>
  );
}

export function Shapes() {
  const { shapes } = useCopy();
  const tabs = useTabs(SHAPES.length);
  const shape = SHAPES[tabs.active];
  const words = shapes.items[shape.id];

  return (
    <Section id="shapes" title={shapes.title} intro={shapes.intro}>
      <RankOrder />
      <div className="grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8">
        <ShapeTabs tabs={tabs} />
        <ClothSurface
          id="shape-panel"
          role="tabpanel"
          aria-labelledby={`tab-${shape.id}`}
          className="flex min-h-96 flex-col justify-between gap-8 rounded-panel p-5 shadow-panel sm:p-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={shape.id}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              className="relative flex flex-wrap items-end justify-center gap-x-4 gap-y-8 sm:gap-x-10"
            >
              {shape.examples.map((codes, index) => (
                <Example key={codes} codes={codes} id={`${shape.id}-${index}`} />
              ))}
            </motion.ul>
          </AnimatePresence>
          <div className="relative max-w-xl">
            <h3 className="text-heading font-bold">{words.name}</h3>
            <p className="mt-2 text-body text-text-muted">{words.description}</p>
          </div>
        </ClothSurface>
      </div>
      <BombLadder />
    </Section>
  );
}
