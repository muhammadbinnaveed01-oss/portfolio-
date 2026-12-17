import { writeFileSync } from "node:fs";
import { work } from "../src/content/work.js";
import { PAGE_META } from "../src/content/metadata.js";
writeFileSync(
  "public/llms.txt",
  "# Muhammad Bin Naveed\n\nOfficial site: " +
    PAGE_META.home.canonical +
    "\n\nFull-stack developer in Lahore, Pakistan serving local and international clients including the UK.\n\n## Services\nReact and MERN web applications, interactive 3D interfaces, PHP and Google API automation, technical SEO and structured content for search and AI discovery.\n\n## Pages\n" +
    Object.values(PAGE_META)
      .filter((p) => p !== PAGE_META.missing)
      .map((p) => "- [" + p.title + "](" + p.canonical + ")")
      .join("\n") +
    "\n\n## Project contributions\n" +
    work
      .map((p) => "- [" + p.name + "](" + p.url + ") — " + p.description)
      .join("\n") +
    "\n\n## Contact\nmuhammadbinnaveed01@gmail.com | " +
    PAGE_META.contact.canonical +
    "\n",
);
