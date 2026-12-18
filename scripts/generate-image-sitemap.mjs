import { writeFileSync, readdirSync } from "node:fs";
import { PAGE_META } from "../src/content/metadata.js";
import { work } from "../src/content/work.js";
const base = PAGE_META.home.canonical;
const profile = ["/muhammad.webp", "Muhammad Bin Naveed"];
const previews = work.map(({ preview, name }) => [
  preview,
  name + " homepage preview",
]);
const images = {
  contact: [["/portrait-128.webp", "Muhammad Bin Naveed"]],
  home: [
    ...previews,
    ...readdirSync("public/studio").map((file) => [
      (file.startsWith("service-hero-") ? "/thumbs/" : "/studio/") + file,
      file.replace(".webp", "").replaceAll("-", " "),
    ]),
    profile,
    ["/og-image.jpg", "Muhammad Bin Naveed, AI-Augmented SEO, GEO and AEO Specialist and Full Stack Web Developer"],
    ["/portrait-320.webp", "Muhammad Bin Naveed"],
    ["/mobile-intro.webp", "Mobile introduction"],
  ],
  about: [
    profile,
    ["/portrait-320.webp", "Muhammad Bin Naveed"],
    ...previews.filter((_,index) => [0,1,3,4].includes(index)),
  ],
  project: [
    profile,
    ...work.map(({ preview, name }) => [preview, name + " homepage preview"]),
  ],
};
writeFileSync(
  "public/image-sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    Object.entries(images)
      .map(
        ([key, list]) =>
          "<url><loc>" +
          PAGE_META[key].canonical +
          "</loc>\n" +
          list
            .map(
              ([src, title]) =>
                "<image:image><image:loc>" +
                new URL(src, base).href +
                "</image:loc><image:title>" +
                title +
                "</image:title><image:caption>" +
                title +
                " in the portfolio of Muhammad Bin Naveed</image:caption></image:image>",
            )
            .join("\n") +
          "\n</url>",
      )
      .join("\n") +
    "\n</urlset>",
);
