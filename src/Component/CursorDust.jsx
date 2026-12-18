import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const sizes = [5, 2, 3, 6, 2, 3];

// Scatter one dot per cell so the field stays sparse even on busy pages.
function createField(layer) {
  const columns = Math.min(16, Math.ceil(layer.clientWidth / 110));
  const rows = Math.min(10, Math.ceil(layer.clientHeight / 105));
  const dots = Array.from({ length: columns * rows }, (_, i) => {
    const node = document.createElement("span");
    const x = (i % columns + 0.1 + Math.random() * 0.8) * layer.clientWidth / columns;
    const y = (Math.floor(i / columns) + 0.1 + Math.random() * 0.8) * layer.clientHeight / rows;
    const size = 1 + Math.random() * 1.4;
    Object.assign(node.style, {
      left: x + "px", top: y + "px", width: size + "px", height: size + "px",
      opacity: 0.24 + Math.random() * 0.34,
    });
    return { node, x, y };
  });
  layer.replaceChildren(...dots.map(dot => dot.node));
  return dots;
}

export default function CursorDust() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const layer = useRef(null);
  const field = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const stars = Array.from(layer.current.children, node => ({ node }));
    const surface = field.current;
    let dots = createField(surface);
    let frame;
    let mouseX, mouseY;
    function resize() {
      dots = createField(surface);
    }
    function repel() {
      frame = null;
      for (const { node, x, y } of dots) {
        const dx = x - mouseX;
        const dy = y - mouseY;
        const distance = Math.hypot(dx, dy);
        if (distance >= 165) {
          if (node.style.transform) node.style.transform = "";
          continue;
        }
        const push = 30 * (1 - distance / 165) ** 2 / Math.max(distance, 1);
        node.style.transform = `translate(${dx * push}px, ${dy * push}px)`;
      }
    }
    let last;
    let next = 0;

    function clear() {
      cancelAnimationFrame(frame);
      frame = null;
      for (const { node } of dots) node.style.transform = "";
      for (const star of stars) star.animation?.cancel();
      last = null;
    }

    function move({ pointerType, buttons, clientX: x, clientY: y, timeStamp: time }) {
      if (pointerType !== "mouse" || buttons) return clear();
      mouseX = x;
      mouseY = y;
      frame ??= requestAnimationFrame(repel);
      // Keep even a fast sweep confined to the area immediately behind the pointer.
      for (const star of stars) {
        if (star.animation && Math.hypot(star.x - x, star.y - y) > 48) {
          star.animation.cancel();
          star.animation = null;
        }
      }
      if (!last || time - last.time > 250) {
        last = { x, y, time };
        return;
      }
      const dx = x - last.x;
      const dy = y - last.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 7 || time - last.time < 18) return;
      last = { x, y, time };
      const star = stars[next];
      next = (next + 1) % stars.length;
      star.animation?.cancel();
      const offset = (Math.random() - 0.5) * 7;
      star.x = x - (dx * 9 + dy * offset) / distance;
      star.y = y - (dy * 9 - dx * offset) / distance;
      const at = `translate(${star.x}px, ${star.y}px) translate(-50%, -50%)`;
      star.animation = star.node.animate([
        { transform: at, opacity: 0.78 },
        { transform: at + " translateY(5px) rotate(35deg) scale(.2)", opacity: 0 }
      ], { duration: 285, easing: "ease-out" });
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", clear);
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", clear);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", clear);
      clear();
      surface.replaceChildren();
    };
  }, [enabled]);

  return enabled && <>
    <div ref={field} aria-hidden="true" className="starField" />
    <div ref={layer} aria-hidden="true" className="cursorDust">
      {sizes.map((size, i) => <i key={i} style={{width: size, height: size}} />)}
    </div>
  </>;
}
