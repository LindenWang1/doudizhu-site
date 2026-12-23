"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { useCopy } from "@/i18n/LocaleProvider";
import { useDismiss } from "@/lib/useDismiss";
import { LanguageSwitch, type PageKind } from "./LanguageSwitch";
import { sectionHref } from "./sectionHref";
import { buttonClasses } from "./ui/Button";

const SHEET = {
  hidden: { opacity: 0, clipPath: "inset(0 0 100% 0 round 0 0 20px 20px)" },
  shown: {
    opacity: 1,
    clipPath: "inset(0 0 0% 0 round 0 0 20px 20px)",
    transition: { duration: 0.35, ease: [0.2, 0, 0, 1], staggerChildren: 0.04, delayChildren: 0.08 },
  },
  gone: { opacity: 0, transition: { duration: 0.15 } },
} as const;

const ITEM = {
  hidden: { opacity: 0, y: -8, filter: "blur(4px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.3, ease: "easeOut" } },
} as const;

/** The section links, folded behind one button on narrow screens. */
export function MobileNav({ page }: { page: PageKind }) {
  const { header, paths } = useCopy();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, close, rootRef, triggerRef);
  const links = [...header.nav.map((item) => ({ ...item, href: sectionHref(paths.home, page, item.href) })), { href: paths.rules, label: header.rules }];

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? header.closeMenu : header.openMenu}
        onClick={() => setOpen((value) => !value)}
        className={buttonClasses({ variant: "ghost", size: "icon" })}
      >
        {open ? <XIcon size={20} aria-hidden="true" /> : <ListIcon size={20} aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label={header.sectionsLabel}
            variants={SHEET}
            initial="hidden"
            animate="shown"
            exit="gone"
            className="absolute inset-x-0 top-16 bg-surface px-5 pt-2 pb-6 shadow-panel"
          >
            <ul className="flex flex-col">
              {links.map((item) => (
                <motion.li key={item.href} variants={ITEM}>
                  <a href={item.href} onClick={close} className="flex min-h-14 items-center font-display text-heading font-bold text-text">
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={ITEM} className="md:hidden">
                <LanguageSwitch page={page} wide className="mt-2" />
              </motion.li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
