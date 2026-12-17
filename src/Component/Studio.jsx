import { useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Check } from "lucide-react";
import "./studio.css";
import TechnologyOrbit from "./TechnologyOrbit";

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
      <small>02 / How I work</small>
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
      <div className="stageControls" role="group" aria-label="Project stages">
        <button
          aria-label="Previous stage"
          onClick={() => select((active + steps.length - 1) % steps.length)}
        >
          <ChevronLeft />
        </button>
        <div className="stageIndex">
          <strong aria-live="polite">
            0{active + 1} — {steps[active][0]}
          </strong>
          <div className="stageDashes">
            {steps.map(([title], i) => (
              <button
                className="stageDash"
                key={title}
                aria-label={title}
                aria-pressed={i === active}
                onClick={() => select(i)}
              />
            ))}
          </div>
        </div>
        <button
          aria-label="Next stage"
          onClick={() => select((active + 1) % steps.length)}
        >
          <ChevronRight />
        </button>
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
      <TechnologyOrbit />
      <Process />
    </div>
  );
}
