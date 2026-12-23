import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Satori, which draws these images, doesn't read oklch, so these are the site's tokens converted to hex.
const COLORS = {
  night: "#040e1b",
  glow: "#152b44",
  cardBack: "#081629",
  wheat: "#eec066",
  wheatLight: "#f2d492",
  text: "#f4edde",
  muted: "#a39684",
};

export const shareImageSize = { width: 1200, height: 630 };

const fontFile = (name: string) => readFile(join(process.cwd(), "src/fonts", name));

const FONTS = Promise.all([
  fontFile("share-brush.ttf").then((data) => ({ name: "Brush", data, weight: 400 as const })),
  fontFile("share-display.ttf").then((data) => ({ name: "Display", data, weight: 900 as const })),
  fontFile("share-han.ttf").then((data) => ({ name: "Han", data, weight: 500 as const })),
]);

const KITTY_POSES = [
  { rotate: -14, overlap: 0, y: 22 },
  { rotate: 0, overlap: -34, y: 0 },
  { rotate: 14, overlap: -34, y: 22 },
];

/** The kitty, face down: the three cards the whole site is built around. */
function Kitty() {
  return (
    <div style={{ display: "flex", flexShrink: 0 }}>
      {KITTY_POSES.map((pose) => (
        <div
          key={pose.rotate}
          style={{
            width: 124,
            height: 178,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 7,
            background: COLORS.wheat,
            borderRadius: 14,
            marginLeft: pose.overlap,
            transform: `translateY(${pose.y}px) rotate(${pose.rotate}deg)`,
            boxShadow: "0 24px 40px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: COLORS.cardBack,
              borderRadius: 8,
            }}
          >
            <div
              style={{
                width: 70,
                height: 70,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 35,
                background: COLORS.wheat,
                color: COLORS.cardBack,
                fontFamily: "Brush",
                fontSize: 48,
              }}
            >
              地
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The tagline comes as lines, so Chinese never breaks inside a word. */
type ShareImageCopy = { headline: string; tagline: string[]; footnote: string; headlineIsHan: boolean };

export async function shareImage({ headline, tagline, footnote, headlineIsHan }: ShareImageCopy) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 72,
        padding: "0 88px",
        background: `radial-gradient(ellipse 70% 60% at 30% 95%, ${COLORS.glow}, ${COLORS.night} 70%)`,
        color: COLORS.text,
        fontFamily: "Han",
      }}
    >
      <Kitty />
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ fontSize: headlineIsHan ? 150 : 100, lineHeight: 0.95, fontFamily: headlineIsHan ? "Brush" : "Display" }}>{headline}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 36, lineHeight: 1.3, color: COLORS.text }}>
          {tagline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div style={{ fontSize: 28, color: COLORS.wheatLight }}>{footnote}</div>
      </div>
    </div>,
    { ...shareImageSize, fonts: await FONTS },
  );
}
