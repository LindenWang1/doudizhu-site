// Copies the rules engine from a checkout of the game repo, unchanged, so this page plays by exactly
// the same code: pnpm sync-engine ../doudizhu
import { copyFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const gameRepo = process.argv[2] ?? "../doudizhu";
const source = join(gameRepo, "src/engine");
const isEngineFile = (name) => name.endsWith(".ts") && !name.endsWith(".test.ts") && name !== "testCards.ts";

const files = (await readdir(source)).filter(isEngineFile);
await Promise.all(files.map((file) => copyFile(join(source, file), join("src/engine", file))));
console.log(`Copied ${files.length} files from ${source} to src/engine.`);
