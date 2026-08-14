function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#172019] px-5 py-28 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-6xl">

        {/* SMALL LABEL */}
        <p className="text-sm uppercase tracking-[0.3em] text-[#9baa91]">
          Get In Touch
        </p>

        {/* MAIN TITLE */}
        <h2 className="mt-6 max-w-5xl text-5xl font-medium leading-[1.05] text-[#f1f2ed] md:text-7xl lg:text-8xl">
          Have a project
          <br />
          <span className="font-editorial italic text-[#a8b79d]">
            in mind?
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-8 max-w-2xl text-base leading-8 text-[#b7beb4] md:text-lg">
          Whether you need a short-form edit, educational video,
          social media content or a creative video project, I'd love
          to hear about it and explore how we can bring your idea to life.
        </p>

        {/* CONTACT CARD */}
        <div className="mt-14 rounded-[2rem] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-md md:p-10">

          <p className="text-xs uppercase tracking-[0.25em] text-[#8d9c84]">
            Email Me
          </p>

          {/* EMAIL */}
          <a
            href="mailto:keldaarulraj02@gmail.com"
            className="mt-4 block break-all text-2xl font-medium text-[#f1f2ed] transition duration-300 hover:text-[#a8b79d] md:text-4xl"
          >
            keldaarulraj02@gmail.com
          </a>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#929b91]">
            Click the email address to get in touch with me directly.
            Your message will open in your preferred email application.
          </p>

          {/* BUTTON */}
          <a
            href="mailto:keldaarulraj02@gmail.com"
            className="mt-8 inline-flex items-center rounded-full bg-[#dfe5dc] px-8 py-4 text-sm font-medium text-[#172019] transition duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Send Me an Email →
          </a>

          {/* LOCATION */}
          <div className="mt-8 flex items-center gap-3 text-sm text-[#929b91]">
            <span className="text-lg text-[#a8b79d]">
              ⌖
            </span>

            <span>
              Pudukkottai, Tamil Nadu, India
            </span>
          </div>

        </div>

        {/* FOOTER LINE */}
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#7f897d] md:flex-row md:items-center md:justify-between">

          <span>
            Available for creative projects & collaborations
          </span>

          <span>
            © {new Date().getFullYear()} Kelda
          </span>

        </div>

      </div>
    </section>
  );
}

export default Contact;