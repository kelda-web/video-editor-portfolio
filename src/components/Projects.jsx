import React, { useState } from "react";

import PalmSeed from "../assets/Palm_Seed_Planting_Promo.mp4";
import Arivuspark from "../assets/Arivuspark_Promo.mp4";
import JavaEdit from "../assets/Java_Edit.mp4";
import KNCETSymposium from "../assets/KNCET_Symposium_Promo.mp4";
import MovingMinds from "../assets/Moving_Minds_Promo.mp4";
import KNCETDiwali from "../assets/KNCET_Diwali_Promo.mp4";
import WomensDay from "../assets/Womens_Day_Event.mp4";
import BirthdayEvent from "../assets/Birthday_Event.mp4";
import HostelDay from "../assets/Hostel_Day_Promo.mp4";
import BirthdayEvent2 from "../assets/Birthday_Event_2.mp4";
import Travel from "../assets/Travel.mp4";
import Education from "../assets/Education.mp4";

const projects = [
  {
    title: "Palm Seed",
    video: PalmSeed,
    type: "Edit Only",
    ratio: "landscape",
  },
  {
    title: "Arivuspark",
    video: Arivuspark,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Java Edit",
    video: JavaEdit,
    type: "Voice-over Teaching + Edit",
    ratio: "portrait",
  },
  {
    title: "KNCET Symposium",
    video: KNCETSymposium,
    type: "Edit Only",
    ratio: "landscape",
  },
  {
    title: "Moving Minds",
    video: MovingMinds,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "KNCET Diwali",
    video: KNCETDiwali,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Women's Day Event",
    video: WomensDay,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Birthday Event",
    video: BirthdayEvent,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Hostel Day Promo",
    video: HostelDay,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Birthday Event 2",
    video: BirthdayEvent2,
    type: "Video Shoot + Edit",
    ratio: "landscape",
  },
  {
    title: "Travel",
    video: Travel,
    type: "Video Shoot + Edit",
    ratio: "travel",
  },
  {
    title: "Educational Video",
    video: Education,
    type: "Educational Content",
    ratio: "landscape",
  },
];

function VideoCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setPosition({ x, y });
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    setPlaying(true);
  };

  // VIDEO RATIO
  const ratioClass =
    project.ratio === "portrait"
      ? "aspect-[3/4]"
      : project.ratio === "travel"
      ? "aspect-[9/6]"
      : "aspect-video";

  return (
    <article className="group">

      {/* PROJECT TITLE */}
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">

        <div className="flex items-start gap-5">

          <span className="pt-2 text-xs tracking-[0.25em] text-[#8a9383]">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div>
            <h3 className="font-serif text-3xl text-[#172019] md:text-5xl">
              {project.title}
            </h3>

            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#788273]">
              {project.type}
            </p>
          </div>

        </div>

      </div>

      {/* VIDEO FRAME */}
      <div
        className={`relative w-full ${ratioClass} rounded-[30px]`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setHovered(true)}
      >

        {/* OLIVE GLOW - FOLLOWS VIDEO RATIO */}
        <div
          className={`pointer-events-none absolute -inset-2 rounded-[34px] transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: `radial-gradient(
              circle at ${position.x}% ${position.y}%,
              rgba(118, 139, 91, 0.45),
              transparent 48%
            )`,
            filter: "blur(14px)",
          }}
        />

        {/* GLASS BORDER - FOLLOWS VIDEO RATIO */}
        <div
          className={`relative h-full w-full rounded-[30px] transition-all duration-500 ${
            hovered
              ? "border border-[#9aa989]/70 bg-white/20 shadow-[0_0_35px_rgba(116,137,90,0.20)]"
              : "border border-white/70 bg-white/10"
          }`}
        >

          {/* VIDEO */}
          <div className="relative h-full w-full overflow-hidden rounded-[27px] bg-black">

            <video
              src={project.video}
              controls={playing}
              preload="metadata"
              playsInline
              className="h-full w-full object-contain"
            />

            {/* VERY LIGHT GLASS EDGE */}
            <div
              className={`pointer-events-none absolute inset-0 rounded-[27px] border transition-opacity duration-300 ${
                hovered
                  ? "border-white/30 opacity-100"
                  : "border-transparent opacity-0"
              }`}
            />

            {/* MOVING GLASS REFLECTION */}
            <div
              className={`pointer-events-none absolute inset-y-0 left-[-40%] w-[25%] rotate-[15deg] bg-white/10 blur-sm transition-transform duration-1000 ${
                hovered ? "translate-x-[650%]" : "translate-x-0"
              }`}
            />

            {/* VIEW PROJECT BUTTON */}
            {!playing && (
              <button
                onClick={handlePlay}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-[#263025]/45 px-6 py-3 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all duration-500 ${
                  hovered
                    ? "scale-100 opacity-100"
                    : "scale-90 opacity-0"
                }`}
              >
                View Project
              </button>
            )}

            {/* TOP LEFT CORNER */}
            <div
              className={`pointer-events-none absolute left-5 top-5 h-8 w-8 border-l border-t transition-all duration-500 ${
                hovered
                  ? "border-[#b6c6a6] opacity-100"
                  : "border-white/20 opacity-0"
              }`}
            />

            {/* TOP RIGHT CORNER */}
            <div
              className={`pointer-events-none absolute right-5 top-5 h-8 w-8 border-r border-t transition-all duration-500 ${
                hovered
                  ? "border-[#b6c6a6] opacity-100"
                  : "border-white/20 opacity-0"
              }`}
            />

            {/* BOTTOM LEFT CORNER */}
            <div
              className={`pointer-events-none absolute bottom-5 left-5 h-8 w-8 border-b border-l transition-all duration-500 ${
                hovered
                  ? "border-[#b6c6a6] opacity-100"
                  : "border-white/20 opacity-0"
              }`}
            />

            {/* BOTTOM RIGHT CORNER */}
            <div
              className={`pointer-events-none absolute bottom-5 right-5 h-8 w-8 border-b border-r transition-all duration-500 ${
                hovered
                  ? "border-[#b6c6a6] opacity-100"
                  : "border-white/20 opacity-0"
              }`}
            />

          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-5 flex items-center justify-between">

        <p className="text-sm text-[#687164]">
          {project.type}
        </p>

        <span
          className={`h-2 w-2 rounded-full bg-[#879b73] transition-all duration-500 ${
            hovered
              ? "scale-150 shadow-[0_0_15px_rgba(135,155,115,0.8)]"
              : ""
          }`}
        />

      </div>

    </article>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#eef0e8] px-6 py-28 md:px-12 lg:px-20"
    >

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-20 max-w-4xl">

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#68745f]">
            Selected Work
          </p>

          <h2 className="font-serif text-5xl leading-[1.05] text-[#172019] md:text-7xl">
            A collection of
            <br />
            <span className="italic text-[#68745f]">
              stories I have edited.
            </span>
          </h2>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-[#687164] md:text-base">
            Promotional videos, event films, educational content and
            short-form edits — each project built with a different visual
            direction and purpose.
          </p>

        </div>

        {/* ALL PROJECTS */}
        <div className="space-y-20">

          {projects.map((project, index) => (
            <VideoCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;