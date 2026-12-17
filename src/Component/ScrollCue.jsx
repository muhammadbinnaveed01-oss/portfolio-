import { WavingBot } from "./ProjectBot";
import { STAGE_BOUNDS } from "./heroMath";

export default function ScrollCue({ hero }) {
  function advance(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const work = document.getElementById("work-skills");
    if (!work) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const section = hero?.current;
    let target = work.getBoundingClientRect().top + window.scrollY;
    if (section && !reduced) {
      const travel = section.offsetHeight - section.firstElementChild.offsetHeight;
      const start = section.getBoundingClientRect().top + window.scrollY;
      const progress = (window.scrollY - start) / travel;
      const next = STAGE_BOUNDS.slice(1, -1).findIndex(bound => bound > progress);
      if (next >= 0) {
        target = start + travel * (STAGE_BOUNDS[next + 1] + STAGE_BOUNDS[next + 2]) / 2;
      }
    }
    if (window.__lenis) window.__lenis.scrollTo(target, { immediate: reduced });
    else window.scrollTo({ top: target, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <a href="#work-skills" onClick={advance}
      className="scrollCue inline-flex items-center gap-2 rounded-full border border-purple-300/40 bg-[#100d22]/90 pl-2 pr-5 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
      <span aria-hidden="true" className="relative w-14 h-12">
        <WavingBot className="absolute -top-2 left-0 w-16 drop-shadow-[0_0_8px_#49dcff55]" />
      </span>
      Scroll to explore
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 text-cyan-300 motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m4 5 6 6 6-6" opacity=".5" />
        <path d="m4 10 6 6 6-6" />
      </svg>
    </a>
  );
}
