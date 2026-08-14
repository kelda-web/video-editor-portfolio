import { SiDavinciresolve } from "react-icons/si";

function Skills() {
  const skills = [
    "Short-form Video Editing",
    "Instagram Reels",
    "Educational Videos",
    "Talking-head Editing",
    "Captions & Subtitles",
    "Transitions",
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#e7eadf] px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Soft Olive Background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#a7b69a]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#c3cbb8]/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-16 max-w-3xl">

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#68745f]">
            Skills & Tools
          </p>

          <h2 className="font-serif text-5xl leading-tight text-[#172019] md:text-7xl">
            What I bring
            <br />
            <span className="italic text-[#68745f]">
              to every edit.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#646d61] md:text-base">
            I create engaging short-form videos, educational content and
            social media edits that capture attention and tell a story.
          </p>

        </div>

        {/* Main Skills + Tools */}
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">

          {/* Editing Skills */}
          <div
            className="
              rounded-[32px]
              border border-white/70
              bg-white/40
              p-8
              shadow-[0_20px_70px_rgba(50,60,45,0.08)]
              backdrop-blur-xl
              md:p-10
            "
          >

            <p className="mb-7 text-xs uppercase tracking-[0.22em] text-[#788273]">
              Editing Skills
            </p>

            <div className="grid gap-3 sm:grid-cols-2">

              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="
                    group flex items-center gap-4
                    rounded-2xl
                    border border-[#d3d9ce]
                    bg-[#f6f7f2]/70
                    px-5 py-5
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#8d9d7e]
                    hover:bg-[#edf1e8]
                    hover:shadow-[0_12px_30px_rgba(91,108,76,0.12)]
                  "
                >

                  <span className="text-xs text-[#98a18f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-sm font-medium text-[#30382e]">
                    {skill}
                  </span>

                </div>
              ))}

            </div>

            {/* Learning */}
            <div className="mt-8 rounded-2xl border border-[#cfd7c8] bg-[#e9eee4]/70 p-5">

              <p className="text-sm leading-7 text-[#646d61]">
                Exploring DaVinci Resolve and actively building my
                color-grading workflow. I learn new editing tools quickly
                and adapt them to my workflow.
              </p>

            </div>

          </div>

          {/* Tools */}
          <div
            className="
              rounded-[32px]
              border border-white/70
              bg-[#dfe5d8]/70
              p-8
              shadow-[0_20px_70px_rgba(50,60,45,0.08)]
              backdrop-blur-xl
              md:p-10
            "
          >

            <p className="mb-7 text-xs uppercase tracking-[0.22em] text-[#788273]">
              Tools
            </p>

            <div className="space-y-5">

              {/* CapCut */}
              <div
                className="
                  group rounded-2xl
                  border border-white/70
                  bg-white/45
                  p-6
                  transition-all duration-400
                  hover:-translate-y-1
                  hover:border-[#91a080]
                  hover:shadow-[0_15px_40px_rgba(91,108,76,0.15)]
                "
              >

                <div className="flex items-center gap-5">

                  <div
                    className="
                      flex h-16 w-16 shrink-0
                      items-center justify-center
                      rounded-2xl
                      bg-[#20251f]
                      text-white
                      shadow-lg
                      transition-transform duration-300
                      group-hover:scale-105
                    "
                  >
                    <span className="text-xl font-bold tracking-tight">
  CC
</span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#202820]">
                      CapCut
                    </h3>

                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#7b8575]">
                      Comfortable
                    </p>
                  </div>

                </div>

              </div>

              {/* DaVinci */}
              <div
                className="
                  group rounded-2xl
                  border border-white/70
                  bg-white/45
                  p-6
                  transition-all duration-400
                  hover:-translate-y-1
                  hover:border-[#91a080]
                  hover:shadow-[0_15px_40px_rgba(91,108,76,0.15)]
                "
              >

                <div className="flex items-center gap-5">

                  <div
                    className="
                      flex h-16 w-16 shrink-0
                      items-center justify-center
                      rounded-2xl
                      bg-[#263025]
                      text-[#d9e1d4]
                      shadow-lg
                      transition-transform duration-300
                      group-hover:scale-105
                    "
                  >
                    <SiDavinciresolve size={30} />
                  </div>

                  <div>

                    <div className="flex flex-wrap items-center gap-2">

                      <h3 className="font-serif text-2xl text-[#202820]">
                        DaVinci Resolve
                      </h3>

                      <span
                        className="
                          rounded-full
                          border border-[#aeb9a5]
                          bg-[#e8ede3]
                          px-2.5 py-1
                          text-[9px]
                          uppercase
                          tracking-wider
                          text-[#65705d]
                        "
                      >
                        Learning
                      </span>

                    </div>

                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#7b8575]">
                      Currently Learning
                    </p>

                  </div>

                </div>

              </div>

            </div>

            <p className="mt-7 text-sm leading-7 text-[#646d61]">
              Currently learning DaVinci Resolve and building my
              color correction and grading workflow.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;