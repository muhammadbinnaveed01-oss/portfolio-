import { work } from "../content/work";
import React from "react";
import ProjectBot from "../Component/ProjectBot";
import Projectcomp from "../Component/Projectcomp";
import SEO from "../Component/SEO";

function Project() {
  return (
    <div>
      <SEO page="project" />
      <div className="projectBanner px-3 sm:px-6 lg:px-10 pt-24 pb-6">
        <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row items-center justify-between gap-6 py-5">
          {/* LEFT SIDE TEXT */}
          <div className="w-full lg:w-1/2 text-center lg:text-left text-white space-y-6 mt-6 lg:mt-0">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Selected <span className="text-purple-300">projects</span>
            </h1>
            <p className="text-base lg:text-lg text-zinc-300 max-w-md mx-auto lg:mx-0">
              I’m Muhammad Bin Naveed, a full-stack developer in Lahore. Explore{" "}
              {work.length} websites I’ve worked on, from online stores to event
              platforms.
            </p>

            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-500  px-6 py-3 rounded-xl font-medium transition-colors inline-block text-center"
            >
              Browse projects ↓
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
