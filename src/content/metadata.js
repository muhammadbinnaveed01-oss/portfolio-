import { work } from "./work.js";
import { faqSchema } from "./faq.js";

const SITE_URL = "https://muhammad-bin-naveed.vercel.app";
const SITE_NAME = "Muhammad Bin Naveed — Full Stack MERN & Frontend Developer";
const OG_IMAGE = `${SITE_URL}/og-image.webp`;

export const PAGE_META = {
  missing: {
    title: "Page not found | Muhammad Bin Naveed",
    description: "Browse the portfolio of Muhammad Bin Naveed.",
    canonical: SITE_URL + "/404",
    keywords: "",
  },
  home: {
    title: "Muhammad Bin Naveed | Full Stack MERN & AI SEO Developer",
    description:
      "Portfolio of Muhammad Bin Naveed — Full Stack MERN & React developer specializing in SEO, GEO, AEO, and workflow automation for UK and global brands.",
    canonical: `${SITE_URL}/`,
    keywords:
      "Muhammad Bin Naveed, Full Stack MERN Developer, Frontend Developer, AI SEO Specialist, GEO, AEO, Generative Engine Optimization, Answer Engine Optimization, React Developer, Lahore Pakistan",
  },
  about: {
    title:
      "About Muhammad Bin Naveed — Full Stack MERN & Frontend Developer | Skills & Experience",
    description:
      "Learn about Muhammad Bin Naveed — a Full Stack MERN & Frontend Developer with 1 year of experience and expertise in React.js, Node.js, MongoDB, and Tailwind CSS. Certified developer with real-world project experience.",
    canonical: `${SITE_URL}/About`,
    keywords:
      "About Muhammad Bin Naveed, Full Stack MERN & Frontend Developer, React.js Developer, Full Stack Developer Pakistan, Web Development Experience",
  },
  project: {
    title:
      "Projects by Muhammad Bin Naveed — Real-World MERN & Frontend Applications",
    description:
      "Explore real-world web projects built by Muhammad Bin Naveed including MERN applications, business websites, and frontend experiences built with React, Vite, Node.js, and PHP-backed forms.",
    canonical: `${SITE_URL}/Project`,
    keywords:
      "Muhammad Bin Naveed Projects, Full Stack MERN Projects, Frontend Projects, React Projects, Full Stack Web Apps, Click2Print, IQX World, Portfolio Projects",
  },
  contact: {
    title:
      "Contact Muhammad Bin Naveed — Hire a Full Stack MERN & Frontend Developer",
    description:
      "Get in touch with Muhammad Bin Naveed for web development projects, collaborations, or freelance work. A Full Stack MERN & Frontend Developer with 1 year of experience, available for React.js and full stack projects.",
    canonical: `${SITE_URL}/Contact`,
    keywords:
      "Contact Muhammad Bin Naveed, Hire Full Stack MERN & Frontend Developer, Freelance Frontend Developer Lahore, React Developer for Hire",
  },
};

// ── JSON-LD structured data ──
const PERSON_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Muhammad Bin Naveed",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/muhammad.webp`,
  jobTitle: "Full Stack MERN Developer & AI-Augmented SEO Specialist",
  description:
    "Full Stack MERN & Frontend Developer and AI-augmented SEO, GEO & AEO specialist with 1+ year of experience, building fast React and Node.js web applications. Based in Lahore, Pakistan.",
  email: "muhammadbinnaveed01@gmail.com",
  telephone: "+923215081609",
  address: {
    "@type": "PostalAddress",
    streetAddress: "E-858 D-2 Bilal Street, Abusar Chowk, Ali Park, Badia Road",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  sameAs: [
    "https://www.linkedin.com/in/muhammad-bin-naveed-236409252",
    "https://www.facebook.com/share/1B8xo1mvwx",
    "https://www.instagram.com/musilmuham",
  ],
  knowsAbout: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MERN Stack",
    "Tailwind CSS",
    "Vite",
    "Three.js",
    "REST APIs",
    "Full Stack Development",
    "SEO",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "Web Performance Optimization",
    "Workflow Automation",
  ],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "EVS Training Institute",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
    },
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "MERN Stack Full Stack Web Development Certification",
    credentialCategory: "Certificate",
    recognizedBy: { "@type": "Organization", name: "EVS Training Institute" },
    dateCreated: "2026-01-25",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Project inquiries",
    email: "muhammadbinnaveed01@gmail.com",
  },
};

const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Portfolio website of Muhammad Bin Naveed — Full Stack MERN & Frontend Developer from Lahore, Pakistan with 1 year of experience.",
  author: { "@type": "Person", name: "Muhammad Bin Naveed" },
  inLanguage: "en",
};

const PROJECTS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: work.map(({ name, url, description, preview }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
        image: SITE_URL + preview,
      name,
      url,
      description,
      contributor: { "@type": "Person", name: "Muhammad Bin Naveed" },
    },
  })),
};

const FAQ_SCHEMA = faqSchema();

const PAGE_SCHEMAS = {
  home: [
    PERSON_SCHEMA,
    WEBSITE_SCHEMA,
    FAQ_SCHEMA,
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Full-stack web development and technical SEO",
      provider: { "@id": SITE_URL + "/#person" },
      areaServed: "Worldwide",
    },
  ],
  about: [PERSON_SCHEMA],
  project: [PROJECTS_SCHEMA],
  contact: [PERSON_SCHEMA],
};

export function applySEO(document, page) {
  function setMeta(name, content, attr = "name") {
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function setLink(rel, href) {
    let el = document.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", rel);
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  }

  function injectSchema(schemas, pageKey) {
    // Remove previous schema scripts for this page
    document
      .querySelectorAll(`script[data-seo-page]`)
      .forEach((s) => s.remove());
    schemas.forEach((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-page", pageKey);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }

  const meta = PAGE_META[page];
  if (!meta) return;

  // Title
  document.title = meta.title;

  // Basic meta
  setMeta("description", meta.description);
  setMeta("keywords", meta.keywords);
  setMeta("robots", page === "missing" ? "noindex, follow" : "index, follow");
  setMeta("author", "Muhammad Bin Naveed");

  // Canonical
  setLink("canonical", meta.canonical);

  // Open Graph
  setMeta("og:type", "website", "property");
  setMeta("og:title", meta.title, "property");
  setMeta("og:description", meta.description, "property");
  setMeta("og:url", meta.canonical, "property");
  setMeta("og:image", OG_IMAGE, "property");
  setMeta("og:site_name", SITE_NAME, "property");
  setMeta("og:locale", "en_US", "property");

  // Twitter Card
  setMeta("twitter:card", "summary_large_image");
  setMeta("twitter:title", meta.title);
  setMeta("twitter:description", meta.description);
  setMeta("twitter:image", OG_IMAGE);

  // JSON-LD
  const schemas = PAGE_SCHEMAS[page] || [];
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    image: { "@type": "ImageObject", url: OG_IMAGE },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL + "/",
        },
        ...(page === "home"
          ? []
          : [
              {
                "@type": "ListItem",
                position: 2,
                name: meta.title,
                item: meta.canonical,
              },
            ]),
      ],
    },
  };
  injectSchema(
    page === "missing" ? [] : [...new Set([...schemas, FAQ_SCHEMA, webPage])],
    page,
  );
}
