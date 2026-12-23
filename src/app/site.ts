import type { Metadata, Viewport } from "next";
import { createElement } from "react";
import type { Copy } from "@/i18n/en";

export const viewport: Viewport = {
  themeColor: "#0c1220",
};

/** The public address of the site, for absolute share links and the sitemap. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3218"),
);

export const PAGES = {
  home: { en: "/", "zh-Hans": "/zh", "x-default": "/" },
  rules: { en: "/rules", "zh-Hans": "/zh/rules", "x-default": "/rules" },
};

const OG_LOCALES: Record<string, string> = { en: "en_US", zh: "zh_CN" };

type PageMeta = { copy: Copy; page: keyof typeof PAGES; title: string; description: string };

export function metadataFor({ copy, page, title, description }: PageMeta): Metadata {
  const path = copy.paths[page];
  return {
    metadataBase: SITE_URL,
    title,
    description,
    alternates: { canonical: path, languages: PAGES[page] },
    openGraph: { title, description, type: "website", url: path, siteName: copy.header.brand, locale: OG_LOCALES[copy.locale] },
    twitter: { card: "summary_large_image", title, description },
  };
}

const WITHOUT_SCRIPT = [
  "[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}",
  "[data-entrance]{opacity:1!important;transform:none!important}",
  "[data-entrance=face-down]{transform:rotateY(180deg)!important}",
].join("");

/** Without JavaScript the reveals and entrances never run, so what they hold is shown as it is. */
export function NoScriptReveal() {
  return createElement("noscript", {
    dangerouslySetInnerHTML: { __html: `<style>${WITHOUT_SCRIPT}</style>` },
  });
}
