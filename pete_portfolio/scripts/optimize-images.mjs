import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assetsRoot = path.resolve("src/assets");
const sourceImages = [];

async function collectImages(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await collectImages(entryPath);
    } else if (/\.(jpe?g)$/i.test(entry.name)) {
      sourceImages.push(entryPath);
    }
  }
}

await collectImages(assetsRoot);

let sourceBytes = 0;
let optimizedBytes = 0;

for (const sourcePath of sourceImages) {
  const outputPath = sourcePath.replace(/\.(jpe?g)$/i, ".webp");
  const sourceSize = (await stat(sourcePath)).size;
  const output = await sharp(sourcePath)
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath);

  sourceBytes += sourceSize;
  optimizedBytes += output.size;
}

console.log(
  `Optimized ${sourceImages.length} images: ${(sourceBytes / 1024 / 1024).toFixed(2)} MB -> ${(optimizedBytes / 1024 / 1024).toFixed(2)} MB`,
);
