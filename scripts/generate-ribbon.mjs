// Render the brand waveform once, not on every visitor's GPU. Black is transparent
// with screen blending; the same artwork can be inverted for the paper theme.
import sharp from "sharp";

const scale = 2;
const width = 1600 * scale;
const height = 850 * scale;
const light = new Float32Array(width * height * 3);
let seed = 89602;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}

function curve(points, x) {
  const i = Math.floor(x);
  const t = x - i;
  const a = points[Math.max(0, i - 1)];
  const b = points[i];
  const c = points[i + 1];
  const d = points[Math.min(points.length - 1, i + 2)];
  return b + t * 0.5 * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
}

function dot(x, y, color, energy) {
  if (x < 0 || x >= width || y < 0 || y >= height) return;
  const i = (y * width + x) * 3;
  light[i] += energy * color[0];
  light[i + 1] += energy * color[1];
  light[i + 2] += energy * color[2];
}

function spark(x, y, r, color, power) {
  const radius = Math.ceil(r * 2.8);
  for (let i = -radius; i <= radius; i++) {
    for (let j = -radius; j <= radius; j++) {
      dot(x + i, y + j, color, power * Math.exp(-(i * i + j * j) / (r * r)));
    }
  }
}

const sides = [
  [
    [[425, 319, 368, 495, 549, 548, 592, 653, 672],
     [503, 543, 476, 424, 482, 568, 620, 640, 671], [0.06, 0.63, 2.2]],
    [[468, 438, 402, 429, 499, 537, 596, 624, 675],
     [681, 604, 492, 497, 555, 620, 638, 660, 676], [0.14, 0.14, 1.25]],
    [[580, 523, 424, 421, 528, 610, 630, 662, 674],
     [357, 390, 497, 565, 570, 583, 627, 653, 674], [0.25, 0.12, 1.05]],
  ],
  [
    [[445, 329, 349, 456, 534, 572, 618, 659, 676],
     [532, 499, 435, 404, 458, 559, 624, 644, 676], [1.8, 0.29, 0.41]],
    [[385, 432, 393, 420, 494, 549, 573, 631, 674],
     [668, 560, 487, 487, 584, 620, 654, 671, 676], [0.75, 0.085, 0.96]],
    [[513, 451, 383, 432, 556, 587, 607, 637, 674],
     [268, 347, 482, 526, 547, 579, 610, 656, 674], [0.89, 0.11, 0.55]],
  ],
];

for (const [side, layers] of sides.entries()) {
  const violet = [0.55, 0.27, 1.72];
  for (const [layer, [top, bottom, edge]] of layers.entries()) {
    // Each layer is a twisted sheet of very fine threads. Folds concentrate
    // the light where the distance between adjacent threads approaches zero.
    const threads = Array.from({ length: 1750 }, (_, i) => {
      const u = rand();
      const energy = (0.005 + rand() ** 7 * 0.12) * [1, 0.65, 0.26][layer];
      return {
        u: (1 - Math.cos(Math.PI * u)) / 2,
        phase: rand() * 6.28,
        drift: rand() ** 5 * 30 + rand() * 1.6,
        energy: i % 103 === 0 ? energy * 5 : energy,
      };
    });
    for (let q = 0; q < width / 2; q++) {
      const x = side ? width - 1 - q : q;
      const t = q / (100 * scale);
      const a = curve(top, t);
      const b = curve(bottom, t);
      const bend = Math.sin(t * 1.33 + layer * 2 + side) * 46;
      const opacity = 1 - Math.min(1, t / 7.8) ** 2;
      const hue = Math.min(1, Math.max(0, (t - 1.1) / 2.7));
      const color = edge.map((c, i) => (1 - hue) * c + hue * violet[i]);
      for (const { u, phase, drift, energy } of threads) {
        const y = a + (b - a) * u + Math.sin(u * Math.PI) * bend
          + Math.sin(t * 1.65 + phase) * drift;
        const value = energy * opacity * (1.1 + 0.42 * Math.sin(t * 3.1 + phase))
          * (layer === 0 && u < 0.012 ? 3.2 : 1);
        const py = y * scale;
        dot(x, Math.floor(py), color, value * (1 - (py % 1)));
        dot(x, Math.ceil(py), color, value * (py % 1));
        if (rand() < 0.002) {
          const dy = (rand() - 0.5) * rand() ** 2 * 300;
          spark(x, Math.round(py + dy), 0.52 + rand() ** 4 * 1.05, color, opacity * rand() ** 2 * 1.4);
        }
      }
    }
  }
}

for (let i = 0; i < 3600; i++) {
  const x = Math.floor(rand() * width);
  const y = Math.floor(rand() * height);
  const color = x < width / 2 ? [0.48, 0.67, 1] : [1, 0.58, 0.82];
  spark(x, y, 0.55 + rand() ** 5 * 1.38, color, 0.06 + rand() ** 6 * 0.9);
}

const raw = { width, height, channels: 3 };
const base = Buffer.from(light.map((v) => 255 * (1 - Math.exp(-v))));
for (const [radius, amount] of [[5, 0.73], [30, 1.15], [135, 2.45]]) {
  const bloom = await sharp(base, { raw }).blur(radius * scale).raw().toBuffer();
  for (let i = 0; i < light.length; i++) light[i] += (bloom[i] / 255) * amount;
}
for (let i = 0; i < light.length; i += 3) {
  const grain = 1 + (rand() - 0.5) * 0.13;
  for (let c = 0; c < 3; c++) {
    base[i + c] = 255 * (1 - Math.exp(-light[i + c] * grain));
  }
}
const result = await sharp(base, { raw }).webp({ quality: 90 }).toFile("public/brand/ribbon.webp");
console.log(`Brand waveform: ${result.width}×${result.height}, ${result.size} bytes`);
