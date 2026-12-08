import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bento from "./components/Bento";
import Strategy from "./components/Strategy";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Designs from "./components/Designs";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Bento />
      <Strategy />
      <Education />
      <Projects />
      <Designs />
      <Contact />
    </main>
  );
}
