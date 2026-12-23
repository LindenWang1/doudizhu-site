import type { ReactNode } from "react";
import { RootShell } from "../RootShell";
import { SITE_URL } from "../site";

export { viewport } from "../site";
export const metadata = { metadataBase: SITE_URL };

export default function ChineseLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="zh-Hans">{children}</RootShell>;
}
