// scripts/optimize-favicon.ts
import sharp from 'sharp';
import { statSync } from 'node:fs';

const INPUT = 'originals/favicon.svg';
const OUTPUT = 'static/favicon.png';

await sharp(INPUT, { density: 300 })
  .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile(OUTPUT);

console.log(`favicon: ${(statSync(INPUT).size / 1024).toFixed(0)} KB -> ${(statSync(OUTPUT).size / 1024).toFixed(1)} KB`);