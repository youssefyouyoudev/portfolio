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
