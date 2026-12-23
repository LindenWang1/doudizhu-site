import { shareImage, shareImageSize } from "../share-image";

export const alt = "Dou Di Zhu, with the three face-down kitty cards fanned beside the title";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    headline: "Dou Di Zhu",
    tagline: ["One landlord against two peasants.", "Learn it by watching one hand."],
    footnote: "Fight the Landlord · English and 中文",
    headlineIsHan: false,
  });
}
