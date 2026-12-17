import { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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

function GalleryRow({ title, hosts }) {
  const rail = useRef(null);
  function move(direction) {
    const node = rail.current;
    const last = node.scrollWidth - node.clientWidth;
    const step = node.children[1].offsetLeft - node.children[0].offsetLeft;
    const next = node.scrollLeft + direction * step;
    const left =
      direction > 0 && node.scrollLeft >= last - 2
        ? 0
        : direction < 0 && node.scrollLeft < 2
          ? last
          : next;
    node.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <section className="galleryGroup">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="mr-auto text-lg sm:text-2xl font-semibold">{title}</h3>
        <button onClick={() => move(-1)} aria-label={"Previous in " + title}>
          <ChevronLeft size={19} />
        </button>
        <button onClick={() => move(1)} aria-label={"Next in " + title}>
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
  return (
    <section className="projectGallery">
      <div className="studioWrap">
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
          Project Gallery
        </h2>
        {groups.map(([title, hosts]) => (
          <GalleryRow key={title} title={title} hosts={hosts} />
        ))}
        <Link
          to="/Project"
          className="mt-10 inline-flex rounded-full bg-purple-700 px-6 py-3 font-medium hover:bg-purple-600"
        >
          View all {work.length} projects →
        </Link>
      </div>
    </section>
  );
}
