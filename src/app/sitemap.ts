import type { MetadataRoute } from "next";
import { PAGES, SITE_URL } from "./site";

const absolute = (path: string) => new URL(path, SITE_URL).href;

function entriesFor(paths: Record<string, string>): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(paths)
      .filter(([language]) => language !== "x-default")
      .map(([language, path]) => [language, absolute(path)]),
  );
  return [paths.en, paths["zh-Hans"]].map((path) => ({ url: absolute(path), alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).flatMap(entriesFor);
}
