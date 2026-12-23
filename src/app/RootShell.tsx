import type { ReactNode } from "react";
import { fontVariables } from "./fonts";
import { NoScriptReveal } from "./site";
import "lenis/dist/lenis.css";
import "./globals.css";

/** The html and body shared by both languages. Each language has its own root layout so `lang` is right from the first byte. */
export function RootShell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html lang={lang} className={`${fontVariables} antialiased`}>
      <head>
        <NoScriptReveal />
      </head>
      <body className="grain min-h-dvh">{children}</body>
    </html>
  );
}
