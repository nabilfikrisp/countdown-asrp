import { fileURLToPath } from 'node:url';
import { headLayout } from './head-layout';
import { decodePng, encodePng, type RgbaPng } from './png';

type Point = readonly [x: number, y: number];

// Coordinates in the 400x400 reference, tracing the hair, ears, and jaw.
const silhouette: readonly Point[] = [
  [217.5, 214], [220, 204], [231, 195], [233, 188], [242, 179], [249, 177],
  [260, 178], [272, 183], [281, 185], [293, 194], [303, 203], [308, 209],
  [309, 219], [310, 228], [312, 237], [311.5, 248], [308, 255], [301, 258],
  [298, 266], [294, 274], [288, 281], [279, 287], [271, 291], [265, 292],
  [257, 289.5], [250, 285], [242, 279], [235.5, 271], [232.5, 266],
  [226.5, 265], [223, 260], [221.5, 252], [221, 245], [222, 240], [219, 233],
  [217.5, 226],
];
const bounds = { x: 214, y: 173, width: 102, height: 121 };
const outline = [48, 30, 33, 255] as const;
const { width, height } = headLayout;

function insideSilhouette(x: number, y: number): boolean {
  let inside = false;
  let [previousX, previousY] = silhouette.at(-1)!;
  for (const [currentX, currentY] of silhouette) {
    if ((currentY > y) !== (previousY > y) &&
      x < currentX + (previousX - currentX) * (y - currentY) / (previousY - currentY)) {
      inside = !inside;
    }
    [previousX, previousY] = [currentX, currentY];
  }
  return inside;
}

function quantize(channel: number): number {
  return Math.min(255, Math.max(0, Math.round(channel / 10) * 10));
}

function samplePixel(photo: RgbaPng, x: number, y: number): number[] | null {
  const cellWidth = bounds.width / width;
  const cellHeight = bounds.height / height;
  const left = bounds.x + x * cellWidth;
  const top = bounds.y + y * cellHeight;
  if (!insideSilhouette(left + cellWidth / 2, top + cellHeight / 2)) return null;

  let red = 0;
  let green = 0;
  let blue = 0;
  let count = 0;
  for (let photoY = Math.ceil(top); photoY < top + cellHeight; photoY += 1) {
    for (let photoX = Math.ceil(left); photoX < left + cellWidth; photoX += 1) {
      if (!insideSilhouette(photoX, photoY)) continue;
      const offset = (photoY * photo.width + photoX) * 4;
      red += photo.pixels.readUInt8(offset);
      green += photo.pixels.readUInt8(offset + 1);
      blue += photo.pixels.readUInt8(offset + 2);
      count += 1;
    }
  }

  if (count === 0) return null;
  if (green > red + 6 * count && green > blue + 9 * count) return null;
  // A small warm shift ties the portrait to the existing hand and neck colors.
  return [quantize(red / count + 12), quantize(green / count + 5), quantize(blue / count - 6), 255];
}

function pixelateHead(photo: RgbaPng): RgbaPng {
  const colors = Array.from({ length: width * height }, (_, index) =>
    samplePixel(photo, index % width, Math.floor(index / width)),
  );
  const pixels = Buffer.alloc(width * height * 4);
  const isFilled = (x: number, y: number) =>
    x >= 0 && x < width && y >= 0 && y < height && Boolean(colors[y * width + x]);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = y * width + x;
      const neighbor = isFilled(x - 1, y) || isFilled(x + 1, y) ||
        isFilled(x, y - 1) || isFilled(x, y + 1);
      const color = colors[index] ?? (neighbor ? outline : null);
      if (color) pixels.set(color, index * 4);
    }
  }
  return { width, height, pixels };
}

const photoPath = process.argv[2];
if (!photoPath) throw new Error('Pass a local reference PNG as the first argument');
const photo = decodePng(photoPath);
if (photo.width !== 400 || photo.height !== 400) {
  throw new Error('The saved crop coordinates expect the 400x400 reference PNG');
}
const outputPath = process.argv[3] ?? fileURLToPath(new URL('./head-layer.png', import.meta.url));
encodePng(pixelateHead(photo), outputPath);
console.log(`Wrote ${outputPath}`);
