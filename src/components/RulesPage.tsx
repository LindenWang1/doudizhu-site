"use client";

import { ArrowRightIcon, ArrowUpIcon } from "@phosphor-icons/react";
import { MotionConfig } from "motion/react";
import { type Locale, LocaleProvider, useCopy } from "@/i18n/LocaleProvider";
import { hand } from "@/lib/cards";
import { RANK_ORDER } from "@/lib/shapes";
import { CardSpread } from "./CardSpread";
import { LandlordMark } from "./LandlordMark";
import { PlayingCard } from "./PlayingCard";
import { SiteFooter } from "./sections/FinalCall";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll } from "./SmoothScroll";
import { ToastProvider } from "./Toast";
import { LinkButton } from "./ui/Button";
import { TextLink } from "./ui/TextLink";
import { useHashLanding } from "./useHashLanding";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

const ORDER_CARDS = hand(RANK_ORDER, "rules-order");

function RulesHero() {
  const { rules, paths } = useCopy();
  return (
    <header id="top" className="night-sky relative isolate overflow-hidden px-5 pt-36 pb-20 sm:px-8 md:pt-44 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <LandlordMark characters="规" size={64} className="mb-8 -rotate-6" />
        <h1 className="max-w-4xl text-title font-black">{rules.title}</h1>
        <p className="prose-measure mt-6 text-lead text-text-muted">{rules.intro}</p>
        <LinkButton href={`${paths.home}#hand`} variant="secondary" className="mt-8">
          {rules.watch}
          <ArrowRightIcon size={16} weight="bold" aria-hidden="true" />
        </LinkButton>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {rules.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse gap-1">
              <dt className="text-small text-text-muted">{fact.label}</dt>
              <dd className="numeric font-display text-title leading-none font-black text-accent-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function Contents() {
  const { rules } = useCopy();
  const links = [
    ...rules.sections.map((section) => ({ id: section.id, title: section.title })),
    { id: "shapes-table", title: rules.shapesTitle },
    { id: "variants", title: rules.variantsTitle },
  ];
  return (
    <nav aria-labelledby="contents-heading" className="lg:sticky lg:top-24 lg:self-start">
      <h2 id="contents-heading" className="text-small font-semibold text-text">
        {rules.contents}
      </h2>
      <ol className="mt-3 flex flex-col">
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} className="block rounded-control py-1.5 text-small text-text-muted transition-colors duration-150 hover:text-text">
              {link.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function RuleSection({ id, title, body }: { id: string; title: string; body: readonly string[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2 id={`${id}-heading`} className="text-heading font-bold">
        {title}
      </h2>
      {body.map((paragraph) => (
        <p key={paragraph} className="prose-measure mt-3 text-body text-text-muted">
          {paragraph}
        </p>
      ))}
      {id === "order" && (
        <ol className="mt-6 grid grid-cols-5 gap-2 sm:grid-cols-[repeat(15,minmax(0,1fr))]" aria-hidden="true">
          {ORDER_CARDS.map((card) => (
            <li key={card.id} className="flex justify-center">
              <PlayingCard card={card} size="sm" />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function ShapesTable() {
  const { rules, cards } = useCopy();
  return (
    <section id="shapes-table" aria-labelledby="shapes-table-heading" className="scroll-mt-24">
      <h2 id="shapes-table-heading" className="text-heading font-bold">
        {rules.shapesTitle}
      </h2>
      <p className="prose-measure mt-3 text-body text-text-muted">{rules.shapesIntro}</p>
      <table className="mt-8 w-full text-start">
        <thead className="max-md:sr-only">
          <tr className="border-b border-line text-small text-text-muted">
            <th scope="col" className="py-3 pe-4 text-start font-medium">{rules.shapeColumns.shape}</th>
            <th scope="col" className="py-3 pe-4 text-start font-medium">{rules.shapeColumns.example}</th>
            <th scope="col" className="py-3 text-start font-medium">{rules.shapeColumns.note}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rules.shapeRows.map((row, index) => {
            const played = hand(row.cards, `rules-shape-${index}`);
            return (
              <tr key={row.name} className="max-md:flex max-md:flex-col max-md:gap-3 max-md:py-5">
                <th scope="row" className="py-4 pe-4 text-start align-middle text-body font-semibold text-text max-md:p-0">
                  {row.name}
                </th>
                <td className="py-4 pe-4 align-middle max-md:p-0">
                  <span className="sr-only">{played.map((card) => cards.name(card)).join(", ")}</span>
                  <div aria-hidden="true" className="max-w-80" style={{ width: `min(100%, ${played.length - 1} * 1.75rem + 2.75rem)` }}>
                    <CardSpread cards={played} size="sm" className="justify-start" />
                  </div>
                </td>
                <td className="py-4 align-middle text-small text-text-muted max-md:p-0">{row.note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function VariantsTable() {
  const { rules } = useCopy();
  const columns = rules.variantColumns;
  return (
    <section id="variants" aria-labelledby="variants-heading" className="scroll-mt-24">
      <h2 id="variants-heading" className="text-heading font-bold">
        {rules.variantsTitle}
      </h2>
      <p className="prose-measure mt-3 text-body text-text-muted">{rules.variantsIntro}</p>
      <table className="mt-8 w-full">
        <thead className="max-md:sr-only">
          <tr className="border-b border-line text-small text-text-muted">
            <th scope="col" className="py-3 pe-4 text-start font-medium">{columns.rule}</th>
            <th scope="col" className="py-3 pe-4 text-start font-medium">{columns.common}</th>
            <th scope="col" className="py-3 text-start font-medium">{columns.other}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rules.variants.map((row) => (
            <tr key={row.rule} className="max-md:flex max-md:flex-col max-md:gap-2 max-md:py-5">
              <th scope="row" className="py-4 pe-4 text-start align-top text-body font-semibold text-text max-md:p-0">
                {row.rule}
              </th>
              <td className="py-4 pe-4 align-top text-body text-text max-md:p-0">
                <span className="block text-caption text-text-faint md:sr-only">{columns.common}</span>
                {row.common}
              </td>
              <td className="py-4 align-top text-body text-text-muted max-md:p-0">
                <span className="block text-caption text-text-faint md:sr-only">{columns.other}</span>
                {row.other}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function RulesBody() {
  const { rules } = useCopy();
  return (
    <div className="theme-deed deed-rules px-5 py-20 sm:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <Contents />
        <div className="flex min-w-0 flex-col gap-16">
          {rules.sections.map((section) => (
            <RuleSection key={section.id} id={section.id} title={section.title} body={section.body} />
          ))}
          <ShapesTable />
          <VariantsTable />
          <TextLink href="#top" className="inline-flex items-center gap-2 self-start">
            <ArrowUpIcon size={16} aria-hidden="true" />
            {rules.back}
          </TextLink>
        </div>
      </div>
    </div>
  );
}

export function RulesPage({ locale }: { locale: Locale }) {
  const reduceMotion = useSettledReducedMotion();
  useHashLanding();
  return (
    <LocaleProvider locale={locale}>
      <ToastProvider>
        <MotionConfig reducedMotion="user">
          <SmoothScroll enabled={!reduceMotion}>
            <SiteHeader page="rules" />
            <main id="main">
              <RulesHero />
              <RulesBody />
            </main>
            <SiteFooter />
          </SmoothScroll>
        </MotionConfig>
      </ToastProvider>
    </LocaleProvider>
  );
}
