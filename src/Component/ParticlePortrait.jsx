import { useEffect, useRef } from "react";
import { mountPortrait } from "./particlePortrait.js";
import "./particlePortrait.css";

export default function ParticlePortrait({preview = false}) {
  const panel = useRef(null);
  useEffect(() => mountPortrait(panel.current), []);
  return (
    <div className="portraitStudio" data-preview={preview} ref={panel}>
      {preview && <img src="/muhammad.webp" width="700" height="700" alt="Muhammad Bin Naveed in a blue pinstripe suit" />}
      <canvas width="1080" height="1920" aria-label="Photo assembled from 15,000 particles" />
      <label>Choose photo<input type="file" accept="image/*" /></label>
      <output aria-live="polite" />
      <button type="button">Play · Space</button>
    </div>
  );
}

