"use client";

import { Cpu } from "lucide-react";
import { skills } from "@/data/profile";
import { Eyebrow, Reveal, Section } from "./ui";

export function Skills() {
  return (
    <Section id="skills" icon={Cpu} title="Skills">
      <div className="mx-auto max-w-3xl space-y-10">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={i * 0.08}>
            <Eyebrow>{g.category}</Eyebrow>
            <ul className="mt-3 flex flex-wrap gap-y-1 pl-3.5 leading-relaxed text-ink">
              {g.items.map((s, j) => (
                <li key={s} className="flex items-center">
                  <span className="cursor-default transition-colors hover:text-accent">{s}</span>
                  {j < g.items.length - 1 && <span className="mx-2 text-accent/50">·</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
