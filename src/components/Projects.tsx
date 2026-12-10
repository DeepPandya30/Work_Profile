"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { AudioLines, BrainCircuit, ChevronDown, FlaskConical, Layers, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { links, projects, type Project, type ProjectCategory } from "@/data/profile";
import { cn } from "@/lib/utils";
import { GitHubIcon, PillLink, Reveal, Section } from "./ui";

function ProjectIcon({ p }: { p: Project }) {
  const c = p.categories;
  const cls = "size-5 text-ink";
  if (c.includes("Research")) return <FlaskConical className={cls} strokeWidth={1.6} />;
  if (c.includes("Audio & Speech")) return <AudioLines className={cls} strokeWidth={1.6} />;
  if (c.includes("Adversarial ML")) return <ShieldAlert className={cls} strokeWidth={1.6} />;
  return <BrainCircuit className={cls} strokeWidth={1.6} />;
}

const filters: ("All" | ProjectCategory)[] = ["All", ...new Set(projects.flatMap((p) => p.categories))];

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_-28px_rgba(11,31,58,0.18)]">
      <div className="flex items-start justify-between">
        <ProjectIcon p={p} />
        {p.repo && (
          <PillLink href={p.repo}>
            <GitHubIcon className="size-3.5" /> GitHub
          </PillLink>
        )}
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{p.categories[0]}</p>
      <h3 className="mt-1 text-lg font-semibold leading-snug">{p.title}</h3>
      <p className="mt-2 text-sm text-ink">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.slice(0, 5).map((t) => (
          <span key={t} className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-ink">
            {t}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-medium text-accent"
      >
        How it works
        <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ol
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            {p.architecture.map((step, i) => (
              <li key={step} className="mt-2 flex gap-3 text-sm text-ink first:mt-4">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-[10px] font-semibold text-accent">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  return (
    <Section id="projects" icon={Layers} title="Projects" tinted>
      <Reveal>
        <LayoutGroup>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors",
                  filter === f ? "border-fg text-white" : "border-line-strong bg-white text-ink hover:border-fg",
                )}
              >
                {filter === f && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 -z-0 rounded-full bg-fg" />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </Reveal>

      <motion.div layout className="mt-10 grid items-start gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 text-center">
        <a
          href={`${links.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-full border border-line-strong bg-white px-6 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
        >
          All repositories
        </a>
      </div>
    </Section>
  );
}
