// Makes the smaller copies of src/assets/images that src/utils/images.ts serves. Run after adding a picture.
import { mkdir, readdir, rm } from "node:fs/promises";
import sharp from "sharp";

const source = "src/assets/images";
const out = { thumbs: "src/assets/thumbs", wide: "src/assets/wide" };

for (const folder of Object.values(out)) {
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
}

for (const file of await readdir(source)) {
  const name = file.replace(/\.webp$/, "");
  const { width, height } = await sharp(`${source}/${file}`).metadata();

  // Phone screenshots are only shown whole.
  if (name !== "portfolio" && !name.startsWith("phone-")) {
    // The largest 16:10 piece, from the top middle, as the page shows it.
    const cropWidth = Math.min(width, Math.round(height * 1.6));
    const crop = {
      left: Math.round((width - cropWidth) / 2),
      top: 0,
      width: cropWidth,
      height: Math.min(height, Math.round(cropWidth / 1.6)),
    };
    for (const size of [400, 660, 1000, 1200]) {
      const w = Math.min(size, cropWidth);
      await sharp(`${source}/${file}`)
        .extract(crop)
        .resize(w)
        .webp({ quality: 80 })
        .toFile(`${out.thumbs}/${name}-${w}.webp`);
    }
  }

  for (const size of name === "portfolio" ? [200, 400, 600, 800] : [480, 660, 1040, 1440]) {
    const w = Math.min(size, width);
    await sharp(`${source}/${file}`)
      .resize(w)
      .webp({ quality: 80 })
      .toFile(`${out.wide}/${name}-${w}.webp`);
  }
}
