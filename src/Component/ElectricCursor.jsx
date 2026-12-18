import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const lifetime = 190;
const reach = 102;

// Draw in a small square centered on the pointer, never across the whole page.
function lightning(ctx, points, now) {
  const head = points.at(-1);
  let length = 0;
  ctx.save();
  ctx.translate(128, 128);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "#548aff";
  for (let i = points.length - 1; i > 0 && length < reach; i--) {
    const a = points[i], b = points[i - 1];
    const dx = b.x - a.x, dy = b.y - a.y;
    const distance = Math.hypot(dx, dy);
    const span = Math.min(distance, reach - length);
    const power = (1 - length / reach) * (1 - (now - a.time) / lifetime);
    ctx.save();
    ctx.translate(a.x - head.x, a.y - head.y);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.globalAlpha = power;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 3; x < span; x += 3) {
      const y = (Math.random() - 0.5) * 4;
      ctx.lineTo(x, y);
      if (Math.random() < 0.16) {
        const side = y < 0 ? -1 : 1;
        ctx.lineTo(x + 2, y + side * 4);
        ctx.lineTo(x + 6, y + side * 7);
        ctx.moveTo(x, y);
      }
    }
    ctx.lineTo(span, 0);
    ctx.shadowBlur = 8;
    ctx.strokeStyle = "#477cffaa";
    ctx.lineWidth = 4 * power + 1;
    ctx.stroke();
    ctx.shadowBlur = 3;
    ctx.strokeStyle = "#e0faff";
    ctx.lineWidth = 0.6 + power;
    ctx.stroke();
    ctx.restore();
    length += span;
  }
  ctx.restore();
}

export default function ElectricCursor() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = [];
    let frame;
    function clear() {
      cancelAnimationFrame(frame);
      frame = null;
      points.length = 0;
      ctx.clearRect(0, 0, 256, 256);
    }
    function draw() {
      const now = performance.now();
      while (points.length && now - points[0].time >= lifetime) points.shift();
      if (points.length < 2) return clear();
      const head = points.at(-1);
      canvas.style.translate = head.x + "px " + head.y + "px";
      ctx.clearRect(0, 0, 256, 256);
      lightning(ctx, points, now);
      frame = requestAnimationFrame(draw);
    }
    function move(event) {
      if (event.pointerType !== "mouse" || event.buttons ||
          event.target.closest("textarea,input,select,[contenteditable=true]")) return clear();
      const {clientX: x, clientY: y} = event;
      const time = performance.now();
      const last = points.at(-1);
      if (last && time - last.time > lifetime) clear();
      else if (last && Math.hypot(x - last.x, y - last.y) < 3) return;
      points.push({x, y, time});
      if (points.length > 36) points.shift();
      if (points.length > 1) frame ??= requestAnimationFrame(draw);
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      clear();
    };
  }, [enabled]);
  return enabled && <canvas ref={ref} className="electricCursor" width="256" height="256" aria-hidden="true" />;
}
