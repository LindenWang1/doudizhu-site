"use client";

import { TranslateIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { buttonClasses } from "./ui/Button";

export type PageKind = "home" | "rules";

/** The section nearest the top of the screen, so switching language keeps your place. */
function currentSection() {
  const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
  const passed = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4);
  const id = passed.at(-1)?.id;
  return id && id !== "top" ? `#${id}` : "";
}

export function LanguageSwitch({ page, className = "", wide = false }: { page: PageKind; className?: string; wide?: boolean }) {
  const { switchLanguage } = useCopy();
  const router = useRouter();
  const href = switchLanguage[page];
  const keepPlace = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    router.push(`${href}${currentSection()}`);
  };
  return (
    <a
      href={href}
      hrefLang={switchLanguage.lang}
      lang={switchLanguage.lang}
      onClick={keepPlace}
      className={buttonClasses({ variant: wide ? "secondary" : "ghost", className: `${wide ? "w-full" : "px-3"} ${className}` })}
    >
      <TranslateIcon size={18} aria-hidden="true" />
      {switchLanguage.label}
    </a>
  );
}
