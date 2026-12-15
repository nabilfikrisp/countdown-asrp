import type { RgbaPng } from './png';

type Point = readonly [x: number, y: number];
type Color = readonly [red: number, green: number, blue: number];

export const bodyGrid = { width: 56, height: 108, x: 283, y: 104 };

const ink = [48, 30, 33] as const;
const skin = [194, 134, 110] as const;
const skinLight = [222, 162, 132] as const;
const skinShade = [154, 99, 83] as const;
const mint = [139, 189, 168] as const;
const mintLight = [184, 218, 194] as const;
const mintShade = [93, 142, 128] as const;
const fabric = [70, 66, 80] as const;
const fabricLight = [97, 91, 105] as const;
const fabricShade = [53, 47, 61] as const;

function emptyLayer(): RgbaPng {
  const { width, height } = bodyGrid;
  return { width, height, pixels: Buffer.alloc(width * height * 4) };
}

function paint(layer: RgbaPng, color: Color, points: readonly Point[]): void {
  const firstX = Math.min(...points.map(([x]) => x));
  const lastX = Math.max(...points.map(([x]) => x));
  const firstY = Math.min(...points.map(([, y]) => y));
  const lastY = Math.max(...points.map(([, y]) => y));
  for (let y = firstY; y < lastY; y += 1) {
    for (let x = firstX; x < lastX; x += 1) {
      let inside = false;
      let [previousX, previousY] = points.at(-1)!;
      for (const [nextX, nextY] of points) {
        if ((nextY > y + 0.5) !== (previousY > y + 0.5) &&
          x + 0.5 < nextX + (previousX - nextX) * (y + 0.5 - nextY) / (previousY - nextY)) {
          inside = !inside;
        }
        [previousX, previousY] = [nextX, nextY];
      }
      if (inside) layer.pixels.set([...color, 255], (y * layer.width + x) * 4);
    }
  }
}

function outline(layer: RgbaPng): void {
  const filled = Buffer.from(layer.pixels);
  const occupied = (x: number, y: number) => x >= 0 && x < layer.width && y >= 0 && y < layer.height &&
    filled.readUInt8((y * layer.width + x) * 4 + 3) > 0;
  for (let y = 0; y < layer.height; y += 1) {
    for (let x = 0; x < layer.width; x += 1) {
      if (!occupied(x, y) && (occupied(x - 1, y) || occupied(x + 1, y) || occupied(x, y - 1) || occupied(x, y + 1))) {
        layer.pixels.set([...ink, 255], (y * layer.width + x) * 4);
      }
    }
  }
}

export function drawBody(): RgbaPng {
  const layer = emptyLayer();

  // Trousers and shoes follow the slight rightward lean of the portrait.
  paint(layer, fabric, [[14, 69], [35, 69], [36, 77], [34, 89], [35, 102], [32, 104], [27, 103], [25, 88], [23, 84], [22, 101], [19, 104], [13, 103], [14, 88], [13, 77]]);
  paint(layer, fabricShade, [[26, 76], [35, 74], [34, 89], [35, 101], [31, 103], [28, 99], [26, 88], [23, 85]]);
  paint(layer, fabricLight, [[16, 75], [20, 77], [19, 88], [18, 94], [18, 100], [15, 102], [16, 89]]);
  paint(layer, ink, [[13, 101], [19, 101], [21, 103], [21, 106], [9, 106], [9, 104]]);
  paint(layer, ink, [[27, 101], [34, 101], [39, 104], [39, 106], [27, 106]]);
  paint(layer, fabricLight, [[11, 104], [18, 104], [18, 105], [11, 105]]);
  paint(layer, fabricLight, [[31, 104], [37, 104], [37, 105], [31, 105]]);

  // Arms sit behind the sleeves, and the neck continues underneath the portrait.
  paint(layer, skin, [[11, 55], [16, 57], [16, 64], [13, 70], [12, 76], [10, 80], [7, 79], [6, 76], [8, 70], [8, 63]]);
  paint(layer, skinShade, [[10, 62], [15, 63], [12, 70], [12, 76], [10, 79], [8, 79], [10, 73]]);
  paint(layer, skinLight, [[9, 66], [10, 67], [8, 75], [7, 76]]);
  paint(layer, skin, [[35, 56], [39, 57], [43, 51], [45, 46], [43, 42], [43, 39], [45, 39], [47, 42], [47, 36], [48, 35], [49, 36], [49, 40], [50, 35], [52, 35], [52, 40], [53, 37], [55, 38], [54, 44], [51, 48], [48, 55], [44, 62], [39, 63], [36, 61]]);
  paint(layer, skinShade, [[38, 58], [43, 56], [47, 49], [49, 46], [52, 44], [50, 48], [47, 56], [44, 62], [40, 62]]);
  paint(layer, skinLight, [[47, 43], [48, 41], [49, 42], [52, 40], [52, 43], [50, 45], [48, 45]]);
  paint(layer, skinShade, [[21, 40], [28, 40], [28, 47], [31, 49], [28, 53], [23, 53], [19, 48], [21, 46]]);
  paint(layer, skin, [[23, 43], [27, 43], [27, 48], [29, 49], [27, 51], [24, 51], [22, 48]]);

  // Shirt panels follow the rotated shoulder line. The collar frames the neck.
  paint(layer, mint, [[19, 46], [22, 50], [25, 52], [28, 50], [30, 46], [36, 48], [40, 52], [43, 55], [41, 62], [37, 61], [35, 58], [35, 67], [36, 71], [30, 73], [15, 72], [14, 68], [15, 58], [12, 63], [8, 61], [9, 55], [12, 50]]);
  paint(layer, mintShade, [[10, 58], [14, 57], [15, 58], [12, 63], [8, 61]]);
  paint(layer, mintShade, [[34, 53], [38, 56], [42, 56], [41, 62], [37, 61], [35, 58], [35, 67], [36, 71], [31, 72], [32, 62]]);
  paint(layer, mintLight, [[14, 50], [19, 48], [21, 52], [17, 56], [16, 62], [15, 58], [13, 57]]);
  paint(layer, mintLight, [[19, 46], [23, 50], [25, 52], [20, 54], [17, 49]]);
  paint(layer, mintLight, [[30, 46], [32, 48], [29, 54], [25, 52], [28, 50]]);
  paint(layer, mintShade, [[24, 54], [26, 54], [26, 69], [24, 70]]);
  paint(layer, ink, [[14, 71], [26, 72], [35, 71], [36, 73], [27, 75], [14, 74]]);
  paint(layer, fabricLight, [[23, 72], [27, 72], [27, 74], [23, 74]]);
  outline(layer);
  return layer;
}

export function drawLanyard(revealed: boolean): RgbaPng {
  const layer = emptyLayer();
  const colors: readonly Color[] = revealed
    ? [[67, 111, 234], [117, 75, 208], [218, 69, 84]]
    : [[221, 242, 76], [197, 224, 61], [165, 202, 56]];

  for (let step = 0; step < 9; step += 1) {
    const color = colors[Math.floor(step / 3)]!;
    const left = 19 + Math.floor(step / 2);
    const right = 29 - Math.floor(step / 2);
    const top = 50 + step;
    paint(layer, color, [[left, top], [left + 2, top], [left + 2, top + 1], [left, top + 1]]);
    paint(layer, color, [[right, top], [right + 2, top], [right + 2, top + 1], [right, top + 1]]);
  }
  paint(layer, colors[2]!, [[23, 59], [27, 59], [26, 61], [24, 61]]);
  paint(layer, ink, [[24, 60], [26, 60], [26, 62], [29, 62], [29, 70], [21, 70], [21, 62], [24, 62]]);
  paint(layer, [248, 239, 225], [[22, 63], [28, 63], [28, 69], [22, 69]]);
  paint(layer, [217, 102, 85], [[24, 64], [26, 64], [26, 66], [27, 67], [27, 68], [23, 68], [23, 67], [24, 66]]);
  return layer;
}
