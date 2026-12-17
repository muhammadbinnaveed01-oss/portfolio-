import OrbitSnake from "./OrbitSnake";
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
        <path d="M25 18H77L88 35 74 55H28L14 35Z" />
        <path d="M30 23H72L80 35 70 49H32L22 35Z" fill="#143148" stroke="currentColor" />
        <path d="M55 24 40 38H50L46 48 63 33H53Z" fill="currentColor" stroke="none" />
      </g>
    );
  }
  return (
    <>
      <rect x="11" y="29" width="80" height="22" rx="10" />
      <rect x="17" y="14" width="68" height="48" rx="20" />
      <path d="M21 35Q22 55 40 55H64Q80 55 81 35" fill="none" stroke="#7478ad" strokeWidth="2" />
      <path d="M40 48H62" stroke="currentColor" strokeLinecap="round" />
      <path d="M14 33V44M88 33V44" stroke="currentColor" strokeWidth="4" />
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

function HornedCrown() {
  return (
    <g fill="url(#orbitGold)" stroke="#794415" strokeWidth="1.5" strokeLinejoin="round">
      {[false, true].map((flip) => (
        <path key={String(flip)} transform={flip ? "translate(102 0) scale(-1 1)" : undefined}
          d="M23 24C9 1 6-35 30-14C12-19 28 6 39 20Z" />
      ))}
      <path d="M16 24Q51 4 86 24L84 34Q51 20 18 34Z" />
      <path d="M45 23 51 16 57 23 51 30Z" fill="#116459" />
    </g>
  );
}

function CrystalStaff() {
  return (
    <g strokeLinejoin="round" stroke="#834d17" strokeWidth="1.5" fill="url(#orbitGold)">
      <path d="M-6 36 17 108 22 106 0 34Z" />
      <path d="M-19 -3Q4 8 2 23L5 42-7 36-18 18-11 20Z" />
      <ellipse cx="-7" cy="22" rx="6" ry="10" transform="rotate(-20 -7 22)"
        fill="#4feaff" stroke="#fff1a6" strokeWidth="2.5" />
      <path d="M-1 46 7 43M2 54 10 51" stroke="#ffe28a" strokeWidth="4" />
    </g>
  );
}

function OrbitBots() {
  return (
    <div className="orbitBots" aria-hidden="true">
      {["left", "center", "right"].map((side) => (
        <svg key={side} className={side} viewBox="0 0 112 112">
          <defs>
            {side === "left" && (
              <linearGradient id="orbitGold" x2=".75" y2=".4">
                <stop stopColor="#fff7ac" />
                <stop offset=".45" stopColor="#e69b1e" />
                <stop offset=".74" stopColor="#fff195" />
                <stop offset="1" stopColor="#e7a327" />
              </linearGradient>
            )}
            <linearGradient id={"shell-" + side} x2=".25" y2="1">
              <stop stopColor="#fff" />
              <stop offset=".52" stopColor="#c9d3ff" />
              <stop offset="1" stopColor="#7165ae" />
            </linearGradient>
          </defs>
          <ellipse cx="53" cy={side === "center" ? 137 : side === "left" ? 112 : 104} rx="35" ry="5" fill="currentColor" opacity=".23" />
          <g className={side === "left" ? "botFloat" : undefined} fill={"url(#shell-" + side + ")"} stroke="#19172f" strokeWidth="3">
            {side === "center" && <DragonParts />}
            {side === "right" && (
              <>
                <g fill="#0c8797">
                  <rect x="32" y="80" width="17" height="23" rx="7" />
                  <rect x="54" y="80" width="17" height="23" rx="7" />
                  <path d="M24 55Q51 43 78 55L70 81H32Z" />
                </g>
                <path d="M30 75H72L70 90 51 86 32 90Z" fill="#ff304d" />
                <path d="M31 75H71" stroke="#ffe58a" strokeWidth="5" />
              </>
            )}
            {side === "left" && <CrystalStaff />}
            {side !== "center" && (
              <>
                <path d="M31 62C18 54 9 78 10 90C11 100 21 98 24 87Z" />
                <g className="botFin">
                  <path d="M71 62C84 54 93 78 92 90C91 100 81 98 78 87Z" />
                </g>
              </>
            )}
            {side === "left" && (
              <>
                <path d="M51 52C9 52 28 103 51 103S93 52 51 52Z" />
                <path d="M29 81Q51 90 73 81" fill="none" stroke="#8992bb" strokeWidth="1.6" />
                <path d="M34 75Q34 68 39 66" stroke="white" strokeLinecap="round" />
              </>
            )}
            {side === "right" && (
              <g className="orbitCape" strokeLinejoin="round">
                <path d="M74 54C54 53 26 41 11 62Q0 78-17 71Q-9 95 14 89C35 87 29 58 74 58Z" fill="#e42246" />
                <path d="M50 54C15 47 27 89-10 77Q9 99 26 75Q34 60 50 54Z" fill="#941039" stroke="none" />
                <path d="M43 50Q25 46 12 65" stroke="#ff8092" fill="none" />
              </g>
            )}
            <g className="botLook">
              <path d="M54 22V9" stroke="currentColor" />
              <circle cx="54" cy="8" r="5" fill="currentColor" />
              <g className="botSignal" fill="none" stroke="currentColor" strokeLinecap="round">
                <path d="M47 0 Q54 -6 61 0" />
                <path d="M41 -6 Q54 -17 67 -6" />
                <path d="M35 -12 Q54 -28 73 -12" />
              </g>
              <BotShell side={side} />
              {side === "left" && <HornedCrown />}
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
          <OrbitSnake paused={paused} />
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
