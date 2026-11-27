// Entry for news-image-20261127.
// Writes a newspaper front page summing up 27 November 2026 world news.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const source = join(here, "entry.png");
const header = readFileSync(source).subarray(0, 8);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSignature.every((byte, i) => header[i] === byte)) {
  throw new Error("entry.png is not a PNG file");
}
copyFileSync(source, join(outDir, "entry.png"));
