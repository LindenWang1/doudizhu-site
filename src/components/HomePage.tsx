"use client";

import { MotionConfig } from "motion/react";
import { type Locale, LocaleProvider } from "@/i18n/LocaleProvider";
import { LanguageSuggestion } from "./LanguageSuggestion";
import { SiteHeader } from "./SiteHeader";
import { SmoothScroll } from "./SmoothScroll";
import { ToastProvider } from "./Toast";
import { DeedSheet } from "./DeedSheet";
import { Faq } from "./sections/Faq";
import { FinalCall, SiteFooter } from "./sections/FinalCall";
import { GameStatus } from "./sections/GameStatus";
import { HandLesson } from "./sections/HandLesson";
import { Shapes } from "./sections/Shapes";
import { Stakes } from "./sections/Stakes";
import { TryIt } from "./sections/TryIt";
import { Hero } from "./sections/Hero";
import { useHashLanding } from "./useHashLanding";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

export function HomePage({ locale }: { locale: Locale }) {
  const reduceMotion = useSettledReducedMotion();
  useHashLanding();
  return (
    <LocaleProvider locale={locale}>
      <ToastProvider>
        <MotionConfig reducedMotion="user">
          <SmoothScroll enabled={!reduceMotion}>
            <SiteHeader page="home" />
            <main id="main">
              <Hero />
              <HandLesson />
              <DeedSheet>
                <Shapes />
                <TryIt />
              </DeedSheet>
              <Stakes />
              <DeedSheet>
                <GameStatus />
                <Faq />
              </DeedSheet>
              <FinalCall />
            </main>
            <SiteFooter />
            <LanguageSuggestion />
          </SmoothScroll>
        </MotionConfig>
      </ToastProvider>
    </LocaleProvider>
  );
}
