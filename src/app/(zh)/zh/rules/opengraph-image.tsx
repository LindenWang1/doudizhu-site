import { shareImage, shareImageSize } from "../../../share-image";

export const alt = "斗地主规则，标题旁边是扣着的三张底牌";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "斗地主",
    tagline: ["完整规则，一页看完。","牌型、叫抢地主和计分都在这里。"],
    footnote: "规则",
    headlineIsHan: true,
  });
}
