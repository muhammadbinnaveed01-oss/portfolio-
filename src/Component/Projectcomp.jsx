import { work } from "../content/work";
import React from "react";

const projects = [
  {
    projectNo: "PROJECT 1",
    projectName: "Click2Print Pvt Ltd",
    buttonText: "Explore Work",
    buttonLink: "https://click2print.pk/",
    images: [
      "/click2print/unnamed (2).webp",
      "/click2print/unnamed (6).webp",
      "/click2print/unnamed (9).webp",
      "/click2print/unnamed (4).webp",
      "/click2print/unnamed (10).webp",
    ],
  },
  {
    projectNo: "PROJECT 2",
    projectName: "Faiz Alam Faizi Portfolio",
    buttonText: "Explore Work",
    buttonLink: "https://faizalamfaizi.com/",
    images: [
      "/faizalamfazi/faizalamfazi2.webp",
      "/faizalamfazi/faizalamfazi3.webp",
      "/faizalamfazi/faizalamfazi6.webp",
      "/faizalamfazi/faizalamfazi8.webp",
      "/faizalamfazi/faizalamfazi5.webp",
    ],
  },
  {
    projectNo: "PROJECT 3",
    projectName: "AI Transport Ltd (UK Client)",
    buttonText: "Explore Work",
    buttonLink: "https://www.aitransportltd.co.uk/",
    images: [
      "/aitransportltd/unnamed (6).webp",
      "/aitransportltd/unnamed (3).webp",
      "/aitransportltd/unnamed (2).webp",
      "/aitransportltd/unnamed (4).webp",
      "/aitransportltd/unnamed (5).webp",
    ],
  },
  {
    projectNo: "PROJECT 4",
    projectName: "IQX Intelligence Quotient (IQX World)",
    buttonText: "Explore Work",
    buttonLink: "https://iqx.world/",
    images: [
      "/iqx/2026-04-18.webp",
      "/iqx/iqx3.webp",
      "/iqx/iqx1.webp",
      "/iqx/iqx4.webp",
      "/iqx/iqx9.webp",
    ],
  },
];

function Projectcomp() {
  return (
    <div className="min-h-screen bg-black text-purple-500 px-4 sm:px-10 py-20">
      <h2 className="text-center text-4xl sm:text-5xl font-bold mb-16 text-purple-300">
        Projects
      </h2>

      <div className="space-y-24">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col lg:flex-row items-center gap-16"
          >
            {/* LEFT SIDE CONTENT */}
            <div className="lg:w-1/2 space-y-6 text-left">
              <p className="text-white text-sm">
                {project.projectNo} · Contributor: Muhammad Bin Naveed
              </p>

              <h2 className="text-2xl text-white">
                <span className="text-purple-500 font-bold">
                  {project.projectName}
                </span>
              </h2>

              <p className="text-lg text-gray-300 leading-relaxed">
                <strong className="block mb-2 text-purple-300">
                  {work[index].focus}
                </strong>
                {work[index].description}
              </p>

              <a
                href={project.buttonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium transition-colors duration-200"
              >
                {project.buttonText}
              </a>
            </div>

            {/* RIGHT SIDE IMAGES */}
            <div className="lg:w-1/2 w-full flex justify-center">
              <div className="w-full max-w-lg grid grid-cols-2 gap-4">
                <div className="col-span-2 h-full aspect-video bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={`${project.projectName} website overview`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {project.images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="aspect-auto bg-white/5 border border-white/10 rounded-xl overflow-hidden"
                  >
                    <img
                      src={img}
                      alt={`${project.projectName} website screenshot ${i + 2}`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <section className="mx-auto mt-24 max-w-6xl">
        <h2 className="text-center text-3xl text-purple-300 font-bold">
          More project contributions
        </h2>
        <p className="mt-4 text-center text-gray-300">
          Contributor: Muhammad Bin Naveed
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {work.slice(4).map(({ url, name, description, focus }) => (
            <article
              key={url}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <p className="mb-2 text-sm text-gray-300">{focus}</p>
              <h3 className="text-xl font-bold text-purple-300">
                <a
                  href={url}
                  className="hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name} ↗
                </a>
              </h3>
              <p className="mt-3 text-gray-300 leading-relaxed">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projectcomp;
