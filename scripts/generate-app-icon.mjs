/**
 * Generates resources/icon.png (512×512) and resources/icon.ico from the web app SVG
 * for Electron + electron-builder.
 * Run: npm run generate-icons (requires sharp)
 */
import { mkdirSync, existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const svgPath = path.join(root, '..', 'web', 'public', 'icon.svg');
const outDir = path.join(root, 'resources');
const pngPath = path.join(outDir, 'icon.png');
const icoPath = path.join(outDir, 'icon.ico');

if (!existsSync(svgPath)) {
  console.error('Missing SVG:', svgPath);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

await sharp(svgPath).resize(512, 512).png().toFile(pngPath);
console.log('Wrote', pngPath);

// Generate ICO (contains 16, 32, 48, 64, 128, 256 px sizes)
const icoSizes = [16, 32, 48, 64, 128, 256];
const pngBuffers = await Promise.all(
  icoSizes.map(size => sharp(svgPath).resize(size, size).png().toBuffer())
);

function buildIco(buffers) {
  const count = buffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = dirEntrySize * count;
  let dataOffset = headerSize + dirSize;
  const entries = buffers.map(buf => {
    const entry = { size: buf.length, offset: dataOffset };
    dataOffset += buf.length;
    return entry;
  });

  const ico = Buffer.alloc(dataOffset);
  // ICO header: reserved=0, type=1 (icon), count
  ico.writeUInt16LE(0, 0);
  ico.writeUInt16LE(1, 2);
  ico.writeUInt16LE(count, 4);

  for (let i = 0; i < count; i++) {
    const off = headerSize + i * dirEntrySize;
    const dim = icoSizes[i] >= 256 ? 0 : icoSizes[i];
    ico.writeUInt8(dim, off);       // width
    ico.writeUInt8(dim, off + 1);   // height
    ico.writeUInt8(0, off + 2);     // color palette
    ico.writeUInt8(0, off + 3);     // reserved
    ico.writeUInt16LE(1, off + 4);  // color planes
    ico.writeUInt16LE(32, off + 6); // bits per pixel
    ico.writeUInt32LE(entries[i].size, off + 8);
    ico.writeUInt32LE(entries[i].offset, off + 12);
  }

  for (let i = 0; i < count; i++) {
    buffers[i].copy(ico, entries[i].offset);
  }
  return ico;
}

await writeFile(icoPath, buildIco(pngBuffers));
console.log('Wrote', icoPath);
