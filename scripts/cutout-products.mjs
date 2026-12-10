// Turns the normalised packshots (white background) into transparent PNGs for
// the hero's 3D scene, where the bottles float free and can't use the multiply
// blend the flat pages rely on.
//
// The shots are composited over white, so each pixel is unmixed exactly:
//   shown = true * a + white * (1 - a)  =>  a = 1 - min(r,g,b)/255
// Pure white turns fully transparent, glass and soft shadows keep their
// translucency, and print stays opaque — the same look multiply gives.
//
// Input:  public/images/products/<id>.jpg  (run normalize-products.mjs first)
// Output: public/images/products/cut/<id>.png
//
// Usage: node scripts/cutout-products.mjs [id ...]   (default: all)

import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/images/products";
const OUT = "public/images/products/cut";

await mkdir(OUT, { recursive: true });

const only = process.argv.slice(2);
const files = (await readdir(SRC)).filter(
  (f) => f.endsWith(".jpg") && (!only.length || only.includes(path.basename(f, ".jpg"))),
);

for (const file of files) {
  const id = path.basename(file, ".jpg");
  const { data, info } = await sharp(path.join(SRC, file))
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += info.channels, o += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let a = 255 - Math.min(r, g, b);
    // Snap JPEG noise: nearly-white is background, nearly-full is solid.
    if (a < 10) a = 0;
    else if (a > 250) a = 255;
    if (a === 0) continue; // leave fully transparent
    // Un-premultiply from the white matte.
    out[o] = Math.min(255, Math.round(((r - (255 - a)) * 255) / a));
    out[o + 1] = Math.min(255, Math.round(((g - (255 - a)) * 255) / a));
    out[o + 2] = Math.min(255, Math.round(((b - (255 - a)) * 255) / a));
    out[o + 3] = a;
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(OUT, `${id}.png`));
  console.log(`${id}: ${info.width}x${info.height} -> cut/${id}.png`);
}
