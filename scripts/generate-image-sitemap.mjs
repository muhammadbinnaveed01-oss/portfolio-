import { writeFileSync, readFileSync, readdirSync } from "node:fs";
import { PAGE_META } from "../src/content/metadata.js";
import { work } from "../src/content/work.js";
const base = PAGE_META.home.canonical;
const profile = ["/muhammad.webp", "Muhammad Bin Naveed"];
const previews = ["projects_hom_intro", "ParallaxGallery"].flatMap((file) =>
  Array.from(
    readFileSync("src/Component/" + file + ".jsx", "utf8").matchAll(
      /src: "([^"]+)", alt: "([^"]+)"/g,
    ),
    (m) => [m[1], m[2]],
  ),
);
const images = {
  contact: [profile],
  home: [
    ...previews,
    ...readdirSync("public/studio").map((file) => [
      "/studio/" + file,
      file.replace(".webp", "").replaceAll("-", " "),
    ]),
    ["/previews/click2print.pk.webp", "Click2Print design comparison"],
    profile,
    ["/og-image.webp", "Developer portfolio"],
    ["/project_logo/mobilehero.webp", "Mobile introduction"],
  ],
  about: [
    ["/project_logo/apps.webp", "Developer workspace"],
    ["/project_logo/fallback.jpg", "About page video poster"],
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
