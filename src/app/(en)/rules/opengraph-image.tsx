import { shareImage, shareImageSize } from "../../share-image";

export const alt = "The rules of Dou Di Zhu, with the three face-down kitty cards fanned beside the title";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "The rules",
    tagline: ["Every shape, calling and grabbing,","and how the points add up."],
    footnote: "Dou Di Zhu · 斗地主",
    headlineIsHan: false,
  });
}
