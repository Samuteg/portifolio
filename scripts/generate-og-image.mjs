import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(projectRoot, "public");
const source = path.join(publicDir, "og-image.svg");
const destination = path.join(publicDir, "og-image.png");

const svg = await readFile(source);
await sharp(svg, { density: 144 })
  .resize(1200, 630, { fit: "fill" })
  .png({ compressionLevel: 9, palette: true, quality: 90 })
  .toFile(destination);

process.stdout.write(`Generated ${path.relative(projectRoot, destination)} (1200×630)\n`);
