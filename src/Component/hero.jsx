import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ScrollCue from "./ScrollCue";
import heroFrames from "./heroFrames.json";
import {
  coverRect,
  frameIndexForProgress,
  interpolate,
  nearestLoaded,
  stageOpacityKeyframes,
} from "./heroMath";

const BASE = import.meta.env.BASE_URL;
const FRAME_COUNT = heroFrames.count;
const FOCAL_X = 0.7; // object-position: 70% center — keeps the ring in view
const LOOKAHEAD = 5;

const frameSrc = (i) =>
  `${BASE}${heroFrames.dir}/frame_${String(i).padStart(heroFrames.pad, "0")}.webp`;

// All four stages stay in the DOM (crawler + screen-reader friendly);
// only opacity / transform animate.
const HERO_STAGES = [
  {
    hook: "Hi, I'm Muhammad Bin Naveed",
    text: "I’m a full-stack developer in Lahore, Pakistan. I build React websites and help businesses reach customers through Google and AI search.",
  },
  {
    hook: "Full Stack MERN & Frontend Developer",
    lead: "1+ Year of Experience",
    text: "I connect responsive React interfaces to Node.js APIs, MongoDB and PostgreSQL.",
  },
  {
    hook: "AI-Augmented SEO, GEO & AEO Specialist",
    lead: "Technical SEO & content marketing",
    text: "I research the questions your customers ask and make the answers easy to find in your page content and HTML.",
  },
  {
    hook: "From search to enquiry",
    text: "See how visitors compare services, request print quotes and register for events on sites I’ve worked on.",
    cta: true,
  },
];

// ── Frame cache shared across mounts ──
const images = new Array(FRAME_COUNT).fill(null);
const loaded = new Array(FRAME_COUNT).fill(false);


// Request only the current pose and nearby frames in the scroll direction.
const pending = new Map();
function loadFrame(i) {
  if (loaded[i]) return Promise.resolve();
  if (pending.has(i)) return pending.get(i);
  const img = new Image();
  img.decoding = "async";
  img.src = frameSrc(i);
  const request = img.decode().then(() => {
    images[i] = img;
    loaded[i] = true;
  }).catch(() => {
    // Keep the poster visible and allow a retry when the frame is revisited.
  }).finally(() => pending.delete(i));
  pending.set(i, request);
  return request;
}

function warmFrames(index, direction) {
  for (let step = 1; step <= LOOKAHEAD; step++) {
    const next = index + direction * step;
    if (next >= 0 && next < FRAME_COUNT) loadFrame(next);
  }
}
// Ring position inside the video (0 to 1)
const RING_X = 0.74;
const RING_Y = 0.5;
const RING_SIZE = 0.36; // photo size compared to video height

function ringLayout(w, h) {
  // Same "cover" sizing that the canvas uses (16:9 frames)
  const scale = Math.max(w / 1920, h / 1080);
  const videoW = 1920 * scale;
  const videoH = 1080 * scale;

  let focal = FOCAL_X;
  // Below laptop width: move the ring to the center
  if (w < 1024 && videoW - w > 1) {
    focal = (videoW * RING_X - w / 2) / (videoW - w);
    focal = Math.min(1, Math.max(0, focal));
  }

  return {
    focal,
    ring: {
      cx: (w - videoW) * focal + videoW * RING_X,
      cy: (h - videoH) * 0.5 + videoH * RING_Y,
      d: videoH * RING_SIZE,
    },
  };
} 
function Stage({ stage, index, progress, reduced }) {
  const [input, output] = stageOpacityKeyframes(index);
  // Function transform: Framer can't hardware-accelerate it, so opacity tracks the section scroll.
  const opacity = useTransform(progress, (p) => interpolate(p, input, output));
  const y = useTransform(opacity, [0, 1], [24, 0]);
  const filter = useTransform(opacity, (o) => `blur(${(1 - o) * 8}px)`);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  const isFinal = index === HERO_STAGES.length - 1;
  const style = reduced
    ? { opacity: isFinal ? 1 : 0 }
    : { opacity, y, filter, pointerEvents };

  return (
    <motion.div
      style={style}
      className="col-start-1 row-start-1 space-y-4 text-center md:text-left"
      aria-hidden={reduced && !isFinal ? true : undefined}
    >
      <h2 className="text-3xl lg:text-5xl font-bold text-white leading-tight">
        {stage.hook}
      </h2>
      <p className="text-white/75 text-base lg:text-lg max-w-xl mx-auto md:mx-0">
        {stage.lead && (
          <strong className="text-purple-200 font-semibold">{stage.lead} — </strong>
        )}
        {stage.text}
      </p>
      {stage.cta && (
        <Link
          to="/Project"
          className="inline-block rounded-full bg-purple-600/30 border border-purple-400/40 px-6 py-2.5 text-sm text-white hover:bg-purple-600/50 transition-colors"
        >
          Explore My Work
        </Link>
      )}
    </motion.div>
  );
}

export default function Hero({ active }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const currentFrame = useRef(0);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const focalRef = useRef(FOCAL_X);
  const [ring, setRing] = useState(null);

  const draw = useCallback((target) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const i = nearestLoaded(target, loaded);
    if (i < 0) return;
    const img = images[i];
    const ctx = canvas.getContext("2d");
    const { sx, sy, sw, sh } = coverRect(
      img.naturalWidth, img.naturalHeight, canvas.width, canvas.height, focalRef.current, 0.5
    );
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }, []);

  // Size canvas to its box (DPR-aware, capped at 2x)
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      // Bound GPU memory by the actual resolution of each 16:9 frame.
      const dpr = Math.min(window.devicePixelRatio || 1, heroFrames.width / w, heroFrames.width * 9 / 16 / h);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const { focal, ring: r } = ringLayout(w, h);
      focalRef.current = focal;
      setRing(r);
      draw(currentFrame.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [draw, active]);

  const showFrame = useCallback((index) => {
    currentFrame.current = index;
    draw(index);
    if (!loaded[index]) loadFrame(index).then(() => {
      if (currentFrame.current === index) draw(index);
    });
  }, [draw]);

  useEffect(() => {
    if (!active) return;
    showFrame(reduced ? FRAME_COUNT - 1 : frameIndexForProgress(scrollYProgress.get(), FRAME_COUNT));
  }, [active, reduced, scrollYProgress, showFrame]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!active || reduced) return;
    const idx = frameIndexForProgress(p, FRAME_COUNT);
    if (idx === currentFrame.current) return;
    const direction = Math.sign(idx - currentFrame.current);
    showFrame(idx);
    warmFrames(idx, direction);
  });

  const photoOpacity = useTransform(scrollYProgress, (p) => interpolate(p, [0.72, 0.85], [0, 1]));
  const photoScale = useTransform(scrollYProgress, [0.72, 0.85], [0.9, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className={`relative w-full bg-black ${reduced ? "h-screen" : "h-[250vh]"}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="heroCanvas absolute inset-0 h-full w-full"
        />

        {/* Left dark fade keeps text readable over the bright beam */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent"
        />

        {/* Text: left column on laptop+, bottom-centred on tablet (ring sits centre) */}
        <div className="relative z-10 flex h-full items-end justify-center px-8 pb-28 lg:items-center lg:justify-start lg:px-16 lg:pb-0">
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid max-w-xl lg:max-w-[46%] mx-auto lg:mx-0">
              {HERO_STAGES.map((stage, i) => (
                <Stage
                  key={stage.hook}
                  stage={stage}
                  index={i}
                  progress={scrollYProgress}
                  reduced={reduced}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center">
          <ScrollCue hero={sectionRef} />
        </div>

        {/* Photo anchored to the ring in the video frame */}
        {ring && (
          <motion.div
            style={{
              left: ring.cx - ring.d / 2,
              top: ring.cy - ring.d / 2,
              width: ring.d,
              height: ring.d,
              ...(reduced ? {} : { opacity: photoOpacity, scale: photoScale }),
            }}
            className="absolute z-[5] overflow-hidden rounded-full border border-purple-300/40 shadow-[0_0_60px_rgba(139,92,246,0.45)]"
          >
            <img
              src={`${BASE}muhammad.webp`}
              width="700" height="700"
              alt="Muhammad Bin Naveed — Full Stack MERN & Frontend Developer"
              className="h-full w-full object-cover object-top"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
