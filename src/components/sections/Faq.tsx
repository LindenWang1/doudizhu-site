"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useCopy } from "@/i18n/LocaleProvider";
import { GAME } from "@/lib/game";
import { Section } from "../ui/Section";

/** A native disclosure: keyboard, find-in-page and screen readers all work without extra wiring. */
function Question({ question, answer }: { question: string; answer: string }) {
  return (
    <li>
      <details className="group">
        <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lead font-bold text-text [&::-webkit-details-marker]:hidden">
          {question}
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-raised text-text-muted transition-transform duration-200 ease-out group-open:rotate-45">
            <PlusIcon size={16} weight="bold" aria-hidden="true" />
          </span>
        </summary>
        <p className="prose-measure pb-6 text-body text-text-muted">{answer}</p>
      </details>
    </li>
  );
}

export function Faq() {
  const { faq } = useCopy();
  const when = GAME.released ? faq.whenLive : faq.whenUpcoming;
  return (
    <Section id="faq" title={faq.title}>
      <ul className="divide-y divide-line border-y border-line">
        {[when, ...faq.items].map((item) => (
          <Question key={item.question} question={item.question} answer={item.answer} />
        ))}
      </ul>
    </Section>
  );
}
