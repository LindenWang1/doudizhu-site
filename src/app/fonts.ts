import { Archivo, Geist, Geist_Mono, Ma_Shan_Zheng, Noto_Sans_SC } from "next/font/google";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const notoSansSC = Noto_Sans_SC({ variable: "--font-noto-sans-sc", preload: false });
const maShanZheng = Ma_Shan_Zheng({ variable: "--font-ma-shan-zheng", weight: "400", preload: false });

export const fontVariables = [archivo, geist, geistMono, notoSansSC, maShanZheng].map((font) => font.variable).join(" ");
