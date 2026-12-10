"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { About } from "./About";
import { LiveProducts } from "./LiveProducts";
import { CommandPalette } from "./CommandPalette";
import { ScrollProgress } from "./ScrollProgress";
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

  useEffect(() => {
    // Palette / terminal can highlight a technology.
    const onTech = (e: Event) => setActiveTech((e as CustomEvent<string | null>).detail);
    // One listener drives the spotlight glow on every .spotlight card.
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("tech:highlight", onTech);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("tech:highlight", onTech);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CommandPalette />
      <Nav />
      <main>
        <Hero />
        <div className="border-t border-line" />
        <About />
        <LiveProducts />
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
