import { useState } from "react";
import {
  FaReact,
  FaHtml5,
  FaNodeJs,
  FaCss3Alt,
  FaJsSquare,
} from "react-icons/fa";
import { Pause, Play } from "lucide-react";
import "./projectBot.css";

export default function ProjectBot() {
  const [paused, setPaused] = useState(false);
  const [amount, reveal] = useState(0);
  return (
    <div className="portraitStudy">
      <div className={"botScene " + (paused || !amount ? "still" : "")}>
        <img
          src="/muhammad.webp"
          alt="Muhammad Bin Naveed"
          width="300"
          height="300"
          fetchPriority="high"
        />
        <div
          className="portraitEffects"
          aria-hidden="true"
          style={{ clipPath: "inset(0 " + (100 - amount) + "% 0 0)" }}
        >
          <div className="orbit" />
          {[FaReact, FaHtml5, FaNodeJs, FaCss3Alt, FaJsSquare].map(
            (Icon, i) => (
              <span key={i} className={"techCube cube" + i} aria-hidden="true">
                <Icon />
              </span>
            ),
          )}
          <svg
            className="projectBot"
            viewBox="0 0 200 200"
            role="img"
            aria-label="A little robot waving hello from Muhammad’s shoulder"
          >
            <defs>
              <linearGradient id="metal" x2="0.35" y2="1">
                <stop stopColor="white" />
                <stop offset=".52" stopColor="#dfefff" />
                <stop offset="1" stopColor="#8594bc" />
              </linearGradient>
              <radialGradient id="visor" cy=".3">
                <stop stopColor="#214468" />
                <stop offset="1" stopColor="#050c21" />
              </radialGradient>
            </defs>
            <ellipse
              cx="89"
              cy="171"
              rx="49"
              ry="10"
              fill="#090c32"
              opacity=".45"
            />
            <g fill="url(#metal)" stroke="#172345" strokeWidth="3">
              <rect
                x="38"
                y="121"
                width="22"
                height="39"
                rx="11"
                transform="rotate(19 49 140)"
              />
              <g className="wave">
                <rect
                  x="119"
                  y="109"
                  width="51"
                  height="20"
                  rx="10"
                  transform="rotate(-31 144 119)"
                />
                <path d="M151 103q-12-16-5-19l8 6-3-19q5-8 10 8l5-16q7-4 5 14 13-14 11-2l-5 11q14-11 10 1l-12 17q-14 13-24-1Z" />
              </g>
              <rect x="54" y="105" width="74" height="62" rx="27" />
              <rect
                x="72"
                y="126"
                width="38"
                height="22"
                rx="9"
                fill="#102039"
              />
              <text
                x="91"
                y="142"
                textAnchor="middle"
                fontSize="15"
                fontWeight="800"
                fill="#70ecff"
                stroke="none"
              >
                AI
              </text>
              <rect x="51" y="153" width="32" height="29" rx="13" />
              <rect x="99" y="153" width="32" height="29" rx="13" />
              <g className="nod">
                <path d="M91 38V18" strokeWidth="6" />
                <circle cx="91" cy="16" r="8" fill="#56f4ff" />
                <rect
                  x="14"
                  y="53"
                  width="154"
                  height="40"
                  rx="15"
                  fill="#62dfff"
                />
                <rect x="24" y="30" width="134" height="89" rx="39" />
                <rect
                  x="34"
                  y="40"
                  width="114"
                  height="69"
                  rx="31"
                  fill="url(#visor)"
                  stroke="#63eaff"
                />
                <g className="blink" fill="#65faff" stroke="none">
                  <rect x="57" y="58" width="14" height="25" rx="7" />
                  <rect x="111" y="58" width="14" height="25" rx="7" />
                </g>
                <path
                  d="M80 86q11 12 22 0"
                  stroke="#65faff"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </svg>
          <span className="hello">Hi there!</span>
        </div>
        {amount > 0 && amount < 100 && (
          <span className="portraitLine" style={{ left: amount + "%" }} />
        )}
        <input
          type="range"
          className="portraitDrag"
          aria-label="Reveal portrait effects"
          value={amount}
          onChange={(e) => reveal(Number(e.target.value))}
        />
        <button
          hidden={!amount}
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <div className="portraitControls">
        <button onClick={() => reveal(0)} aria-pressed={amount === 0}>
          Portrait
        </button>
        <input
          type="range"
          aria-label="Animation reveal"
          aria-valuetext={amount + "% revealed"}
          value={amount}
          onChange={(e) => reveal(Number(e.target.value))}
        />
        <button onClick={() => reveal(100)} aria-pressed={amount === 100}>
          Animated
        </button>
      </div>
    </div>
  );
}
