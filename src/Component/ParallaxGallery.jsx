import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { ArrowDownLeft, ArrowDownRight, ChevronsLeftRight } from "lucide-react";
import ProjectBot from "./ProjectBot";
import "./studio.css";

function HeroPreview({ animated = false }) {
  return (
    <div aria-hidden="true" inert className={"heroPreview " + (animated ? "projectBanner" : "plainHero")}>
      <div>
        <strong>Real Projects.<br/><span>Real Problems.</span><br/>Real Solutions</strong>
        <p>I build websites that help people compare services, verify documents and request quotes.</p>
        <b>View Projects</b>
      </div>
      {animated ? <ProjectBot preview /> : (
        <div className="botScene">
          <img src="/portrait-320.webp" alt="" width="300" height="300" loading="lazy" />
        </div>
      )}
    </div>
  );
}

function Comparison() {
  const [split, setSplit] = useState(50);
  return (
    <figure className="workCompare" data-static={split === 100}>
      <figcaption className="flex justify-between items-center mb-3">
        <button type="button" onClick={() => setSplit(100)} aria-label="Before — static portrait">
          Before <ArrowDownRight size={20} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => setSplit(0)} aria-label="After — animated robot and technology icons">
          <ArrowDownLeft size={20} aria-hidden="true" /> After
        </button>
      </figcaption>
      <div className="frame" style={{ "--split": split + "%" }}>
        <HeroPreview />
        <HeroPreview animated />
        <span className="divider" hidden={split === 0 || split === 100}>
          <ChevronsLeftRight />
        </span>
        <input
          aria-label="Move comparison divider"
          type="range"
          value={split}
          aria-valuetext={100 - split + "% after"}
          onChange={(e) => setSplit(+e.target.value)}
        />
      </div>

      <input
        className="block w-full mt-5"
        type="range"
        value={100 - split}
        aria-label="Compare the static and animated Projects hero"
        aria-valuetext={100 - split + "% after"}
        onChange={(e) => setSplit(100 - Number(e.target.value))}
      />
    </figure>
  );
}

/* ---------------- SKILLS ---------------- */
const skillCategories = [
  {
    label: "Core Stack",
    accent: "border-purple-500/40 text-purple-300",
    dot: "bg-purple-400",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
  },
  {
    label: "UI & Motion",
    accent: "border-sky-500/40 text-sky-300",
    dot: "bg-sky-400",
    skills: ["Tailwind CSS", "Framer Motion", "CSS3", "Bootstrap"],
  },
  {
    label: "Tools & Workflow",
    accent: "border-indigo-500/40 text-indigo-300",
    dot: "bg-indigo-400",
    skills: ["Git", "Postman", "Vite", "PostgreSQL", "Apps Script"],
  },
];

/* ---------------- WHAT I DO ---------------- */
const whatIDo = [
  "Build responsive web applications using React",
  "Create interactive UI with Framer Motion animations",
  "Audit React websites for technical SEO issues",
  "Group related searches into content topics",
  "Write direct answers for AI search and add structured data",
];

export default function ParallaxGallery() {
  return (
    <section id="work-skills" className="bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-20">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT SIDE */}
          <div className="space-y-10">
            {/* ABOUT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-purple-300">
                My Work & Skills
              </h2>

              <p className="text-white/60 mt-3 leading-relaxed">
                I build websites for businesses in Pakistan, the UK and beyond. My work combines React development with AI-augmented SEO, so customers can find the right service and take the next step.
              </p>
            </motion.div>

            <Comparison />
          </div>{" "}
          {/* RIGHT SIDE */}
          <div className="space-y-8">
            {/* WHAT I DO */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                What I Do
              </h3>

              <div className="space-y-4">
                {whatIDo.map((text, i) => (
                  <motion.div
                    key={text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-3 text-white/80"
                  >
                    <FaCheckCircle className="text-purple-400 mt-1" />
                    <span>{text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* SKILLS */}
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-semibold">Skills</h3>

              <div className="space-y-5">
                {skillCategories.map((cat, ci) => (
                  <motion.div
                    key={cat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: ci * 0.1 }}
                  >
                    {/* category label */}
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
                      <span className="text-xs font-semibold tracking-widest uppercase text-white/65">
                        {cat.label}
                      </span>
                    </div>

                    {/* badges */}
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, si) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.88 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.3,
                            delay: ci * 0.1 + si * 0.04,
                          }}
                          whileHover={{ scale: 1.06 }}
                          className={`
                            px-3 py-1 rounded-full text-xs font-medium
                            bg-white/5 border backdrop-blur-sm
                            transition-colors duration-200
                            hover:bg-white/10
                            ${cat.accent}
                          `}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
