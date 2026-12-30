// Boost X entry program: copy POSTS.json to the output directory unchanged.
// The house reads POSTS.json from the repository itself; this program only
// has to finish cleanly and write the same bytes on both runs.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
