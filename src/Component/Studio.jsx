import { useState } from "react";
import {
  ArrowRight,
  ChevronsLeftRight,
  Monitor,
  Search,
  Palette,
  ShoppingBag,
  Workflow,
  Megaphone,
  CodeXml,
  Atom,
  Database,
  Pause,
  Play,
  Check,
} from "lucide-react";
import "./studio.css";

const topics = [
  [
    Monitor,
    "Website development",
    "website-development",
    "Mobile layouts and clear paths to a quote.",
    "Click2Print",
    "click2print.pk",
  ],
  [
    Search,
    "Search visibility",
    "seo-services",
    "Searchable pages for local and global audiences.",
    "Tralionex",
    "tralionex.pk",
  ],
  [
    Palette,
    "Brand identity",
    "branding",
    "Consistent typography, imagery and colour.",
    "IQX Solutions",
    "iqx.world",
  ],
  [
    ShoppingBag,
    "E-commerce",
    "ecommerce-development",
    "Product discovery, shopping carts and checkout.",
    "EcoPure",
    "ecopure.com.pk",
  ],
  [
    Workflow,
    "Business systems",
    "business-automation",
    "Connect leads, tasks, time logs and invoices.",
    "H9CRM",
    "h9crm.com",
  ],
  [
    Megaphone,
    "Social media",
    "social-media-marketing",
    "Campaign pages that connect posts to event signups.",
    "Tralionex Events",
    "event.tralionex.pk",
  ],
];
const stacks = [
  [
    CodeXml,
    "PHP & WordPress",
    "Business sites, blogs and custom forms.",
    "Choose this when editors need to publish pages regularly. Plan for plugin updates and backups.",
  ],
  [
    Atom,
    "React & MERN",
    "Interactive interfaces with MongoDB and Node.js.",
    "Choose this for interactive apps with flexible records, such as a catalog with different attributes per product.",
  ],
  [
    Database,
    "React & SQL",
    "Portals, dashboards and reporting tools.",
    "Choose a relational database when customers, orders and payments must stay linked across reports.",
  ],
];
const steps = [
  [
    "Discover",
    "discover-mountain-path",
    "#42baff",
    "Review the audience, goals and existing site.",
    "Audience needs",
    "Success criteria",
    "I review where visitors get stuck and identify the most important action on each page.",
  ],
  [
    "Define",
    "define-summit-flag",
    "#36efd0",
    "Map pages, features and responsibilities.",
    "Page structure",
    "Milestones",
    "We agree on the page map, who supplies content and what each release includes.",
  ],
  [
    "Build",
    "build-development-laptop",
    "#cf8fff",
    "Develop the interface and test it on devices.",
    "Responsive UI",
    "Quality checks",
    "I connect forms and data, then test navigation, accessibility and page speed on mobile and desktop.",
  ],
  [
    "Launch",
    "launch-rocket",
    "#ffae53",
    "Publish the site and hand over access.",
    "Go-live checks",
    "Handover",
    "I verify the live URLs, redirects and metadata, then walk you through updates and support.",
  ],
];
function Comparison() {
  const [amount, set] = useState(48);
  return (
    <section className="studioWrap comparison">
      <div>
        <small>01 / Redesign study</small>
        <h2>
          Same business.
          <br />
          <em>Clearer choices.</em>
        </h2>
        <p>
          See how a print shop can guide customers from a list of services to a
          custom quote. Compare a sample draft with the Click2Print homepage.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-6">
          <button onClick={() => set(0)}>Before</button>
          <ArrowRight />
          <button onClick={() => set(100)}>After</button>
        </div>
      </div>
      <div>
        <div className="flex justify-between font-serif italic text-2xl mb-3">
          <span>Before ↘</span>
          <em>↙ After</em>
        </div>
        <div className="frame" style={{ "--split": 100 - amount + "%" }}>
          <div className="draft">
            <b>Click2Print</b>
            <hr />
            <strong>Welcome to our website</strong>Printing · Signage ·
            Packaging · Branding
            <br />
            About us · Services · Gallery · Contact
          </div>
          <img
            src="/previews/click2print.pk.webp"
            alt="Click2Print homepage with printing services and quote request"
            loading="lazy"
          />
          <span className="divider">
            <ChevronsLeftRight />
          </span>
          <input
            aria-label="Reveal redesigned homepage"
            type="range"
            value={amount}
            onChange={(e) => set(+e.target.value)}
          />
        </div>
        <label className="flex justify-between mt-5 text-sm" htmlFor="compare">
          Compare the designs <output>{amount}% after</output>
        </label>
        <input
          className="w-full mt-4"
          id="compare"
          type="range"
          value={amount}
          onChange={(e) => set(+e.target.value)}
        />
      </div>
    </section>
  );
}
function Technologies() {
  const [open, toggle] = useState(false);
  return (
    <section className="techBand">
      <div className="studioWrap">
        <small>02 / Technology</small>
        <h2>
          Choosing the right <em>technology</em>
        </h2>
        <p>
          Start with what visitors need to do and who will maintain the site.
        </p>
        <div className="studioGrid">
          {stacks.map(([Icon, title, desc, detail]) => (
            <article key={title} className="flex gap-4">
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
                {open && <p>{detail}</p>}
              </div>
            </article>
          ))}
        </div>
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {open ? "Hide comparison" : "Compare technologies"}{" "}
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
const tags = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "PHP",
  "Tailwind CSS",
  "GitHub",
  "Figma",
  "Vite",
  "Three.js",
  "JavaScript",
  "CSS",
  "HTML",
  "PostgreSQL",
  "WordPress",
  "REST APIs",
];
function Process() {
  const [active, select] = useState(0);
  const [paused, pause] = useState(false);
  return (
    <section className="process">
      <small>04 / How I work</small>
      <div className="machine">
        <div
          className={"ticker " + (paused ? "paused" : "")}
          aria-hidden="true"
        >
          {[tags, [...tags].reverse()].map((row, i) => (
            <div key={i}>
              {[...row, ...row].map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
        <img
          src="/studio/iqx-project-process-laptop.webp"
          loading="lazy"
          width="1500"
          height="1000"
          alt="Laptop displaying the project stages"
        />
        <div className="screen">
          <h2>Four project stages</h2>
          <div className="stages">
            {steps.map(([title, file, color, desc, a, b], i) => (
              <button
                key={title}
                aria-pressed={active === i}
                style={{ "--tone": color }}
                onClick={() => select(i)}
              >
                <img loading="lazy" src={"/studio/" + file + ".webp"} alt="" />
                <span>STAGE 0{i + 1}</span>
                <strong>{title}</strong>
                <p>{desc}</p>
                <span>
                  <Check />
                  {a}
                </span>
                <span>
                  <Check />
                  {b}
                </span>
                <span>{active === i ? "Selected" : "View stage"} →</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="stageControls">
        {steps.map(([title], i) => (
          <button
            key={title}
            aria-pressed={active === i}
            onClick={() => select(i)}
          >
            {title}
          </button>
        ))}
        <button
          className="pauseTags"
          aria-label={paused ? "Play technology tags" : "Pause technology tags"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
      <p aria-live="polite">{steps[active][6]}</p>
      <a href="/Contact">Discuss a project →</a>
    </section>
  );
}
export default function Studio() {
  return (
    <div className="studio" id="studio">
      <Comparison />
      <Technologies />
      <section className="studioWrap">
        <small>03 / Explore by topic</small>
        <h2>What are you working on?</h2>
        <div className="studioGrid">
          {topics.map(([Icon, title, file, desc, name, host]) => (
            <a
              key={title}
              href={"https://" + host + "/"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                loading="lazy"
                alt=""
                src={"/studio/service-hero-" + file + "-v1.webp"}
              />
              <Icon />
              <h3>{title}</h3>
              <p>{desc}</p>
              <span>View {name} <ArrowRight size={15} /></span>
            </a>
          ))}
        </div>
      </section>
      <Process />
    </div>
  );
}
