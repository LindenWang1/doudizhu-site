"use client";

import Lenis from "lenis";
import { createContext, type ReactNode, type RefObject, useContext, useEffect, useRef } from "react";

const LENIS_OPTIONS = {
  lerp: 0.085,
  wheelMultiplier: 0.9,
  anchors: { offset: -72 },
  allowNestedScroll: true,
  autoToggle: true,
  autoRaf: true,
} as const;

const ScrollerContext = createContext<RefObject<Lenis | null>>({ current: null });

/** Holds the eased scroller, or null while the browser scrolls by itself. */
export const useScroller = () => useContext(ScrollerContext);

/**
 * Eases wheel scrolling page-wide. Touch keeps native momentum, which already feels right. It switches on
 * and off around the page, so changing the reduced-motion setting never resets what you were doing.
 */
export function SmoothScroll({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const scroller = useRef<Lenis | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis(LENIS_OPTIONS);
    scroller.current = lenis;
    return () => {
      lenis.destroy();
      scroller.current = null;
    };
  }, [enabled]);
  return <ScrollerContext value={scroller}>{children}</ScrollerContext>;
}
