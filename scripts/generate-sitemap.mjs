import { writeFileSync as save, mkdirSync } from "node:fs";
import sharp from "sharp";
import { PAGE_META as pages } from "../src/content/metadata.js";
const base = pages.home.canonical;
const date = "2026-12-17";
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
const ns = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
const maps = ["sitemap.xml", "image-sitemap.xml"];
save(
  "public/sitemap.xml",
  xml +
    "<urlset " +
    ns +
    ">\n" +
    Object.entries(pages)
      .filter(([k]) => k !== "missing")
      .map(
        ([key, p]) =>
          "<url><loc>" +
          p.canonical +
          "</loc><lastmod>" +
          date +
          "</lastmod><changefreq>monthly</changefreq><priority>" +
          (key === "home" ? "1.0" : "0.8") +
          "</priority></url>",
      )
      .join("\n") +
    "\n</urlset>",
);
save(
  "public/sitemap-index.xml",
  xml +
    "<sitemapindex " +
    ns +
    ">\n" +
    maps
      .map(
        (m) =>
          "<sitemap><loc>" +
          base +
          m +
          "</loc><lastmod>" +
          date +
          "</lastmod></sitemap>",
      )
      .join("\n") +
    "\n</sitemapindex>",
);
save(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /private/\nDisallow: /test/\nDisallow: /staging/\nDisallow: /drafts/\nDisallow: /assets/*.map\n\n" +
    ["sitemap-index.xml", ...maps]
      .map((m) => "Sitemap: " + base + m)
      .join("\n") +
    "\n",
);
mkdirSync("public/icons", { recursive: true });
const icons = [];
for (const size of [192, 512]) {
  const src = "/icons/icon-" + size + ".png";
  await sharp("public/faveicon.png")
    .resize(size, size, { fit: "contain" })
    .png()
    .toFile("public" + src);
  icons.push({ src, sizes: size + "x" + size, type: "image/png" });
}
save(
  "public/site.webmanifest",
  JSON.stringify(
    {
      name: "Muhammad Bin Naveed Portfolio",
      short_name: "MB Naveed",
      start_url: "/",
      display: "standalone",
      theme_color: "#0a0a0f",
      background_color: "#0a0a0f",
      icons,
    },
    null,
    2,
  ),
);
save(
  "public/humans.txt",
  "Muhammad Bin Naveed | Full-stack developer and AI-augmented SEO, GEO and AEO specialist, Lahore, Pakistan\nBuilt with React, Vite, Tailwind CSS and Motion. Static HTML with React hydration.\nContact: muhammadbinnaveed01@gmail.com\n",
);
const png = await sharp("public/faveicon.png").resize(64, 64).png().toBuffer();
const header = Buffer.from(
  "00000100010040400000010020000000000016000000",
  "hex",
);
header.writeUInt32LE(png.length, 14);
save("public/favicon.ico", Buffer.concat([header, png]));
save(
  "public/favicon.svg",
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,' +
    png.toString("base64") +
    '"/></svg>',
);
// Render the sharing card from the same transparent portrait as the site.
const frame = Buffer.from(`<svg width="376" height="376" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky" x2="0" y2="1">
    <stop stop-color="#497db5"/><stop offset="1" stop-color="#30225e"/>
  </linearGradient></defs>
  <circle cx="188" cy="188" r="187" fill="url(#sky)" stroke="#beadff" stroke-width="2"/>
</svg>`);
const portrait = await sharp("public/muhammad.webp").resize(368)
  .composite([{ input: Buffer.from('<svg width="368" height="368" xmlns="http://www.w3.org/2000/svg"><circle cx="184" cy="184" r="184"/></svg>'), blend: "dest-in" }])
  .png().toBuffer();
await sharp("public/og-image.webp").composite([
  { input: frame, left: 770, top: 75 },
  { input: portrait, left: 774, top: 79 },
]).jpeg({quality: 91, chromaSubsampling: "4:4:4"}).toFile("public/og-image.jpg");
