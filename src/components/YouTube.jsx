import yt1 from "../assets/yt_1.jpeg";
import yt2 from "../assets/yt_2.jpeg";

function YouTube() {
  return (
    <section
      id="youtube"
      className="px-5 py-24 md:px-10 md:py-32"
    >

      <div className="mx-auto max-w-7xl">

        <div className="rounded-[2rem] bg-[#dce3d8] p-8 md:p-14">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            {/* LEFT */}
            <div>

              <p className="text-sm uppercase tracking-[0.25em] text-[#657963]">
                Also On YouTube
              </p>

              <h2 className="mt-5 text-4xl font-medium leading-tight md:text-6xl">
                My Random
                <span className="font-editorial ml-2 text-[#657963]">
                  Thoughts
                </span>
                <br />
                and Editz.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#626a61]">
                A space where I share random thoughts, creative
                ideas and video edits.
              </p>

              <a
                href="https://youtube.com/@luckyeditz282?si=gtaOCdfkQdrt9idX"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full bg-[#1d211d] px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:-translate-y-1"
              >
                Visit My YouTube →
              </a>

            </div>

            {/* RIGHT */}
            <div className="rounded-[1.5rem] bg-[#eef0eb] p-8">

              <div className="flex items-center justify-between border-b border-[#d2d7d0] pb-5">

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#7a8279]">
                    YouTube Channel
                  </p>

                  <h3 className="mt-2 text-xl font-medium">
                    @luckyeditz282
                  </h3>
                </div>

                <span className="text-2xl text-[#657963]">
                  ↗
                </span>

              </div>

              {/* PHOTOS */}
              <div className="mt-8 grid grid-cols-2 gap-4">

                <img
                  src={yt1}
                  alt="My Random Thoughts and Editz YouTube content"
                  className="aspect-video w-full rounded-xl object-cover transition duration-500 hover:-translate-y-1"
                />

                <img
                  src={yt2}
                  alt="My Random Thoughts and Editz YouTube content"
                  className="aspect-video w-full rounded-xl object-cover transition duration-500 hover:-translate-y-1"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default YouTube;