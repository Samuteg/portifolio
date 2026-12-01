import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(projectRoot, "public");

async function renderPng(sourceName, outputName, width, height) {
  const source = path.join(publicDir, sourceName);
  const destination = path.join(publicDir, outputName);
  const svg = await readFile(source);

  await sharp(svg, { density: 144 })
    .resize(width, height, { fit: "contain", background: { r: 9, g: 9, b: 11, alpha: 1 } })
    .png({ compressionLevel: 9, palette: true, quality: 92 })
    .toFile(destination);

  process.stdout.write(`Generated public/${outputName} (${width}×${height})`);
}

await Promise.all([
  renderPng("og-image.svg", "og-card-v2.png", 1200, 630),
  renderPng("favicon.svg", "favicon-32.png", 32, 32),
  renderPng("favicon.svg", "apple-touch-icon.png", 180, 180),
]);
