import { useEffect, useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

export default function MagneticCursor() {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  const ring = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const cursor = ring.current;
    let frame, pointer;

    function hide() {
      cancelAnimationFrame(frame);
      frame = null;
      cursor.hidden = true;
    }

    function follow() {
      frame = null;
      let { clientX: x, clientY: y } = pointer;
      const target = pointer.target.closest("a[href],button:enabled,[role=button]");
      if (target) {
        const rect = target.getBoundingClientRect();
        const dx = rect.left + rect.width / 2 - x;
        const dy = rect.top + rect.height / 2 - y;
        // Keep the real click point inside the ring even on wide cards.
        const pull = Math.min(0.55, 12 / Math.max(1, Math.hypot(dx, dy)));
        x += dx * pull;
        y += dy * pull;
      }
      cursor.classList.toggle("attracted", Boolean(target));
      cursor.style.translate = `${x}px ${y}px`;
      cursor.hidden = false;
    }

    function move(event) {
      if (event.pointerType !== "mouse" || event.buttons ||
          event.target.closest("input,textarea,select,[contenteditable=true],iframe")) {
        hide();
        return;
      }
      pointer = event;
      frame ??= requestAnimationFrame(follow);
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", hide);
      hide();
    };
  }, [enabled]);

  return enabled && <div ref={ring} className="magneticCursor" aria-hidden="true" hidden />;
}
