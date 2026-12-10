"use client";

import { Activity, Briefcase, Compass } from "lucide-react";
import { profile, timeline } from "@/data/profile";
import { Card, Reveal, Section } from "./ui";

export function About() {
  const current = timeline.find((t) => t.current);
  return (
    <Section id="about" index="01" label="about" title="Engineering intelligent, practical systems.">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">{profile.intro}</p>
          <p className="mt-5 leading-relaxed text-muted">
            Today I work on quantitative risk in high-frequency trading — monitoring trade-level risk, reconciling
            trades and tracing the full order lifecycle. My background in ML research and data engineering shapes how I
            approach it: measure carefully, automate the pipeline and build tools that hold up in production.
          </p>
        </Reveal>

        {current && (
          <Reveal delay={0.1}>
            <Card className="p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-subtle">
                <Briefcase className="size-3.5" /> currently
              </div>
              <p className="mt-3 font-medium">{current.title}</p>
              <p className="mt-1 text-sm text-muted">{current.org}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{current.summary}</p>
            </Card>
          </Reveal>
        )}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Reveal delay={0.05}>
          <Card className="h-full p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-subtle">
              <Compass className="size-3.5" /> engineering interests
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <li key={i} className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">
                  {i}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-5">
            <div className="flex items-center gap-2 font-mono text-xs text-subtle">
              <Activity className="size-3.5" /> exploring in quant
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.quantInterests.map((i) => (
                <li key={i} className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">
                  {i}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
