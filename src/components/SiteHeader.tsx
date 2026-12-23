"use client";

import { BookOpenTextIcon, GraduationCapIcon, type Icon, PlayIcon } from "@phosphor-icons/react";
import type { Copy } from "@/i18n/en";
import { useCopy } from "@/i18n/LocaleProvider";
import { GAME, playUrlIn } from "@/lib/game";
import { LandlordMark } from "./LandlordMark";
import { LanguageSwitch, type PageKind } from "./LanguageSwitch";
import { MobileNav } from "./MobileNav";
import { sectionHref } from "./sectionHref";
import { LinkButton } from "./ui/Button";

type HeaderLink = { href: string; label: string; icon: Icon };

/** Play once the game is out. Until then, the lesson page offers the rules and the rules page offers the lesson. */
function headerLink(page: PageKind, copy: Copy): HeaderLink {
  if (GAME.released) return { href: playUrlIn(copy.locale), label: copy.header.play, icon: PlayIcon };
  if (page === "rules") return { href: `${copy.paths.home}#hand`, label: copy.header.learn, icon: GraduationCapIcon };
  return { href: copy.paths.rules, label: copy.header.rules, icon: BookOpenTextIcon };
}

/** On narrow screens the label folds away and the icon carries the button, named for screen readers. */
function HeaderAction({ page }: { page: PageKind }) {
  const copy = useCopy();
  const link = headerLink(page, copy);
  return (
    <LinkButton href={link.href} variant="primary" aria-label={link.label} className="max-sm:size-10 max-sm:px-0">
      <link.icon size={18} weight="bold" aria-hidden="true" />
      <span className="max-sm:hidden">{link.label}</span>
    </LinkButton>
  );
}

export function SiteHeader({ page }: { page: PageKind }) {
  const { header, paths } = useCopy();
  const showRulesLink = GAME.released && page === "home";
  return (
    <header className="theme-dark fixed inset-x-0 top-0 z-50 bg-page/80 backdrop-blur-md">
      <a
        href="#main"
        className="absolute top-2 left-2 -translate-y-20 rounded-control bg-card-face px-4 py-2 text-small font-medium text-card-ink focus-visible:translate-y-0"
      >
        {header.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a
          href={page === "home" ? "#top" : paths.home}
          className="flex shrink-0 items-center gap-2.5 rounded-control font-display text-lead font-bold [font-stretch:115%]"
        >
          <LandlordMark characters="斗" size={30} />
          {header.brand}
        </a>
        <nav aria-label={header.sectionsLabel} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {header.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={sectionHref(paths.home, page, item.href)}
                  className="rounded-control px-3 py-2 text-small whitespace-nowrap text-text-muted transition-colors duration-150 hover:text-text"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {showRulesLink && (
              <li>
                <a href={paths.rules} className="rounded-control px-3 py-2 text-small text-text-muted hover:text-text">
                  {header.rules}
                </a>
              </li>
            )}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LanguageSwitch page={page} className="max-md:hidden" />
          <MobileNav page={page} />
          <HeaderAction page={page} />
        </div>
      </div>
    </header>
  );
}
