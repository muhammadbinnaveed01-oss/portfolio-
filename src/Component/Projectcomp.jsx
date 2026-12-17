import {
  CircleAlert,
  CircleCheck,
  Lightbulb,
  ArrowRight,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { work } from "../content/work";

function ProjectCard({ project, number }) {
  const { name, url, category, summary, preview } = project;
  return (
    <article>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative grid items-center gap-4 rounded-2xl border border-purple-300/15 bg-black/35 p-3 transition-colors hover:border-purple-400/70 hover:bg-purple-950/30 focus-visible:outline-2 focus-visible:outline-purple-300 sm:grid-cols-[42%_1fr]"
      >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
          <img
            src={preview}
            alt={name + " homepage preview"}
            width="640"
            height="400"
            loading="lazy"
            decoding="async"
            className="aspect-[8/5] w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
          />
        </div>
        <div className="px-1 pb-1 sm:px-0 sm:py-1">
          <div className="flex items-center gap-2 pr-8 text-[10px] tracking-widest uppercase text-purple-300">
            <span className="rounded-md border border-purple-400/40 px-1.5 py-0.5 font-mono">
              {String(number).padStart(2, "0")}
            </span>
            {category}
          </div>
          <h3 className="mt-2 text-base font-semibold leading-tight text-white">
            {name}
          </h3>
          <p className="mt-1.5 text-sm leading-5 text-zinc-300">{summary}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300">
            Visit website <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
        <span className="absolute right-3 top-3 rounded-full border border-purple-300/30 bg-[#211432] p-1.5 text-purple-200 group-hover:bg-purple-700">
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </a>
      <details className="mx-2 border-b border-purple-200/15 text-zinc-300">
        <summary className="cursor-pointer py-3 text-sm font-semibold text-purple-200">
          Project details<span className="sr-only"> for {name}</span>
        </summary>
        <dl className="pb-4">
          {[
            [CircleAlert, "Problem", project.problem, "text-amber-300"],
            [CircleCheck, "Solution", project.solution, "text-emerald-300"],
            [
              Lightbulb,
              "What visitors can do",
              project.action,
              "text-amber-300",
            ],
          ].map(([Icon, title, text, color]) => (
            <div key={title} className="mb-3">
              <dt className="flex items-center gap-2 font-semibold text-white">
                <Icon size={17} className={color} />
                {title}
              </dt>
              <dd className="pl-6 text-sm leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}

export default function Projectcomp() {
  return (
    <section className="bg-[#08070c] px-3 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-5 xl:grid-cols-2">
        {Array.from({ length: Math.ceil(work.length / 3) }, (_, group) => {
          const start = group * 3;
          return (
            <section
              key={start}
              className="rounded-3xl border border-purple-300/25 bg-linear-to-br from-[#1c1329] to-[#0f0c15] p-3 sm:p-5"
            >
              <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
                <Layers
                  className="rounded-xl border border-purple-300/30 bg-purple-400/10 p-2 text-purple-300"
                  size={42}
                  aria-hidden="true"
                />
                <h2 className="text-lg font-semibold text-white">
                  {groupTitles[group] || "More projects"}
                </h2>
              </div>
              <div className="grid gap-3">
                {work.slice(start, start + 3).map((project, i) => (
                  <ProjectCard
                    key={project.url}
                    number={start + i + 1}
                    project={project}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}

const groupTitles = [
  "Featured projects",
  "Business & events",
  "Membership & finance",
  "Technology & law",
  "Platforms & communities",
  "Services & property",
  "Online stores",
  "Food & media",
];
