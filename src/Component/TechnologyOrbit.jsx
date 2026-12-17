import { useState } from "react";
import { ArrowUpRight, Pause, Play, Layers } from "lucide-react";
import {
  SiReact,
  SiPhp,
  SiWordpress,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiJavascript,
  SiPostgresql,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import "./technologyOrbit.css";

const tools = [
  [
    Layers,
    "MERN",
    "#e4cbff",
    "Full-stack development",
    "MongoDB, Express, React and Node.js connect an interactive interface to a database. I used this stack for the original Faiz Alam Faizi portfolio.",
    "website-development",
    "Faiz Alam Faizi",
    "faizalamfaizi.com",
  ],
  [
    SiReact,
    "React",
    "#61dafb",
    "Interactive interfaces",
    "Reusable components keep product pages, quote forms and navigation consistent across a large printing catalog.",
    "website-development",
    "Click2Print",
    "click2print.pk",
  ],
  [
    SiNodedotjs,
    "Node.js",
    "#91e773",
    "Server-side JavaScript",
    "Node.js handles requests behind a website, from loading portfolio entries to processing form submissions.",
    "business-automation",
    "Faiz Alam Faizi",
    "faizalamfaizi.com",
  ],
  [
    SiMongodb,
    "MongoDB",
    "#55e195",
    "Flexible data",
    "MongoDB stores content as documents, so portfolio entries can have different links, images and project details.",
    "business-automation",
    "Faiz Alam Faizi",
    "faizalamfaizi.com",
  ],
  [
    SiExpress,
    "Express",
    "#f5f5ff",
    "Web APIs",
    "Express routes requests between a React interface and the server. It powers the API in my original MERN portfolio build.",
    "website-development",
    "Faiz Alam Faizi",
    "faizalamfaizi.com",
  ],
  [
    SiPhp,
    "PHP",
    "#bcb2ff",
    "Customer inquiries",
    "A PHP form handler receives the details customers submit when they ask about freight and haulage services.",
    "website-development",
    "AI Transport",
    "www.aitransportltd.co.uk",
  ],
  [
    SiWordpress,
    "WordPress",
    "#87ceff",
    "Publishing & search",
    "WordPress lets editors organise articles, manage page titles and publish updates without editing code.",
    "seo-services",
    "News example",
    "ognews.pk",
  ],
  [
    SiJavascript,
    "JavaScript",
    "#ffe061",
    "Social campaigns",
    "JavaScript can check registration fields as people complete a form after following a campaign link.",
    "social-media-marketing",
    "Event example",
    "event.tralionex.pk",
  ],
  [
    SiTailwindcss,
    "Tailwind CSS",
    "#42e6eb",
    "Brand identity",
    "Shared typography, spacing and colour choices keep a brand recognisable across screen sizes. I use Tailwind throughout this portfolio.",
    "branding",
    "Portfolio projects",
    "/Project",
  ],
  [
    SiPostgresql,
    "PostgreSQL",
    "#7db8ff",
    "Business systems",
    "A relational database can connect clients, projects, time entries and invoices so reports use the same records.",
    "business-automation",
    "CRM example",
    "h9crm.com",
  ],
  [
    SiVite,
    "Vite",
    "#d497ff",
    "E-commerce",
    "Vite builds the production files for React storefronts and service sites. I use it to ship the Click2Print product catalog.",
    "ecommerce-development",
    "Click2Print",
    "click2print.pk",
  ],
];

export default function TechnologyOrbit() {
  const [selected, select] = useState(0);
  const [paused, pause] = useState(false);
  const [Icon, label, color, topic, description, image, link, host] =
    tools[selected];
  return (
    <section className="solar" aria-labelledby="solarTitle">
      <div className="studioWrap solarLayout">
        <header>
          <small>01 / Technology & projects</small>
          <h2 id="solarTitle">
            My technology <em>stack</em>
          </h2>
          <p>Select an icon to explore what it does.</p>
        </header>
        <div
          className={"system" + (paused ? " stopped" : "")}
          role="group"
          aria-label="Choose a technology"
        >
          <button
            className="sun"
            onClick={() => select(0)}
            aria-pressed={selected === 0}
          >
            <Layers />
            MERN
          </button>
          {[
            [1, 2, 3, 4],
            [5, 6, 7, 8, 9, 10],
          ].map((ids, ring) => (
            <div key={ring} className={"path path" + ring}>
              {ids.map((id, i) => {
                const [Logo, name, tint] = tools[id];
                return (
                  <div
                    className="spoke"
                    key={name}
                    style={{
                      "--angle":
                        (360 * i) / ids.length + (ring ? 10 : 45) + "deg",
                      "--tint": tint,
                    }}
                  >
                    <div className="planet">
                      <button
                        title={name}
                        aria-label={name}
                        onClick={() => select(id)}
                        aria-pressed={selected === id}
                      >
                        <Logo />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
          <button
            className="orbitSwitch"
            aria-label={paused ? "Resume orbit" : "Pause orbit"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        </div>
        <article className="solarInfo" aria-live="polite" aria-atomic="true">
          <div className="solarTitle" style={{ color }}>
            <Icon />
            <h3>{label}</h3>
          </div>
          <p>{description}</p>
          <a
            href={host.startsWith("/") ? host : "https://" + host + "/"}
            target={host.startsWith("/") ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            <img
              loading="lazy"
              width="108"
              height="76"
              src={"/studio/service-hero-" + image + "-v1.webp"}
              alt=""
            />
            <span>
              <strong>{topic}</strong>
              {link}
            </span>
            <ArrowUpRight size={20} />
          </a>
        </article>
      </div>
    </section>
  );
}
