// Scans public/images and writes src/content/image-meta.json with the
// intrinsic size and a tiny blur placeholder for every image.
// Runs automatically before `npm run build` (see "prebuild" in package.json),
// so swapping in higher-resolution originals needs no code changes.
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.join(process.cwd(), "public");
const imagesDir = path.join(root, "images");
const outFile = path.join(process.cwd(), "src", "content", "image-meta.json");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => {
      const full = path.join(dir, e.name);
      return e.isDirectory() ? walk(full) : [full];
    }),
  );
  return files.flat();
}

const files = (await walk(imagesDir)).filter((f) => exts.has(path.extname(f).toLowerCase()));
const meta = {};

for (const file of files.sort()) {
  const key = "/" + path.relative(root, file).split(path.sep).join("/");
  const img = sharp(file);
  const { width, height } = await img.metadata();
  const blur = await img
    .clone()
    .resize(12, Math.max(1, Math.round((12 * height) / width)), { fit: "fill" })
    .webp({ quality: 40 })
    .toBuffer();
  meta[key] = { w: width, h: height, blur: `data:image/webp;base64,${blur.toString("base64")}` };
}

await writeFile(outFile, JSON.stringify(meta, null, 0) + "\n");
console.log(`image-meta: ${Object.keys(meta).length} images -> ${path.relative(process.cwd(), outFile)}`);
