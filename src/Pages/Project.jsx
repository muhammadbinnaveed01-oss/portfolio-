import { work } from "../content/work";
import React from "react";
import ProjectBot from "../Component/ProjectBot";
import Projectcomp from "../Component/Projectcomp";
import SEO from "../Component/SEO";

function Project() {
  return (
    <div>
      <SEO page="project" />
      <div className="projectBanner px-3 sm:px-6 lg:px-10 pt-24 pb-10">
        <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row items-center justify-between gap-6 py-5">
          {/* LEFT SIDE TEXT */}
          <div className="w-full lg:w-1/2 text-center lg:text-left text-white space-y-6 mt-6 lg:mt-0">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
              Real Projects. <br />
              <span className="text-purple-200 [text-shadow:2px_2px_4px_rgba(0,0,0,0.8)]">
                Real Problems.
              </span>{" "}
              <br />
              Real Solutions
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-purple-100 max-w-xl mx-auto lg:mx-0 px-2 lg:px-0">
              I build websites that help people compare services, verify
              documents and request quotes. Explore my frontend and backend work
              across {work.length} projects.
            </p>

            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-500 w-full sm:w-auto px-6 py-3 rounded-xl font-medium transition-colors inline-block text-center"
            >
              View Projects
            </a>
          </div>

          <ProjectBot />
        </div>
      </div>
      <div id="projects" className="scroll-mt-20">
        <Projectcomp />
      </div>
    </div>
  );
}

export default Project;
