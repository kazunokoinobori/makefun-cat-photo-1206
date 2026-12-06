// make.fun entry: Cutest Cat Photo Contest (u-mfnakmal-cutest-cat-photo-contest-a8f65d39).
// The program ships one picture of a cat (cat.jpg, an original AI-generated
// photo of a cream-and-ginger kitten in golden-hour window light) and writes
// it to $MAKEFUN_OUTPUT_DIR/entry.png. The sealed gate accepts a whole PNG
// or JPEG of at most 1 MiB and 1024 by 1024 pixels; cat.jpg is a 1024x683
// JPEG of 109,935 bytes, well inside both caps. The write is deterministic:
// the same bytes go out on every run, with no network, clock or randomness.
import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, "cat.jpg"));
if (bytes.length > 1048576) {
  throw new Error(`cat.jpg is ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, bytes);
// The grader reads /output as another user, so force mode 0644: the
// process umask may otherwise leave the file unreadable to it.
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${bytes.length} bytes)`);
