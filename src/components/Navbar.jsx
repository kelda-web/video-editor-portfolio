import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="fixed left-1/2 top-5 z-50 w-[92%] max-w-6xl -translate-x-1/2">

      {/* Main Navbar */}
      <div
        className="
          relative
          flex items-center justify-between
          rounded-full
          border border-white/60
          bg-[#f3f5ee]/80
          px-5 py-3
          shadow-[0_10px_40px_rgba(40,50,40,0.08)]
          backdrop-blur-xl
        "
      >

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="font-serif text-xl font-semibold text-[#202820]"
        >
          kelda<span className="text-[#78896b]">.</span>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-7 md:flex">

          <a href="#home" className="nav-link">
            Home
          </a>

          <a href="#about" className="nav-link">
            About
          </a>

          <a href="#skills" className="nav-link">
            Skills
          </a>

          <a href="#projects" className="nav-link">
            Work
          </a>

          <a href="#instagram" className="nav-link">
            Instagram
          </a>

          <a href="#youtube" className="nav-link">
            YouTube
          </a>

          <a
            href="#contact"
            className="
              rounded-full
              bg-[#68745f]
              px-5 py-2.5
              text-xs font-medium
              text-white
              transition-all duration-300
              hover:bg-[#536048]
              hover:shadow-[0_8px_25px_rgba(91,108,76,0.25)]
            "
          >
            Contact
          </a>

        </div>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            flex h-10 w-10
            items-center justify-center
            rounded-full
            border border-[#cbd2c3]
            bg-white/50
            text-[#374132]
            transition-all duration-300
            hover:bg-[#e8ece2]
            md:hidden
          "
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">

            <span
              className={`
                block h-[1.5px] w-5
                bg-[#374132]
                transition-all duration-300
                ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}
              `}
            />

            <span
              className={`
                block h-[1.5px] w-5
                bg-[#374132]
                transition-all duration-300
                ${menuOpen ? "opacity-0" : "opacity-100"}
              `}
            />

            <span
              className={`
                block h-[1.5px] w-5
                bg-[#374132]
                transition-all duration-300
                ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}
              `}
            />

          </div>
        </button>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          mt-3 overflow-hidden
          rounded-[28px]
          border border-white/70
          bg-[#f3f5ee]/90
          shadow-[0_15px_50px_rgba(40,50,40,0.10)]
          backdrop-blur-xl
          transition-all duration-500
          md:hidden
          ${
            menuOpen
              ? "max-h-[500px] translate-y-0 p-5 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-3 p-0 opacity-0"
          }
        `}
      >

        <div className="flex flex-col">

          <a
            href="#home"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            About
          </a>

          <a
            href="#skills"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Skills
          </a>

          <a
            href="#projects"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Work
          </a>

          <a
            href="#instagram"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            Instagram
          </a>

          <a
            href="#youtube"
            onClick={closeMenu}
            className="mobile-nav-link"
          >
            YouTube
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="
              mt-3
              rounded-full
              bg-[#68745f]
              px-5 py-3
              text-center
              text-sm font-medium
              text-white
              transition-all duration-300
              hover:bg-[#536048]
            "
          >
            Contact
          </a>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;