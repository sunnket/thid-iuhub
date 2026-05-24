import { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { CurrentFocus } from './components/CurrentFocus';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Loading overlay with initials */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {/* Main Website Structure (only rendered/interactable after loading) */}
      <div
        className={`flex flex-col min-h-screen transition-opacity duration-700 ease-out ${
          loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'
        }`}
      >
        {/* Glow ambient background spotlight tracking cursor */}
        <CursorGlow />

        {/* Global Floating Blobs (for decorative blur depth) */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full blob-gradient-1 pointer-events-none opacity-20 filter blur-[100px]" />
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full blob-gradient-2 pointer-events-none opacity-10 filter blur-[120px]" />
        <div className="absolute bottom-[20%] left-[-15%] w-[500px] h-[500px] rounded-full blob-gradient-1 pointer-events-none opacity-15 filter blur-[100px]" />

        {/* Navigation header */}
        <Navbar />

        {/* Main Content Layout */}
        <main className="flex-grow">
          {/* Section 1: Hero */}
          <Hero />

          {/* Section 2: About */}
          <About />

          {/* Section 3: Skills */}
          <Skills />

          {/* Section 4: Projects */}
          <Projects />

          {/* Section 5: Journey */}
          <Journey />

          {/* Section 6: Certifications */}
          <Certifications />

          {/* Section 7: Achievements */}
          <Achievements />

          {/* Section 8: Current Focus */}
          <CurrentFocus />

          {/* Section 9: Contact */}
          <Contact />
        </main>

        {/* Section 10: Footer */}
        <Footer />
      </div>
    </>
  );
}

export default App;
