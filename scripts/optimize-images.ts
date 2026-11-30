import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';

const INPUT_DIR = 'originals';
const OUTPUT_DIR = 'static/bagels';
const WIDTH = 400;
const QUALITY = 72;

let totalBefore = 0;
let totalAfter = 0;

const files: string[] = readdirSync(INPUT_DIR).filter((f) => f.endsWith('.webp'));

for (const file of files) {
  const inputPath = `${INPUT_DIR}/${file}`;
  const outputPath = `${OUTPUT_DIR}/${file}`;

  await sharp(inputPath)
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outputPath);

  const before: number = statSync(inputPath).size;
  const after: number = statSync(outputPath).size;
  totalBefore += before;
  totalAfter += after;

  console.log(`${file}: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`);
}

console.log(`TOTAL: ${(totalBefore / 1024).toFixed(0)} KB -> ${(totalAfter / 1024).toFixed(0)} KB`);