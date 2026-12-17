import { writeFileSync } from "node:fs";
import { work } from "../src/content/work.js";
import { PAGE_META } from "../src/content/metadata.js";
writeFileSync(
  "public/llms.txt",
  "# Muhammad Bin Naveed\n\nOfficial site: " +
    PAGE_META.home.canonical +
    "\n\nMuhammad Bin Naveed is a full-stack developer and AI-augmented SEO specialist in Lahore, Pakistan. He works part-time at IQX Intelligence Quotient and takes freelance projects in Pakistan, the UK and worldwide.\n\n## Services\n- Web development: React, Node.js and Express with MongoDB (MERN) or PostgreSQL (PERN).\n- Automation: Google Apps Script and API integrations.\n- Technical SEO: React rendering audits, indexing checks and structured data.\n- AI search marketing: keyword clustering, generative engine optimization (GEO) and answer engine optimization (AEO).\n\n## Pages\n" +
    Object.values(PAGE_META)
      .filter((p) => p !== PAGE_META.missing)
      .map((p) => "- [" + p.title + "](" + p.canonical + ")")
      .join("\n") +
    "\n\n## Project contributions\n" +
    work
      .map((p) => "- [" + p.name + "](" + p.url + ") — " + p.description)
      .join("\n") +
    "\n\n## Contact\n[Hire Muhammad on WhatsApp](https://wa.me/923215081609)\nmuhammadbinnaveed01@gmail.com | " +
    PAGE_META.contact.canonical +
    "\n",
);
