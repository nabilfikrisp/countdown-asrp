import { bodyGrid } from './body';
import { headLayout } from './head-layout';
import type { RgbaPng } from './png';

const poses = [
  { breath: 0, elbow: 0, wrist: 0 },
  { breath: .3, elbow: -2, wrist: 0 },
  { breath: .8, elbow: -6, wrist: -2 },
  { breath: 1.4, elbow: -10, wrist: -6 },
  { breath: 1.8, elbow: -12, wrist: -9 },
  { breath: 1.4, elbow: -8, wrist: -8 },
  { breath: .9, elbow: -3, wrist: -4 },
  { breath: .5, elbow: 1, wrist: 3 },
  { breath: .2, elbow: 2, wrist: 5 },
  { breath: 0, elbow: 0, wrist: 2 },
];

const headX = (headLayout.x - bodyGrid.x) / headLayout.scale;
const headY = (headLayout.y - bodyGrid.y) / headLayout.scale;

function drawHead(sheet: RgbaPng, head: RgbaPng, frameX: number): void {
  for (let y = 0; y < head.height; y += 1) {
    for (let x = 0; x < head.width; x += 1) {
      const source = (y * head.width + x) * 4;
      if (head.pixels[source + 3]) {
        const target = ((y + headY) * sheet.width + frameX + x + headX) * 4;
        head.pixels.copy(sheet.pixels, target, source, source + 4);
      }
    }
  }
}

function clampWeight(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function unrotate(x: number, y: number, pivotX: number, pivotY: number, degrees: number): [number, number] {
  const angle = -degrees * Math.PI / 180;
  const dx = x - pivotX;
  const dy = y - pivotY;
  return [pivotX + dx * Math.cos(angle) - dy * Math.sin(angle), pivotY + dx * Math.sin(angle) + dy * Math.cos(angle)];
}

export function drawIdleSheet(body: RgbaPng, lanyard: RgbaPng, head: RgbaPng): RgbaPng {
  const frameWidth = body.width + 6;
  const width = frameWidth * poses.length;
  const { height } = body;
  const pixels = Buffer.alloc(width * height * 4);
  const sheet = { width, height, pixels };

  for (const [frame, { breath, elbow, wrist }] of poses.entries()) {
    const frameX = frame * frameWidth;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < frameWidth; x += 1) {
        const armInfluence = clampWeight((x - 37) / 6) * clampWeight((61 - y) / 13);
        const palmInfluence = armInfluence * clampWeight((48 - y) / 8);
        const [wristX, wristY] = unrotate(x + .5, y + .5, 48.5, 45, wrist * palmInfluence);
        const [armX, armY] = unrotate(wristX, wristY, 42.5, 55, elbow * armInfluence);
        const sourceX = Math.floor(armX);
        const sourceY = Math.floor(armY + breath * clampWeight((72 - armY) / 26));
        const target = (y * width + frameX + x) * 4;
        if (sourceX >= 0 && sourceX < body.width && sourceY >= 0 && sourceY < height) {
          const source = (sourceY * body.width + sourceX) * 4;
          body.pixels.copy(pixels, target, source, source + 4);
        }
        if (x < lanyard.width) {
          const badgeRow = Math.floor(y + .5 + breath * clampWeight((72 - y) / 26));
          const badge = (badgeRow * lanyard.width + x) * 4;
          if (lanyard.pixels[badge + 3]) lanyard.pixels.copy(pixels, target, badge, badge + 4);
        }
      }
    }

    drawHead(sheet, head, frameX);
  }

  return sheet;
}

export function drawRevealIdleSheet(body: RgbaPng, head: RgbaPng): RgbaPng {
  const frameWidth = bodyGrid.width + 6;
  const width = frameWidth * 2;
  const { height } = body;
  const pixels = Buffer.alloc(width * height * 4);
  const sheet = { width, height, pixels };

  for (let y = 0; y < height; y += 1) {
    const row = y * body.width * 4;
    const frameRow = y * width * 4;
    body.pixels.copy(pixels, frameRow, row, row + body.width * 4);
    body.pixels.copy(pixels, frameRow + frameWidth * 4, row, row + body.width * 4);
  }

  // The breath raises only the middle of the shirt by one pixel.
  for (let y = 47; y < 63; y += 1) {
    for (let x = 12; x < 38; x += 1) {
      const torso = clampWeight((x - 11) / 7) * clampWeight((39 - x) / 6);
      const rise = Math.round(torso * clampWeight((y - 46) / 4) * clampWeight((64 - y) / 10));
      const source = ((y + rise) * body.width + x) * 4;
      const target = (y * width + frameWidth + x) * 4;
      body.pixels.copy(pixels, target, source, source + 4);
    }
  }

  drawHead(sheet, head, 0);
  drawHead(sheet, head, frameWidth);
  return sheet;
}
