import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Instagram from "./components/Instagram";
import Skills from "./components/Skills";
import YouTube from "./components/YouTube";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Instagram />
        <Skills />
        <YouTube />
        <Contact />
      </main>
    </>
  );
}

export default App;