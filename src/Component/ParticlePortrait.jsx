import { useEffect, useRef } from "react";
import { WavingBot } from "./ProjectBot";
import { mountPortrait } from "./particlePortrait.js";
import "./particlePortrait.css";

export default function ParticlePortrait() {
  const panel = useRef(null);
  useEffect(() => mountPortrait(panel.current), []);
  return (
    <div className="portraitStudio" ref={panel}>
      <img src="/muhammad.webp" width="700" height="700" alt="Muhammad Bin Naveed in a blue pinstripe suit" />
      <canvas width="1080" height="1920" aria-label="Photo assembled from 15,000 particles" />
      <label>Upload photo<input type="file" accept="image/*" /></label>
      <output />
      <button type="button">Play · Space</button>
      <div className="portraitCompanion" aria-hidden="true"><WavingBot className="w-full" /></div>
    </div>
  );
}

