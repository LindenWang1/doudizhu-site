import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HAN = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]/g;
const SOURCE = /(?<!\.test)\.tsx?$/;

/** Set in the brush face: card backs, jokers, the seals and the Chinese title. */
export const BRUSH_CHARACTERS = "斗地主大小王规桌契";

/** Every Chinese character the site can show, read straight from its source. */
export function siteCharacters(root) {
  const files = readdirSync(join(root, "src"), { recursive: true, encoding: "utf8" }).filter((file) => SOURCE.test(file));
  const text = files.map((file) => readFileSync(join(root, "src", file), "utf8")).join("");
  return [...new Set(text.match(HAN))].sort().join("");
}
