import heroPhoto from "../assets/profilepicturefinal.jpeg"

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-40"
    >

      <div className="mx-auto max-w-7xl">

        {/* Small intro */}
        <div className="mb-10 flex items-center gap-3 text-sm text-[#687167]">
          <span className="h-px w-10 bg-[#91a18d]" />
          Creative Video Editor
        </div>

        {/* Main Hero */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Left */}
          <div>

            <p className="mb-5 text-sm uppercase tracking-[0.25em] text-[#687167]">
              Kelda A · Video Editor
            </p>

            <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight text-[#1c211d] md:text-7xl lg:text-8xl">

              I create
              <span className="font-editorial ml-3 text-[#657963]">
                engaging
              </span>

              <br />

              visual stories.

            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-[#626961] md:text-lg">
              I create engaging short-form videos, educational content
              and social media edits that capture attention and tell a story.
            </p>

            {/* Quote */}
            <div className="mt-8 max-w-xl border-l border-[#91a18d] pl-5">
              <p className="font-editorial text-xl italic leading-8 text-[#3e493f]">
                “Good editing doesn't just make a video look better —
                it makes people want to keep watching.”
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#work"
                className="rounded-full bg-[#1d211d] px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:-translate-y-1"
              >
                View My Work →
              </a>

              <a
                href="#contact"
                className="rounded-full border border-[#9aa398] px-7 py-3.5 text-sm font-medium transition duration-300 hover:-translate-y-1 hover:bg-[#dfe4dc]"
              >
                Get In Touch
              </a>

            </div>

          </div>

          {/* Right — Your Photo */}
          <div className="relative">

            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#c7d0c3] opacity-60 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-[#cbd3c8]">

              <img
                src={heroPhoto}
                alt="Kelda - Video Editor"
                className="h-[500px] w-full object-cover md:h-[620px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/20 p-5 backdrop-blur-md">

                <div className="flex items-end justify-between">

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/80">
                      Creative Portfolio
                    </p>

                    <p className="mt-1 text-lg font-medium text-white">
                      Editing • Storytelling • Content
                    </p>
                  </div>

                  <span className="text-2xl text-white">
                    ↗
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom label */}
        <div className="mt-16 flex items-center justify-between border-t border-[#d0d3cc] pt-5 text-xs uppercase tracking-[0.2em] text-[#7a8179]">


        </div>

      </div>

    </section>
  )
}

export default Hero