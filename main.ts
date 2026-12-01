// Copy POSTS.json (located next to this file) into the output directory.
// Output dir: $MAKEFUN_OUTPUT_DIR, default /output.
// Deterministic: output bytes are exactly the input file bytes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POSTS.json"));
