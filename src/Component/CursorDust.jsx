import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

const sizes = [5, 2, 3, 6, 2, 3];

export default function CursorDust() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const layer = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const stars = Array.from(layer.current.children, node => ({ node }));
    let last;
    let next = 0;

    function clear() {
      for (const star of stars) star.animation?.cancel();
      last = null;
    }

    function move({ pointerType, buttons, clientX: x, clientY: y, timeStamp: time }) {
      if (pointerType !== "mouse" || buttons) return clear();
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
    document.documentElement.addEventListener("pointerleave", clear);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", clear);
      document.documentElement.removeEventListener("pointerleave", clear);
      clear();
    };
  }, [enabled]);

  return enabled && <div ref={layer} aria-hidden="true" className="cursorDust">
    {sizes.map((size, i) => <i key={i} style={{width: size, height: size}} />)}
  </div>;
}
