import { CustomCursor } from "./components/layout/CustomCursor";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Background } from "./components/layout/Background";

import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Achievements } from "./components/sections/Achievements";
import { CodingProfiles } from "./components/sections/CodingProfiles";
import { Strengths } from "./components/sections/Strengths";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <div className="relative min-h-screen text-gray-100 selection:bg-cyan-500/30 selection:text-white">
      <CustomCursor />
      <Background />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodingProfiles />
        <Achievements />
        <Strengths />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
