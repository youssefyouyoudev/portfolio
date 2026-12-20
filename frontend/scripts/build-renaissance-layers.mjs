// Run from frontend with node scripts/build-renaissance-layers.mjs.
// Generate only the mathematical lighting ramps. Photography and the WebGL
// sculpture remain independent. Small textures avoid cold GPU gradient setup.
import sharp from "sharp";

async function layer(name, width, height, paint) {
  const data = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const rgba = paint(x / (width - 1), y / (height - 1));
      data.set(rgba.map(Math.round), (y * width + x) * 4);
    }
  }
  await sharp(data, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true })
    .toFile(`public/brand/${name}.webp`);
}

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
for (const mode of ["light", "dark"]) {
  const dark = mode === "dark";
  const paper = dark ? [7, 20, 16] : [252, 248, 241];
  const surface = dark ? [14, 32, 26] : [247, 243, 235];
  await layer(`form-${mode}`, 128, 128, (x, y) => [
    ...mix(surface, paper, 0.3 * x + 0.7 * y),
    255,
  ]);
  await layer(`fade-${mode}`, 2, 256, (_, y) => [...paper, 255 * (1 - y)]);
  await layer(`edge-${mode}`, 256, 2, (x) => [...paper, 255 * (1 - x)]);
  // Warm key, brushed reflection and contact shadow for the workstation.
  await layer(`desk-${mode}`, 384, 192, (x, y) => {
    const pool = (cx, cy, w, h) =>
      Math.max(0, 1 - Math.hypot((x - cx) / w, (y - cy) / h));
    const wash =
      Math.max(0, 1 - Math.abs(0.84 * x + 0.16 * y - 0.47) / 0.13) *
      (dark ? 21 : 65);
    const glow = dark ? 69 * pool(0.63, 0.72, 0.27, 0.76) : 0;
    const shadow = dark
      ? 244 * pool(0.59, 0.83, 0.4, 0.1)
      : 88 * pool(0.59, 0.84, 0.39, 0.08);
    const color = mix(
      dark ? [135, 197, 179] : [255, 255, 255],
      [223, 170, 89],
      glow / (wash + glow || 1),
    );
    return [
      ...mix(
        color,
        dark ? [3, 11, 9] : [39, 23, 11],
        shadow / (wash + glow + shadow || 1),
      ),
      Math.min(255, wash + glow + shadow),
    ];
  });
  // 125/127 degree diagonal wash and an elliptical pool of reflected light.
  await layer(`studio-${mode}`, 384, 192, (x, y) => {
    const t = x * 0.77 + y * 0.23;
    const base = dark
      ? t < 0.53
        ? mix([9, 21, 17], [25, 48, 41], t / 0.53)
        : mix([25, 48, 41], [7, 18, 15], (t - 0.53) / 0.47)
      : mix(paper, [247, 243, 235], t);
    const radius =
      Math.hypot((x - 0.55) / 0.55, (y - 1.05) / 1.05) / Math.SQRT2;
    const halo = (Math.max(0, 1 - radius / 0.55) * (dark ? 61 : 66)) / 255;
    return [...mix(base, dark ? [212, 154, 72] : [199, 146, 74], halo), 255];
  });
}
await layer("header-lighting", 192, 64, (x, y) => [
  210,
  175,
  118,
  30 *
    Math.max(0, 1 - Math.hypot((x - 0.85) / 0.85, y - 1) / (0.56 * Math.SQRT2)),
]);
await layer("shelf-shadow", 192, 32, (x, y) => [
  27,
  14,
  0,
  206 * Math.max(0, 1 - Math.hypot(x - 0.5, y - 0.5) / (0.69 * Math.SQRT1_2)),
]);

// Low-angle aluminium deck with recessed key rows and a milled touchpad.
await layer("keyboard", 900, 132, (x, y) => {
  const v = 142 + 62 * Math.sin(x * 3.2) + 23 * Math.cos(x * 6.4) + 27 * x;
  const metal = [v + 8, v, v - 10];
  if (x < 0.07 || x > 0.93) {
    if (
      Math.abs(x - 0.5) < 0.48 &&
      y < 0.65 &&
      y > 0.07 &&
      Math.round(x * 450) % 2 &&
      Math.round(y * 66) % 2
    )
      return [85, 82, 79, 255];
    return [...metal, 255];
  }
  if (y < 0.06 || y > 0.65) {
    const pad = Math.abs(x - 0.5);
    return [
      ...metal.map(
        (c) =>
          c -
          (pad < 0.145 && y > 0.69 && y < 0.97
            ? pad > 0.142 || y < 0.705 || y > 0.95
              ? 53
              : 10
            : 0),
      ),
      255,
    ];
  }
  const row = Math.floor((y - 0.06) * 10);
  const u = (x - 0.07) * 17.5 + (row % 2) * 0.35;
  const gap = u % 1 < 0.06 && !(row === 5 && Math.abs(x - 0.47) < 0.145);
  if (gap || ((y - 0.06) * 10) % 1 < 0.13) return [...metal, 255];
  const key = 18 + Math.round(y * 13) + (u % 1 < 0.13 ? 13 : 0);
  return [key, key + 1, key + 2, 255];
});
