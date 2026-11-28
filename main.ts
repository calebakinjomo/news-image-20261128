import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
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
// Guard against a truncated or corrupted copy: the output must be
// byte-identical to the shipped image. A size check alone would miss
// a same-length corruption, so compare content hashes instead.
const digest = (path: string) =>
  createHash("sha256").update(readFileSync(path)).digest("hex");
if (digest(target) !== digest(source)) {
  throw new Error("entry.png copy does not match the source image");
}
