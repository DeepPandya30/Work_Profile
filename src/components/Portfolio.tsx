"use client";

import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { About } from "./About";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { Footer } from "./Footer";
import { GitHubDashboard } from "./GitHubDashboard";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

export function Portfolio() {
  // Shared between Skills and Projects: clicking a skill highlights projects using it.
  const [activeTech, setActiveTech] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <div className="border-t border-line" />
        <About />
        <Experience />
        <Projects activeTech={activeTech} clearTech={() => setActiveTech(null)} />
        <Skills activeTech={activeTech} onSelect={setActiveTech} />
        <GitHubDashboard />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
