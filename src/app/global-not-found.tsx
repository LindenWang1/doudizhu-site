import type { Metadata } from "next";
import { LandlordMark } from "@/components/LandlordMark";
import { LinkButton } from "@/components/ui/Button";
import { WheatField } from "@/components/WheatField";
import { en } from "@/i18n/en";
import { zh } from "@/i18n/zh";
import { RootShell } from "./RootShell";

export const metadata: Metadata = { title: en.notFound.metaTitle };

/** A lost visitor could read either language, so the page speaks both. */
export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <main className="night relative isolate flex min-h-dvh flex-col items-center justify-center gap-12 overflow-hidden px-5 py-20 text-center sm:px-8">
        <WheatField className="wheat-fade absolute inset-x-0 bottom-0 -z-10 h-48 w-full sm:h-64" />
        <LandlordMark characters="地主" size={96} className="-rotate-6" />
        {[en, zh].map(({ htmlLang, notFound, paths }, index) => {
          const Heading = index === 0 ? "h1" : "h2";
          return (
            <section key={htmlLang} lang={htmlLang}>
              <Heading className="text-heading font-bold">{notFound.title}</Heading>
              <p className="mt-3 text-body text-text-muted">{notFound.body}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <LinkButton href={paths.home}>{notFound.home}</LinkButton>
                <LinkButton href={paths.rules}>{notFound.rules}</LinkButton>
              </div>
            </section>
          );
        })}
      </main>
    </RootShell>
  );
}
