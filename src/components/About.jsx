function About() {
  return (
    <section
      id="about"
      className="px-5 py-28 md:px-10 md:py-36"
    >

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT */}
          <div>

            <p className="text-sm uppercase tracking-[0.25em] text-[#657963]">
              About Me
            </p>

            <h2 className="mt-5 text-4xl font-medium leading-tight md:text-6xl">
              Behind every
              <span className="font-editorial ml-2 text-[#657963]">
                frame.
              </span>
            </h2>

          </div>


          {/* RIGHT */}
          <div>

            <p className="text-xl leading-9 text-[#3f463f]">
              I'm a Computer Science graduate with a technical
              background and a growing passion for video editing,
              content creation and visual storytelling.
            </p>

            <p className="mt-6 text-base leading-8 text-[#6a716a]">
              My background in Computer Science has helped me develop
              a logical, detail-oriented and problem-solving mindset,
              which I also bring into my creative work. I enjoy
              combining my technical understanding with creativity
              to turn ideas and raw footage into meaningful visual
              content.
            </p>

            <p className="mt-6 text-base leading-8 text-[#6a716a]">
              I genuinely enjoy video editing and I'm passionate about
              creating content that feels natural, engaging and keeps
              the audience interested. My work mainly focuses on
              short-form videos, educational content, talking-head
              edits and social media content.
            </p>

            <p className="mt-6 text-base leading-8 text-[#6a716a]">
              I'm continuously learning and improving my editing
              skills, especially in areas like colour correction and
              colour grading. I enjoy experimenting with new techniques
              and finding better ways to make every edit more polished,
              creative and visually engaging.
            </p>


            {/* STATS */}
            <div className="mt-12 grid grid-cols-3 gap-5 border-t border-[#d1d4ce] pt-8">

              <div>
                <p className="text-3xl font-medium">
                  10+
                </p>

                <p className="mt-1 text-sm text-[#7a8179]">
                  Projects
                </p>
              </div>


              <div>
                <p className="text-3xl font-medium">
                  10+
                </p>

                <p className="mt-1 text-sm text-[#7a8179]">
                  Published Videos
                </p>
              </div>


              <div>
                <p className="text-3xl font-medium">
                  1K+
                </p>

                <p className="mt-1 text-sm text-[#7a8179]">
                  Followers
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;