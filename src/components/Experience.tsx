"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, GraduationCap, MapPin, Presentation, Trophy } from "lucide-react";
import { useState } from "react";
import { timeline, type TimelineKind } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal, Section, Tag } from "./ui";

const kinds: { id: TimelineKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "teaching", label: "Teaching" },
  { id: "achievement", label: "Achievements" },
];

const icons = { work: Briefcase, education: GraduationCap, teaching: Presentation, achievement: Trophy };

export function Experience() {
  const [filter, setFilter] = useState<TimelineKind | "all">("all");
  const [open, setOpen] = useState<string | null>(timeline[0]?.id ?? null);
  const items = timeline.filter((t) => filter === "all" || t.kind === filter);

  return (
    <Section
      id="experience"
      index="03"
      label="experience"
      title="Timeline"
      description="Work, education, teaching and achievements — most recent first."
    >
      <div role="tablist" aria-label="Filter timeline" className="mb-10 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button
            key={k.id}
            role="tab"
            aria-selected={filter === k.id}
            onClick={() => setFilter(k.id)}
            className={cn(
              "rounded-full border px-3 py-1 text-sm transition-colors",
              filter === k.id ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg",
            )}
          >
            {k.label}
          </button>
        ))}
      </div>

      <ol className="relative border-l border-line pl-0">
        <AnimatePresence initial={false}>
          {items.map((item, idx) => {
            const Icon = icons[item.kind];
            const expandable = !!item.points?.length || !!item.summary;
            const isOpen = open === item.id;
            return (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative mb-6 ml-8 last:mb-0 sm:ml-10"
              >
                <span
                  className={cn(
                    "absolute -left-[45px] top-4 grid size-7 place-items-center rounded-full border bg-bg sm:-left-[53px]",
                    item.current ? "border-accent text-accent" : "border-line-strong text-subtle",
                  )}
                >
                  <Icon className="size-3.5" />
                </span>
                <Reveal delay={Math.min(idx * 0.04, 0.2)}>
                  <div
                    className={cn(
                      "rounded-xl border bg-elev transition-colors",
                      item.current ? "border-accent/40" : "border-line",
                    )}
                  >
                    <button
                      onClick={() => expandable && setOpen(isOpen ? null : item.id)}
                      aria-expanded={expandable ? isOpen : undefined}
                      disabled={!expandable}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left disabled:cursor-default"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-subtle">
                          <span>{item.period}</span>
                          {item.current && (
                            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">current</span>
                          )}
                          {item.meta && <span className="text-muted">· {item.meta}</span>}
                        </div>
                        <h3 className={cn("mt-2 font-medium", item.current && "text-lg")}>{item.title}</h3>
                        <p className="mt-0.5 text-sm text-muted">{item.org}</p>
                        {item.location && (
                          <p className="mt-1 flex items-center gap-1 text-xs text-subtle">
                            <MapPin className="size-3" /> {item.location}
                          </p>
                        )}
                      </div>
                      {expandable && (
                        <ChevronDown
                          className={cn("mt-1 size-4 shrink-0 text-subtle transition-transform", isOpen && "rotate-180")}
                        />
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && expandable && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line px-5 py-4">
                            {item.summary && <p className="text-sm text-muted">{item.summary}</p>}
                            {item.points && (
                              <ul className="mt-3 space-y-2">
                                {item.points.map((p) => (
                                  <li key={p} className="flex gap-2 text-sm text-muted">
                                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                                    {p}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 px-5 pb-5">
                        {item.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
    </Section>
  );
}
