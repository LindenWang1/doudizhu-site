import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { BRUSH_CHARACTERS, siteCharacters } from "../../scripts/site-characters.mjs";

const missingFrom = (font: Iterable<string>, characters: Iterable<string>) => {
  const known = new Set(font);
  return [...characters].filter((character) => !known.has(character));
};

test("the Chinese font has every character on the site (if not, run pnpm update-fonts)", () => {
  const inFont: string = JSON.parse(readFileSync("src/fonts/characters.json", "utf8"));
  assert.deepEqual(missingFrom(inFont, siteCharacters(".")), []);
});

test("the brush font has every seal on the site (if not, add it to BRUSH_CHARACTERS)", () => {
  const components = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".tsx"));
  const source = components.map((file) => readFileSync(`src/${file}`, "utf8")).join("");
  const seals = [...source.matchAll(/<LandlordMark characters="([^"]+)"/g)].map(([, text]) => text).join("");
  assert.ok(seals.length > 0);
  assert.deepEqual(missingFrom(BRUSH_CHARACTERS, seals), []);
});
