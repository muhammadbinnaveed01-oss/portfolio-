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

const botMessages = [
  ["We can do it!", "Let’s build!"],
  ["Professionalism", "Perfection"],
  ["Hire me", "Boost productivity"],
];

function BotShell({ side }) {
  if (side === "center") {
    return (
      <>
        <circle cx="51" cy="53" r="38" />
        <circle cx="51" cy="53" r="30" fill="#26134e" stroke="#8062bb" />
        <circle cx="51" cy="53" r="26" stroke="currentColor" strokeWidth="2" fill="none" />
        <text x="51" y="64" textAnchor="middle" fontSize="31" fontWeight="900" fill="white" stroke="none">AI</text>
      </>
    );
  }
  if (side === "right") {
    return (
      <g strokeLinejoin="round">
        <path d="M31 17H71L91 51 71 85H31L11 51Z" />
        <path d="M36 26H66L81 51 66 76H36L21 51Z" fill="#111c3c" stroke="currentColor" />
        <path d="M54 32 36 55H49L45 70 66 46H53Z" fill="currentColor" stroke="none" />
        <path d="M26 35 17 51 26 66M76 35 85 51 76 66" fill="none" stroke="#7886c7" />
      </g>
    );
  }
  return (
    <>
      <rect x="11" y="29" width="80" height="23" rx="10" fill="#373153" />
      <rect x="17" y="16" width="68" height="46" rx="20" />
      <path d="M23 40q2 15 18 15h21q14 0 17-15" fill="none" stroke="#796dbe" strokeWidth="2" />
      <path d="M42 48h18" stroke="currentColor" strokeLinecap="round" />
      <rect x="15" y="33" width="8" height="15" rx="4" fill="currentColor" />
    </>
  );
}

function DragonParts() {
  return (
    <>
      <g className="dragonTail" strokeLinejoin="round">
        <path d="M44 79C66 115 27 128 1 104" fill="none" stroke="#4c288b" strokeWidth="13" />
        <path d="M44 79C66 115 27 128 1 104" fill="none" stroke="#d0acff" strokeWidth="9" strokeDasharray="8 3" />
        <path d="M8 105L-10 88L-8 111L0 106L9 114Z" fill="#73f6ff" stroke="#855deb" />
      </g>
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? "translate(102 0) scale(-1 1)" : undefined}>
          <g className="dragonWing" strokeLinejoin="round">
            <path d="M24 50L-12 23L-50 44Q-27 48-38 73Q-16 65-13 87Q2 70 23 74Z"
              fill="#6931c4" stroke="#ceaaff" strokeWidth="3" />
            <path d="M23 54L-12 23L-37 72M-12 23L-13 86M-12 23L-50 44"
              stroke="#94efff" fill="none" />
            <path d="M-12 23L-9 12L-25 30Z" fill="#efffff" stroke="none" />
            <circle cx="-12" cy="24" r="5" fill="#82ffff" />
          </g>
        </g>
      ))}
    </>
  );
}

function OrbitBots() {
  return (
    <div className="orbitBots" aria-hidden="true">
      {["left", "center", "right"].map((side) => (
        <svg key={side} className={side} viewBox="0 0 112 112">
          <defs>
            <linearGradient id={"shell-" + side} x2=".25" y2="1">
              <stop stopColor="#fff" />
              <stop offset=".52" stopColor="#c9d3ff" />
              <stop offset="1" stopColor="#7165ae" />
            </linearGradient>
          </defs>
          <ellipse cx="53" cy={side === "center" ? 137 : 104} rx="35" ry="5" fill="currentColor" opacity=".23" />
          <g fill={"url(#shell-" + side + ")"} stroke="#19172f" strokeWidth="3">
            {side === "center" ? <DragonParts /> : (
              <>
                <rect x="32" y="87" width="17" height="16" rx="7" />
                <rect x="57" y="87" width="17" height="16" rx="7" />
              </>
            )}
            {side === "left" && (
              <>
                <rect x="29" y="55" width="48" height="39" rx="17" />
                <rect x="39" y="67" width="28" height="18" rx="6" fill="#25213e" />
                <path d="M46 74h14m-12 5h10" stroke="currentColor" strokeLinecap="round" />
              </>
            )}
            <rect x="17" y="61" width="14" height="26" rx="7" transform="rotate(16 24 74)" />
            <g className="botLook">
              <path d="M54 22V9" stroke="currentColor" />
              <circle cx="54" cy="8" r="5" fill="currentColor" />
              <g className="botSignal" fill="none" stroke="currentColor" strokeLinecap="round">
                <path d="M47 0 Q54 -6 61 0" />
                <path d="M41 -6 Q54 -17 67 -6" />
                <path d="M35 -12 Q54 -28 73 -12" />
              </g>
              <BotShell side={side} />
            </g>
            <g className="botPoint">
              <path d="M73 69l14-9" stroke="#7772ab" strokeWidth="11" strokeLinecap="round" />
              <circle cx="87" cy="60" r="7" fill="#322952" />
              <g className="botHand">
                <rect x="81" y="40" width="14" height="21" rx="7" />
                <path d="M83 44l-5-9q-1-5 5-2l2 2V21q1-7 7-3v13q12-2 6 11l-4 4Z" />
                <circle cx="89" cy="12" r="3" stroke="none" fill="currentColor" />
              </g>
            </g>
          </g>
        </svg>
      ))}
      {botMessages.map(([first, second]) => (
        <div className="botSpeech" key={first}>
          <span>{first}</span>
          <span>{second}</span>
        </div>
      ))}
    </div>
  );
}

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
          <OrbitBots />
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
