/**
 * Downloads the Chinese fonts with only the characters the site uses, which makes them a fraction of the
 * size, and the plain font files the share images need. Run it after changing any Chinese text.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BRUSH_CHARACTERS, siteCharacters } from "./site-characters.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LATIN = Array.from({ length: 95 }, (_, index) => String.fromCharCode(32 + index)).join("") + "·“”‘’";
/** Google sends modern browsers woff2, and anything it doesn't know the TrueType that share images can read. */
const MODERN = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const UNKNOWN = "font-download";

const han = siteCharacters(root);
const FONTS = [
  { file: "noto-sans-sc.woff2", family: "Noto Sans SC:wght@100..900", text: han, agent: MODERN },
  { file: "ma-shan-zheng.woff2", family: "Ma Shan Zheng", text: BRUSH_CHARACTERS, agent: MODERN },
  { file: "share-han.ttf", family: "Noto Sans SC:wght@500", text: han + LATIN, agent: UNKNOWN },
  { file: "share-brush.ttf", family: "Ma Shan Zheng", text: BRUSH_CHARACTERS, agent: UNKNOWN },
  { file: "share-display.ttf", family: "Archivo:wght@900", text: LATIN, agent: UNKNOWN },
];

async function download({ file, family, text, agent }) {
  const query = `family=${family.replaceAll(" ", "+")}&text=${encodeURIComponent(text)}`;
  const response = await fetch(`https://fonts.googleapis.com/css2?${query}`, { headers: { "User-Agent": agent } });
  const [, source] = /url\(([^)]+)\)/.exec(await response.text()) ?? [];
  if (!source) throw new Error(`Google Fonts sent nothing for ${family}`);
  const font = Buffer.from(await (await fetch(source)).arrayBuffer());
  writeFileSync(join(root, "src/fonts", file), font);
  console.log(`${file}: ${Math.ceil(font.length / 1024)} KB`);
}

await Promise.all(FONTS.map(download));
writeFileSync(join(root, "src/fonts/characters.json"), `${JSON.stringify(han)}\n`);
