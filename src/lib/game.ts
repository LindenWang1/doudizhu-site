/**
 * Everything the site claims about the game itself lives here, so the page never promises more than ships.
 * While `released` is false, every play button teaches instead, and no feature is listed until it's set to
 * "live" or "soon".
 */
export type FeatureStatus = "live" | "soon" | "hidden";

export type FeatureId = "practice" | "puzzles" | "fairPlay" | "aiLevels" | "rooms" | "languages" | "phones" | "openSource";

export const GAME = {
  released: true,
  playUrl: "https://lindenwang1.github.io/doudizhu/",
  repoUrl: "https://github.com/LindenWang1/doudizhu",
  features: {
    practice: "live",
    puzzles: "live",
    fairPlay: "live",
    aiLevels: "live",
    rooms: "hidden",
    languages: "live",
    phones: "live",
    openSource: "live",
  } satisfies Record<FeatureId, FeatureStatus>,
} as const;

export const FEATURE_IDS = Object.keys(GAME.features) as FeatureId[];

export const featureStatus = (id: FeatureId): FeatureStatus => GAME.features[id];
export const shownFeatures = () => FEATURE_IDS.filter((id) => featureStatus(id) !== "hidden");

/** Opens the game in the language you were reading. */
export const playUrlIn = (locale: string) => `${GAME.playUrl}?lang=${locale}`;

/** The one decision behind every call to action: play once the game is out, learn until then. */
export type PrimaryAction = { kind: "play"; href: string } | { kind: "learn"; href: string };

export const primaryAction = (locale: string): PrimaryAction =>
  GAME.released ? { kind: "play", href: playUrlIn(locale) } : { kind: "learn", href: "#hand" };
