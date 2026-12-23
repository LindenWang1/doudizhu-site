import type { PageKind } from "./LanguageSwitch";

/** Section links point at the lesson page, so they work from the rules page too. */
export const sectionHref = (home: string, page: PageKind, anchor: string) => (page === "home" ? anchor : `${home}${anchor}`);
