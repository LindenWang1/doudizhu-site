import type { ComponentPropsWithoutRef } from "react";

/** The indigo-print tablecloth, used wherever cards are laid out. */
export function ClothSurface({ className = "", children, ...rest }: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={`cloth theme-dark relative overflow-hidden ${className}`} {...rest}>
      <div className="cloth-print pointer-events-none absolute inset-0" aria-hidden="true" />
      {children}
    </div>
  );
}
