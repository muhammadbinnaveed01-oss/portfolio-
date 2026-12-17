#!/usr/bin/env node
/**
 * Extracts the scroll-hero frame sequence from raw/hero-video.mp4.
 *
 *   npm run frames
 *
 * - Uses only the first CLIP_SECONDS (the source freezes after ~3.4s)
 * - Samples at FPS, scales to WIDTH, encodes WebP at QUALITY, strips audio
 * - Writes public/hero_frames/frame_NNN.webp and src/Component/heroFrames.json
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const ROOT = process.cwd();
const INPUT = path.join(ROOT, "raw", "hero-video.mp4");
const OUT_DIR = path.join(ROOT, "public", "hero_frames");
const MANIFEST = path.join(ROOT, "src", "Component", "heroFrames.json");

const CLIP_SECONDS = 3.4;
const FPS = 12;
const WIDTH = 1280;
const QUALITY = 62;

if (!existsSync(INPUT)) {
  console.error(`Missing source video: ${INPUT}`);
  process.exit(1);
}

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

execFileSync(
  ffmpegPath,
  [
    "-y", "-loglevel", "error",
    "-i", INPUT,
    "-t", String(CLIP_SECONDS),
    "-an",
    "-vf", `fps=${FPS},scale=${WIDTH}:-2:flags=lanczos`,
    "-c:v", "libwebp",
    "-quality", String(QUALITY),
    "-compression_level", "6",
    "-start_number", "0",
    path.join(OUT_DIR, "frame_%03d.webp"),
  ],
  { stdio: "inherit" }
);

const files = readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).sort();
const sizes = files.map((f) => statSync(path.join(OUT_DIR, f)).size);
const total = sizes.reduce((a, b) => a + b, 0);

writeFileSync(
  MANIFEST,
  JSON.stringify({ count: files.length, width: WIDTH, dir: "hero_frames", pad: 3 }, null, 2) + "\n"
);

console.log(
  `frames=${files.length} total=${(total / 1024).toFixed(0)}KB ` +
  `avg=${(total / files.length / 1024).toFixed(1)}KB max=${(Math.max(...sizes) / 1024).toFixed(1)}KB`
);
