import { useState, useEffect } from "react";
import heroFrames from "../Component/heroFrames.json";

// Only preload assets that are needed on the INITIAL page load.
// GLB models (telephone + earth) are Contact-page-only — they load
// on demand when the user navigates to /Contact, not upfront.
const BASE = import.meta.env.BASE_URL;
const BASE_IMAGES = [
  `${BASE}muhammad.webp`,
  `${BASE}project_logo/apps.webp`,
];
// First few scroll-hero frames so the canvas paints instantly; the rest stream in idle time.
const DESKTOP_IMAGES = Array.from(
  { length: Math.min(6, heroFrames.count) },
  (_, i) => `${BASE}${heroFrames.dir}/frame_${String(i).padStart(heroFrames.pad, "0")}.webp`
);

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });
}

export function usePreloader() {
  const [progress, setProgress] = useState(() =>
    typeof window !== "undefined" && window.__preloadDone ? 100 : 0
  );
  const [done, setDone] = useState(
    () => typeof window !== "undefined" && Boolean(window.__preloadDone)
  );

  useEffect(() => {
    if (window.__preloadDone) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const images = isDesktop
      ? [...BASE_IMAGES, ...DESKTOP_IMAGES]
      : BASE_IMAGES;

    const total = images.length;
    let completed = 0;

    const onAssetDone = () => {
      completed += 1;
      setProgress(Math.min(95, Math.round((completed / total) * 95)));
    };

    const promises = images.map((src) =>
      preloadImage(src).then(onAssetDone)
    );

    Promise.all(promises).then(() => {
      setProgress(100);
      window.__preloadDone = true;
      setDone(true);
    });
  }, []);

  return { progress, done };
}
