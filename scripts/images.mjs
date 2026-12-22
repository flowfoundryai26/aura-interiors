import sharp from "sharp";
import { readdir, mkdir, writeFile, copyFile } from "node:fs/promises";
await mkdir("public/photos", { recursive: true });
const sizes = {};
for (const file of await readdir("assets")) {
  if (!/\.(jpe?g|webp|png|avif)$/i.test(file)) continue;
  const key = file.split(".")[0];
  const input = sharp("assets/" + file).rotate();
  const { width, height } = await input.metadata();
  const widths = [480, 800, 1280, 1920, 2560]
    .filter((w) => w < width)
    .concat(Math.min(2560, width));
  sizes[key] = { width, height, widths };
  for (const w of widths)
    await input
      .clone()
      .resize(w)
      .webp({ quality: 83 })
      .toFile("public/photos/" + key + "-" + w + ".webp");
}
await writeFile(
  "src/config/photos.json",
  JSON.stringify(sizes, null, 2) + "\n",
);
for (const font of ["inter", "playfair-display"])
  await copyFile(
    "node_modules/@fontsource-variable/" + font + "/LICENSE",
    "public/" + font + "-license.txt",
  );
await sharp("assets/hero.jpg")
  .resize(1200, 630)
  .jpeg({ quality: 88 })
  .toFile("public/photos/share.jpg");
