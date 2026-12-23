"use client";

import Image, { type StaticImageData } from "next/image";
import { useCopy } from "@/i18n/LocaleProvider";
import { featureStatus, GAME, playUrlIn, shownFeatures } from "@/lib/game";
import tableInChinese from "@/pictures/table-zh.webp";
import tableInEnglish from "@/pictures/table-en.webp";
import { Lantern } from "../art/Lanterns";
import { LandlordMark } from "../LandlordMark";
import { LinkButton } from "../ui/Button";

const TABLES: Record<string, StaticImageData> = { en: tableInEnglish, zh: tableInChinese };

/** The real table, photographed in the language you're reading, between two lit lanterns. */
function TablePicture() {
  const { game, locale } = useCopy();
  return (
    <div className="relative mx-auto mb-16 max-w-6xl md:mb-24">
      <span aria-hidden="true" className="lantern-hook absolute -top-16 -left-9 z-10 block max-xl:hidden">
        <Lantern lit className="h-36 w-18" />
      </span>
      <span aria-hidden="true" className="lantern-hook absolute -top-16 -right-9 z-10 block [animation-delay:-3s] max-xl:hidden">
        <Lantern lit className="h-36 w-18" />
      </span>
      <Image
        src={TABLES[locale]}
        alt={game.picture}
        sizes="(min-width: 72rem) 72rem, 100vw"
        placeholder="blur"
        className="h-auto w-full rounded-card shadow-[0_0_0_1px_var(--color-edge),0_40px_90px_-30px_oklch(0_0_0/0.8)]"
      />
    </div>
  );
}

/**
 * What the game itself offers, read only from the config. Before release it says so plainly,
 * and no feature appears here until it's marked live or coming soon.
 */
export function GameStatus() {
  const { game, hero, locale } = useCopy();
  const features = shownFeatures();
  return (
    <section id="game" aria-labelledby="game-heading" className="relative px-5 pt-24 pb-4 sm:px-8 md:pt-32 md:pb-8">
      {GAME.released && <TablePicture />}
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-16">
        <LandlordMark characters="桌" size={88} className="-rotate-3" />
        <div>
          <h2 id="game-heading" className="text-title font-bold">
            {GAME.released ? game.liveTitle : game.title}
          </h2>
          <p className="prose-measure mt-5 text-lead text-text-muted">{GAME.released ? game.live : game.upcoming}</p>
          {GAME.released && (
            <LinkButton href={playUrlIn(locale)} variant="primary" size="lg" className="mt-8">
              {hero.play}
            </LinkButton>
          )}
          {features.length > 0 && (
            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {features.map((id) => (
                <li key={id}>
                  <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-lead font-bold">
                    {game.features[id].title}
                    {featureStatus(id) === "soon" && (
                      <span className="rounded-full bg-surface-raised px-2.5 py-0.5 font-sans text-caption font-medium text-text-muted">
                        {game.soon}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 text-body text-text-muted">{game.features[id].body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
