/**
 * Everything the site claims about the game itself lives here, so the page never promises more than ships.
 * While `released` is false, every play button teaches instead, and no feature is listed until it's set to
 * "live" or "soon".
 */
export type FeatureStatus = "live" | "soon" | "hidden";

export type FeatureId = "practice" | "aiLevels" | "rooms" | "languages" | "phones" | "openSource";

export const GAME = {
  released: false,
  playUrl: "https://lindenwang1.github.io/doudizhu/",
  repoUrl: "https://github.com/LindenWang1/doudizhu",
  features: {
    practice: "hidden",
    aiLevels: "hidden",
    rooms: "hidden",
    languages: "hidden",
    phones: "hidden",
    openSource: "hidden",
  } satisfies Record<FeatureId, FeatureStatus>,
} as const;

export const FEATURE_IDS = Object.keys(GAME.features) as FeatureId[];

export const featureStatus = (id: FeatureId): FeatureStatus => GAME.features[id];
export const shownFeatures = () => FEATURE_IDS.filter((id) => featureStatus(id) !== "hidden");

/** The one decision behind every call to action: play once the game is out, learn until then. */
export type PrimaryAction = { kind: "play"; href: string } | { kind: "learn"; href: string };

export const primaryAction = (): PrimaryAction =>
  GAME.released ? { kind: "play", href: GAME.playUrl } : { kind: "learn", href: "#hand" };
