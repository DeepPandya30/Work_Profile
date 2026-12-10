"use client";

import { MotionConfig } from "framer-motion";
import { Contact } from "./Contact";
import { Education, Experience } from "./Experience";
import { Footer } from "./Footer";
import { Hero, Marquee } from "./Hero";
import { LiveProducts } from "./LiveProducts";
import { Nav } from "./Nav";
import { Projects } from "./Projects";
import { Skills } from "./Skills";

export function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <LiveProducts />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
