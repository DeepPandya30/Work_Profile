"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects, skills } from "@/data/profile";
import { cn, norm } from "@/lib/utils";
import { Card, Reveal, Section } from "./ui";

const usage = (tech: string) => projects.filter((p) => p.tech.some((t) => norm(t) === norm(tech))).length;

export function Skills({ activeTech, onSelect }: { activeTech: string | null; onSelect: (t: string | null) => void }) {
  const pick = (t: string) => {
    const next = activeTech && norm(activeTech) === norm(t) ? null : t;
    onSelect(next);
  };
  const matched = activeTech ? projects.filter((p) => p.tech.some((t) => norm(t) === norm(activeTech))) : [];

  return (
    <Section
      id="skills"
      index="04"
      label="skills"
      title="Skills explorer"
      description="No percentage bars. Click a technology to see — and highlight — the projects where it was applied."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => (
          <Reveal key={group.category} delay={Math.min(gi * 0.04, 0.2)}>
            <Card className="h-full p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-subtle">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const n = usage(item);
                  const active = !!activeTech && norm(activeTech) === norm(item);
                  return (
                    <li key={item}>
                      {n > 0 ? (
                        <button
                          onClick={() => pick(item)}
                          aria-pressed={active}
                          title={`Used in ${n} project${n === 1 ? "" : "s"}`}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-sm transition-colors",
                            active
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-line-strong text-fg hover:border-accent/60",
                          )}
                        >
                          {item}
                          <span className="font-mono text-[10px] text-subtle">{n}</span>
                        </button>
                      ) : (
                        <span className="inline-flex rounded-md border border-line px-2.5 py-1 text-sm text-muted">{item}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {activeTech && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="sticky bottom-4 z-10 mt-6"
            aria-live="polite"
          >
            <div className="rounded-xl border border-accent/50 bg-elev/95 p-4 shadow-lg backdrop-blur">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-mono text-accent">{activeTech}</span>
                <span className="text-muted">used in</span>
                <button onClick={() => onSelect(null)} aria-label="Clear selection" className="ml-auto text-muted hover:text-fg">
                  <X className="size-4" />
                </button>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {matched.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#project-${p.id}`}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1 text-sm hover:border-accent/60"
                    >
                      {p.title} <ArrowUpRight className="size-3.5 text-subtle" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
