import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { ChevronsLeftRight } from "lucide-react";
import "./studio.css";

function Comparison() {
  const [split, setSplit] = useState(50);
  return (
    <figure className="workCompare">
      <figcaption className="flex justify-between items-center mb-4">
        <strong>Click2Print</strong>
        <span className="text-sm text-purple-300">Design comparison</span>
      </figcaption>
      <div className="frame" style={{ "--split": split + "%" }}>
        <div className="draft">
          <b>Click2Print</b>
          <hr />
          <strong>Welcome to our website</strong>Printing · Signage · Packaging
          · Branding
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
          aria-label="Move comparison divider"
          type="range"
          value={split}
          aria-valuetext={100 - split + "% after"}
          onChange={(e) => setSplit(+e.target.value)}
        />
      </div>

      <div className="flex gap-4 items-center mt-4 text-sm font-medium">
        <button onClick={() => setSplit(100)}>Before</button>
        <input
          className="flex-1 min-w-0"
          type="range"
          value={100 - split}
          aria-label="Compare the sample draft and live design"
          aria-valuetext={100 - split + "% after"}
          onChange={(e) => setSplit(100 - Number(e.target.value))}
        />
        <button onClick={() => setSplit(0)}>After</button>
      </div>
      <p className="text-sm text-zinc-400">
        Drag to compare a sample draft with the published homepage.
      </p>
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
    skills: ["Git", "Postman", "Vite", "Namecheap", "Google Sheets"],
  },
];

/* ---------------- WHAT I DO ---------------- */
const whatIDo = [
  "Build responsive web applications using React",
  "Create interactive UI with Framer Motion animations",
  "Design clean modern interfaces with Tailwind CSS",
  "Focus on performance and usability",
  "Experiment with modern motion UI patterns",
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
                I'm a Full Stack MERN &amp; Frontend Developer with 1 year of
                experience, crafting modern interactive web experiences using
                React, Tailwind CSS, and advanced motion design.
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
