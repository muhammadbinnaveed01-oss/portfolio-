import { mkdirSync, readdirSync } from "node:fs";
import sharp from "sharp";

mkdirSync("public/thumbs", { recursive: true });
for (const size of [128, 320]) {
  await sharp("public/muhammad.webp")
    .resize(size).webp({ quality: 85 })
    .toFile("public/portrait-" + size + ".webp");
}
await sharp("public/project_logo/mobilehero.webp")
  .resize(1024).webp({ quality: 78 }).toFile("public/mobile-intro.webp");
for (const file of readdirSync("public/studio").filter(f => f.startsWith("service-hero-"))) {
  await sharp("public/studio/" + file)
    .resize(360, 240, { fit: "cover" }).webp({ quality: 81 })
    .toFile("public/thumbs/" + file);
}

