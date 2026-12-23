import { Archivo, Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// The Chinese fonts hold only the characters the site uses. After changing Chinese text, run pnpm update-fonts.
const notoSansSC = localFont({
  src: "../fonts/noto-sans-sc.woff2",
  variable: "--font-noto-sans-sc",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
});
const maShanZheng = localFont({
  src: "../fonts/ma-shan-zheng.woff2",
  variable: "--font-ma-shan-zheng",
  weight: "400",
  preload: false,
  adjustFontFallback: false,
});

export const fontVariables = [archivo, geist, geistMono, notoSansSC, maShanZheng].map((font) => font.variable).join(" ");
