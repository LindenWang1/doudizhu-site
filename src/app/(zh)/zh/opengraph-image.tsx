import { shareImage, shareImageSize } from "../../share-image";

export const alt = "斗地主，标题旁边是扣着的三张底牌";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "斗地主",
    tagline: ["一个地主，对两个农民。", "看一手牌，就能学会。"],
    footnote: "中文 · English",
    headlineIsHan: true,
  });
}
