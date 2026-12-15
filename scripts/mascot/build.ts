import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bodyGrid, drawBody, drawLanyard } from './body';
import { headLayout } from './head-layout';
import { drawIdleSheet, drawRevealIdleSheet } from './idle';
import { decodePng, encodePng, type RgbaPng } from './png';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, '../..');
const headLayerPath = path.join(scriptDirectory, 'head-layer.png');
const revealBodyPath = path.join(scriptDirectory, 'reveal-body.png');

function placeLayer(sprite: RgbaPng, layer: RgbaPng, x: number, y: number): void {
  const { scale } = headLayout;
  for (let sourceY = 0; sourceY < layer.height; sourceY += 1) {
    for (let sourceX = 0; sourceX < layer.width; sourceX += 1) {
      const sourceOffset = (sourceY * layer.width + sourceX) * 4;
      if (layer.pixels[sourceOffset + 3] === 0) continue;
      for (let blockY = 0; blockY < scale; blockY += 1) {
        const targetY = y + sourceY * scale + blockY;
        for (let blockX = 0; blockX < scale; blockX += 1) {
          const targetX = x + sourceX * scale + blockX;
          const targetOffset = (targetY * sprite.width + targetX) * 4;
          layer.pixels.copy(sprite.pixels, targetOffset, sourceOffset, sourceOffset + 4);
        }
      }
    }
  }
}

function parseOptions(args: string[]): { directory: string; compareDirectory?: string } {
  let directory: string | undefined;
  let compareDirectory: string | undefined;
  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index]!;
    if (argument === '--out-dir' || argument === '--compare-dir') {
      const value = args[index + 1];
      if (!value) throw new Error(`Missing directory after ${argument}`);
      if (argument === '--out-dir') directory = value;
      else compareDirectory = value;
      index += 1;
    } else if (argument.startsWith('--out-dir=')) {
      directory = argument.slice('--out-dir='.length);
    } else if (argument.startsWith('--compare-dir=')) {
      compareDirectory = argument.slice('--compare-dir='.length);
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }
  return {
    directory: directory ? path.resolve(process.cwd(), directory) : path.join(projectDirectory, 'assets'),
    ...(compareDirectory ? { compareDirectory: path.resolve(process.cwd(), compareDirectory) } : {}),
  };
}

function assertPixelMatch(actual: RgbaPng, expected: RgbaPng, filename: string): void {
  if (actual.width !== expected.width || actual.height !== expected.height || !actual.pixels.equals(expected.pixels)) {
    throw new Error(`Decoded pixels do not match for ${filename}`);
  }
  console.log(`Decoded pixels match for ${filename}`);
}

function main(): void {
  const options = parseOptions(process.argv.slice(2));
  const head = decodePng(headLayerPath);
  if (head.width !== headLayout.width || head.height !== headLayout.height) {
    throw new Error(`Expected a ${headLayout.width}x${headLayout.height} head layer`);
  }

  const spriteWidth = 1122;
  const spriteHeight = 1402;
  const countdownBody = drawBody();
  const countdownLanyard = drawLanyard();
  const revealBody = decodePng(revealBodyPath);
  if (revealBody.width !== bodyGrid.width || revealBody.height !== bodyGrid.height) {
    throw new Error(`Expected a ${bodyGrid.width}x${bodyGrid.height} reveal body layer`);
  }
  const variants = [
    { filename: 'office-worker-mascot', body: countdownBody, lanyard: countdownLanyard, idle: drawIdleSheet(countdownBody, countdownLanyard, head) },
    { filename: 'office-worker-mascot-reveal', body: revealBody, idle: drawRevealIdleSheet(revealBody, head) },
  ];

  for (const { filename, body, lanyard, idle } of variants) {
    const sprite = { width: spriteWidth, height: spriteHeight, pixels: Buffer.alloc(spriteWidth * spriteHeight * 4) };
    placeLayer(sprite, body, bodyGrid.x, bodyGrid.y);
    if (lanyard) placeLayer(sprite, lanyard, bodyGrid.x, bodyGrid.y);
    placeLayer(sprite, head, headLayout.x, headLayout.y);

    const exports = [
      { name: `${filename}.png`, image: sprite },
      { name: `${filename}-idle.png`, image: idle },
    ];
    for (const { name, image } of exports) {
      const outputPath = path.join(options.directory, name);
      encodePng(image, outputPath);
      console.log(`Wrote ${outputPath}`);
      if (options.compareDirectory) {
        const rebuilt = decodePng(outputPath);
        const expected = decodePng(path.join(options.compareDirectory, name));
        assertPixelMatch(rebuilt, expected, name);
      }
    }
  }
}

main();
