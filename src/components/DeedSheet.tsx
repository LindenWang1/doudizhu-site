"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useSettledReducedMotion } from "./useSettledReducedMotion";

/** A land-deed sheet that rises over the indigo as it scrolls in, squaring its corners when it lands. */
export function DeedSheet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useSettledReducedMotion();
  const { scrollYProgress: arriving } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
  const { scrollYProgress: leaving } = useScroll({ target: ref, offset: ["end 85%", "end start"] });
  const scale = useTransform(() => 0.94 + 0.06 * arriving.get() - 0.04 * leaving.get());
  const topRadius = useTransform(arriving, [0, 1], [44, 0]);
  const bottomRadius = useTransform(leaving, [0, 0.4], [0, 44]);
  const motionStyle = reduceMotion
    ? undefined
    : {
        scale,
        borderTopLeftRadius: topRadius,
        borderTopRightRadius: topRadius,
        borderBottomLeftRadius: bottomRadius,
        borderBottomRightRadius: bottomRadius,
      };

  return (
    <motion.div ref={ref} style={motionStyle} className="theme-deed deed-rules relative overflow-clip">
      {children}
    </motion.div>
  );
}
