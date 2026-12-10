// Normalises raw packshots so every product sits the same way on the site:
// white background, margins trimmed, fitted into a square and bottom-aligned
// (so a row of them shares one "shelf").
//
// Raw downloads: assets-src/products/<id>.(jpg|jpeg|png|webp)
// Output:        public/images/products/<id>.jpg
//
// Usage: node scripts/normalize-products.mjs

import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets-src/products";
const OUT = "public/images/products";
const CANVAS = 1000;
const MAX_W = 860;
const MAX_H = 900;
const BOTTOM = 40;

await mkdir(OUT, { recursive: true });

for (const file of await readdir(SRC)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(ext)) continue;
  const id = path.basename(file, ext);

  const flat = await sharp(path.join(SRC, file))
    .flatten({ background: "#ffffff" })
    .toBuffer();

  const trimmed = await sharp(flat)
    .trim({ background: "#ffffff", threshold: 18 })
    .toBuffer({ resolveWithObject: true });

  const fitted = await sharp(trimmed.data)
    .resize({ width: MAX_W, height: MAX_H, fit: "inside", withoutEnlargement: false })
    .toBuffer({ resolveWithObject: true });

  const { width, height } = fitted.info;
  const left = Math.round((CANVAS - width) / 2);
  const top = CANVAS - BOTTOM - height;

  await sharp({
    create: { width: CANVAS, height: CANVAS, channels: 3, background: "#ffffff" },
  })
    .composite([{ input: fitted.data, left, top }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT, `${id}.jpg`));

  console.log(`${id}: trimmed ${trimmed.info.width}x${trimmed.info.height} -> ${width}x${height}`);
}
