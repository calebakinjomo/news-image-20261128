import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the finished front-page image to the grader's output directory.
// The image is fully baked into the repository, so this program is
// deterministic: no clock, no randomness, no network, no file reads
// beyond the single image it ships.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
// Guard against a truncated copy: the output must be the whole image.
if (statSync(target).size !== statSync(source).size) {
  throw new Error("entry.png copy is incomplete");
}
