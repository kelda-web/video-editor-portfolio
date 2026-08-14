
import insta1 from "../assets/insta_1.jpeg";
import insta2 from "../assets/insta_2.jpeg";

function Instagram() {
  return (
    <section
      id="instagram"
      className="bg-[#dfe5dc] px-5 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* LEFT */}
          <div>

            <p className="text-sm uppercase tracking-[0.25em] text-[#657963]">
              My Own Content
            </p>

            <h2 className="mt-5 text-4xl font-medium md:text-6xl">
              Learn Java
              <span className="font-editorial ml-2 text-[#657963]">
                With Me.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#586058]">
              I create and edit educational Java content for beginners,
              combining clear explanations with engaging short-form
              video editing.
            </p>

            <div className="mt-10 flex gap-12">

              <div>
                <p className="text-4xl font-medium">7+</p>
                <p className="mt-1 text-sm text-[#737b72]">
                  Videos
                </p>
              </div>

              <div>
                <p className="text-4xl font-medium">1K+</p>
                <p className="mt-1 text-sm text-[#737b72]">
                  Followers
                </p>
              </div>

            </div>

            <a
              href="https://www.instagram.com/learn_javawithme?igsh=cWV3ZG51YXYyYXkw"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex rounded-full bg-[#1d211d] px-7 py-3.5 text-sm font-medium text-white transition hover:-translate-y-1"
            >
              View My Instagram →
            </a>

          </div>

          {/* RIGHT - INSTAGRAM PREVIEW */}
          <div className="rounded-[2rem] bg-[#f1f2ed] p-8 md:p-12">

            <div className="flex items-center justify-between border-b border-[#d5d9d2] pb-5">

              <span className="font-semibold">
                @learn_javawithme
              </span>

              <span className="text-[#657963]">
                Instagram
              </span>

            </div>

            {/* PHOTOS */}
            <div className="grid grid-cols-2 gap-4 py-6">

              <img
                src={insta1}
                alt="Learn Java With Me Instagram content"
                className="aspect-[4/5] w-full rounded-2xl object-cover transition duration-500 hover:-translate-y-1"
              />

              <img
                src={insta2}
                alt="Learn Java With Me Instagram content"
                className="mt-8 aspect-[4/5] w-full rounded-2xl object-cover transition duration-500 hover:-translate-y-1"
              />

            </div>

            <p className="text-center text-sm text-[#7a8179]">
              Educational content • Java • Reels
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Instagram;