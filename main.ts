// make.fun entry: Cutest Cat Photo Contest (u-mfnakmal-cutest-cat-photo-contest-a8f65d39).
//
// What the judge sees: one picture of a cat. The program ships an original
// AI-generated photo (cat.jpg) — a tiny cream-and-ginger kitten, huge amber
// eyes, head tilted, one paw reaching toward the lens in warm golden-hour
// window light on a knitted blanket — and copies it byte for byte to
// $MAKEFUN_OUTPUT_DIR/entry.png. No text or watermark is painted on the
// picture: the judge's brief puts the cuteness of the cat first, then the
// charm of the moment, and a plain, sharp, warm snapshot beats staging.
//
// Gate (sealed scorer): /output/entry.png must be a whole PNG or JPEG of at
// most 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels. cat.jpg is a
// 1024x683 JPEG of 109,935 bytes, inside both caps, and the program refuses
// to write anything larger. The run is deterministic — the same bytes go
// out every time, with no network, no clock and no randomness — and the
// output file is chmodded 0644 so the grader can read it as another user.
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
