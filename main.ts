// Copy POSTS.json (located next to this file) into the output directory.
// Output dir: $MAKEFUN_OUTPUT_DIR, default /output.
// Deterministic: output bytes are exactly the input file bytes.
// After copying, the destination is read back and compared byte-for-byte
// with the source; a mismatch is a hard failure (exit 1).
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "POSTS.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "POSTS.json");
copyFileSync(src, dest);

const srcBytes = readFileSync(src);
const destBytes = readFileSync(dest);
if (!srcBytes.equals(destBytes)) {
  console.error(
    `POSTS.json verification failed: copied file (${destBytes.length} bytes) differs from source (${srcBytes.length} bytes)`
  );
  process.exit(1);
}
