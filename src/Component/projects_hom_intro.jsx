import { useEffect, useRef, useState } from "react";
import {
  Pause,
  Play,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { work } from "../content/work";
import "./gallery.css";

const groups = [
  [
    "Business & industry",
    [
      "click2print.pk",
      "www.aitransportltd.co.uk",
      "nexchem.pk",
      "gaains.com",
      "farmstay.pk",
      "iqx.world",
      "tralionex.pk",
    ],
  ],
  [
    "Law & community",
    [
      "faizalamfaizi.com",
      "legalbridge.pk",
      "legalbridge.com.pk",
      "internationalhumanrightsmovement.org",
      "eldercarepakistan.org",
      "ognews.pk",
      "familycon.org",
    ],
  ],
  [
    "Stores & products",
    [
      "ecopure.com.pk",
      "namewise.me",
      "zaraorganic.com",
      "moringaslimmingtea.com",
      "click2print.com.pk",
      "click2print.pk",
      "nexchem.pk",
    ],
  ],
  [
    "Platforms & events",
    [
      "event.tralionex.pk",
      "h9crm.com",
      "boltmore.com",
      "verify.internationalhumanrightsmovement.org",
      "familycon.org",
      "legalbridge.com.pk",
      "tralionex.pk",
    ],
  ],
];
const byHost = new Map(
  work.map((project) => [new URL(project.url).hostname, project]),
);

function GalleryRow({ title, hosts, direction, paused }) {
  const rail = useRef(null);
  const control = useRef(null);
  useEffect(() => {
    const node = rail.current;
    const cards = Array.from(node.children);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let step,
      position = 0,
      target = null,
      frame,
      previous,
      scrollY,
      hold = 0;
    let visible = false,
      hovered = false,
      touch = null;
    // Position in card units. Keep one slot offscreen on the left for re-entry.
    function paint() {
      cards.forEach((card, i) => {
        const slot =
          ((((i - position + 1) % cards.length) + cards.length) %
            cards.length) -
          1;
        card.style.transform = "translate3d(" + (slot - i) * step + "px,0,0)";
      });
    }
    function measure() {
      step =
        cards[1].getBoundingClientRect().left -
        cards[0].getBoundingClientRect().left;
    }
    measure();
    node.dataset.loop = "true";
    const resize = new ResizeObserver(() => {
      step =
        cards[0].getBoundingClientRect().width +
        parseFloat(getComputedStyle(node).columnGap);
      paint();
    });
    resize.observe(node);
    function tick(now) {
      const dt = Math.min(60, now - previous);
      const scroll = Math.min(70, Math.abs(window.scrollY - scrollY));
      previous = now;
      scrollY = window.scrollY;
      if (target !== null) {
        position += (target - position) * (1 - Math.exp(-dt / 85));
        if (reduced.matches || Math.abs(target - position) < 0.002) {
          position = target;
          target = null;
          hold = now + 1800;
        }
        paint();
      } else if (
        !node.closest('[data-paused="true"]') &&
        !reduced.matches &&
        !hovered &&
        touch === null &&
        now > hold &&
        !node.contains(document.activeElement)
      ) {
        position += (direction * (dt * 0.032 + scroll * 0.32)) / step;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        previous = performance.now();
        scrollY = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(node);
    control.current = (delta) => {
      target = Math.round(target ?? position) + delta;
    };
    function focus(event) {
      if (!event.target.matches(":focus-visible")) return;
      const i = cards.indexOf(event.target.closest("li"));
      if (i >= 0) {
        position = i;
        target = null;
        paint();
      }
    }
    function start(event) {
      touch = event.touches[0].clientX;
      target = null;
    }
    function drag(event) {
      if (touch === null) return;
      position += (touch - event.touches[0].clientX) / step;
      touch = event.touches[0].clientX;
      paint();
    }
    function end() {
      touch = null;
      target = Math.round(position);
    }
    const enter = () => {
      hovered = true;
    };
    const leave = () => {
      hovered = false;
    };
    const events = {
      focusin: focus,
      mouseenter: enter,
      mouseleave: leave,
      touchstart: start,
      touchmove: drag,
      touchend: end,
      touchcancel: end,
    };
    for (const [name, fn] of Object.entries(events))
      node.addEventListener(name, fn, { passive: true });
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      for (const [name, fn] of Object.entries(events))
        node.removeEventListener(name, fn);
      delete node.dataset.loop;
      cards.forEach((card) => card.style.removeProperty("transform"));
    };
  }, [direction]);
  return (
    <section className="galleryGroup" data-paused={paused}>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="mr-auto text-lg sm:text-2xl font-semibold">{title}</h3>
        <button
          onClick={() => control.current?.(-1)}
          aria-label={"Previous in " + title}
        >
          <ChevronLeft size={19} />
        </button>
        <button
          onClick={() => control.current?.(1)}
          aria-label={"Next in " + title}
        >
          <ChevronRight size={19} />
        </button>
      </div>
      <ul ref={rail} className="galleryRail" aria-label={title}>
        {hosts.map((host) => {
          const { name, preview, url } = byHost.get(host);
          return (
            <li key={host}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <img
                  src={preview}
                  width="640"
                  height="400"
                  loading="lazy"
                  decoding="async"
                  alt={name + " homepage preview"}
                />
                <span>
                  {name}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
export default function ProjectGallery() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="projectGallery">
      <div className="studioWrap">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Project Gallery
          </h2>
          <button
            className="galleryToggle"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play gallery" : "Pause gallery"}
          >
            {paused ? <Play size={18} /> : <Pause size={18} />}
          </button>
        </div>
        {groups.map(([title, hosts], i) => (
          <GalleryRow
            direction={i % 2 ? -1 : 1}
            paused={paused}
            key={title}
            title={title}
            hosts={hosts}
          />
        ))}
        <Link
          to="/Project"
          className="mx-auto mt-10 flex w-fit rounded-full bg-purple-700 px-6 py-3 font-medium hover:bg-purple-600"
        >
          View all {work.length} projects →
        </Link>
      </div>
    </section>
  );
}
