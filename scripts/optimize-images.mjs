import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const projectRoot = process.cwd();
const manifestPath = path.join(projectRoot, "src/data/responsiveImageManifest.json");
const outputDirectory = path.join(projectRoot, "public/images/optimized");
const quality = 85;
const assets = JSON.parse(await readFile(manifestPath, "utf8"));

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function savingPercent(sourceBytes, outputBytes) {
  return `${(((sourceBytes - outputBytes) / sourceBytes) * 100).toFixed(1)}%`;
}

await mkdir(outputDirectory, { recursive: true });

let totalMasterBytes = 0;
let totalVariantBytes = 0;
let variantCount = 0;

for (const [publicSource, asset] of Object.entries(assets)) {
  const sourcePath = path.join(projectRoot, "public", publicSource.replace(/^\//, ""));
  const sourceBuffer = await readFile(sourcePath);
  const sourceMetadata = await sharp(sourceBuffer).metadata();

  if (!sourceMetadata.width || !sourceMetadata.height) {
    throw new Error(`Cannot read pixel dimensions for ${publicSource}`);
  }
  if (asset.sourceWidth && asset.sourceWidth !== sourceMetadata.width) {
    throw new Error(`Manifest sourceWidth mismatch for ${publicSource}: expected ${sourceMetadata.width}px`);
  }

  totalMasterBytes += sourceBuffer.byteLength;
  console.log(
    `MASTER ${publicSource}: ${sourceMetadata.width}×${sourceMetadata.height}, ${formatBytes(sourceBuffer.byteLength)}`,
  );

  const widths = [...new Set(asset.widths)]
    .filter((width) => width <= sourceMetadata.width)
    .sort((left, right) => left - right);

  for (const width of widths) {
    const outputPath = path.join(outputDirectory, `${asset.prefix}-${width}.webp`);
    let pipeline = sharp(sourceBuffer).resize({ width, withoutEnlargement: true });
    pipeline = asset.lossless
      ? pipeline.webp({ lossless: true, effort: 6 })
      : pipeline.webp({ quality, effort: 6, smartSubsample: true });

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    if (info.width > sourceMetadata.width || info.height > sourceMetadata.height) {
      throw new Error(`Upscaling detected for ${publicSource} at ${width}px`);
    }

    const expectedHeight = Math.round((sourceMetadata.height * info.width) / sourceMetadata.width);
    if (info.height !== expectedHeight) {
      throw new Error(`Aspect ratio changed for ${publicSource} at ${width}px`);
    }

    let status = "written";
    try {
      const previous = await readFile(outputPath);
      if (previous.equals(data)) status = "unchanged";
      else await writeFile(outputPath, data);
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
      await writeFile(outputPath, data);
    }

    totalVariantBytes += info.size;
    variantCount += 1;
    console.log(
      `VARIANT ${path.relative(projectRoot, outputPath)}: ${info.width}×${info.height}, ${formatBytes(info.size)}, ${savingPercent(sourceBuffer.byteLength, info.size)} smaller than master (${status})`,
    );
  }
}

console.log(
  `TOTAL ${variantCount} variants: ${formatBytes(totalVariantBytes)} added alongside ${Object.keys(assets).length} retained masters (${formatBytes(totalMasterBytes)})`,
);
