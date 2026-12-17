import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";

// Closed route traced in the orbit's square coordinate system.
const route = "M62 288 Q42 232 28 190 T48 131 Q73 129 80 154 T130 171 Q161 166 166 112 T216 71 Q278 76 367 34 T457 67 Q448 123 490 161 T555 231 Q582 252 549 283 T579 367 Q610 376 575 416 T535 509 Q531 583 465 593 T389 582 Q370 568 301 589 T222 546 Q206 473 139 521 Q118 547 96 501 L64 438 Q55 410 23 396 C-3 376 3 298 62 288Z";
const wrap = n => (n + 1) % 1;
const goal = 5;

export default function OrbitSnake({ paused }) {
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const track = useRef(null);
  const body = useRef(null);
  const samples = useRef(null);
  const star = useRef(null);
  const progress = useRef(.23);
  const target = useRef(0);
  const [score, setScore] = useState(null);
  const [hint, setHint] = useState("");
  const playing = score !== null && score < goal;

  useEffect(() => {
    const path = track.current;
    const length = path.getTotalLength();
    // Cache the geometry once so each segment only needs linear interpolation.
    function point(t) {
      const size = 512;
      if (!samples.current) {
        samples.current = Array.from({ length: size }, (_, i) => path.getPointAtLength(length * i / size));
      }
      const index = wrap(t) * size;
      const i = Math.floor(index);
      const a = samples.current[i];
      const b = samples.current[(i + 1) % size];
      return { x: a.x + (b.x - a.x) * (index - i), y: a.y + (b.y - a.y) * (index - i) };
    }
    const parts = Array.from(body.current.children);
    function draw() {
      parts.forEach((part, i) => {
        const t = progress.current - (parts.length - 1 - i) * .006;
        const p = point(t);
        let transform = "translate(" + p.x + " " + p.y + ")";
        if (i === parts.length - 1) {
          const next = point(t + .002);
          transform += " rotate(" + Math.atan2(next.y-p.y, next.x-p.x) * 180 / Math.PI + ")";
        }
        part.setAttribute("transform", transform);
      });
    }
    if (playing) {
      const p = point(target.current);
      star.current.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
    }
    if (paused || (reduced && !playing)) { draw(); return; }
    let frame, last;
    function tick(time) {
      if (last == null) last = time;
      if (time - last >= 30) {
        progress.current = wrap(progress.current + Math.min(time - last, 80) / (playing ? 10500 : 18500));
        last = time;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = undefined;
      if (entry.isIntersecting) {
        draw();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(path.ownerSVGElement);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, reduced, playing, score]);

  function bite() {
    if (!playing) {
      target.current = wrap(progress.current + .24);
      setHint("Bite at the star");
      setScore(0);
      return;
    }
    const delta = wrap(target.current - progress.current);
    if (Math.min(delta, 1 - delta) <= .04) {
      target.current = wrap(progress.current + .19 + Math.random() * .2);
      setScore(score + 1);
      setHint(score + 1 === goal ? "You won!" : "Got it!");
    } else {
      setHint(delta < .5 ? "Too early" : "Too late");
      setScore(null);
    }
  }

  return (
    <>
      <svg className="orbitSnake" viewBox="0 0 650 650" aria-hidden="true">
        <path ref={track} d={route} fill="none" stroke={playing ? "#87ffdc55" : "none"} strokeDasharray="3 10" />
        <g ref={body}>
          {Array.from({ length: 15 + (score || 0) }, (_, i) => (
            <circle key={i} r={Math.min(10, 3 + i * .75)} fill={i % 3 ? "#41e8bb" : "#99ffcd"} stroke="#08665e" strokeWidth="1" />
          ))}
          <g>
            <path d="M12 0H23L28 -4M23 0L28 4" fill="none" stroke="#ff84b0" strokeWidth="3" />
            <ellipse rx="17" ry="14" fill="#71ffcb" stroke="#094e51" strokeWidth="2" />
            {[-7, 7].map(y => <circle key={y} cx="5" cy={y} r="4" fill="#15102a" stroke="white" strokeWidth="1.5" />)}
          </g>
        </g>
        <g ref={star} visibility={playing ? "visible" : "hidden"}>
          <path d="M0 -21 6 -7 21 -6 10 4 13 19 0 12 -13 19 -10 4 -21 -6 -6 -7Z" stroke="#fff3b0" strokeWidth="3" fill="#ffbd36" />
        </g>
      </svg>
      <div className="snakeControls">
        <button type="button" disabled={paused} onClick={bite}>
          {playing ? "Bite" : score === null && !hint ? "Play snake" : "Retry"}
        </button>
        <span role="status">{score === null ? hint : hint + " · " + score + "/5"}</span>
      </div>
    </>
  );
}

