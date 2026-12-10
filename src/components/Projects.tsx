"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type Project, type ProjectCategory } from "@/data/profile";
import { asset, cn, norm } from "@/lib/utils";
import { Section, Tag } from "./ui";
import { GitHubIcon } from "./ui";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  ...Array.from(new Set(projects.flatMap((p) => p.categories))),
];

export const usesTech = (p: Project, tech: string) => p.tech.some((t) => norm(t) === norm(tech));

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <figure>
      <figcaption className="mb-2 font-mono text-[11px] uppercase tracking-wider text-subtle">architecture</figcaption>
      <ol className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-line bg-bg px-2 py-1 font-mono text-[11px] text-muted">{s}</span>
            {i < steps.length - 1 && <ArrowRight className="size-3 shrink-0 rotate-90 text-subtle sm:rotate-0" />}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ProjectCard({ project, activeTech, dimmed }: { project: Project; activeTech: string | null; dimmed: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onOpen = (e: Event) => (e as CustomEvent<string>).detail === project.id && setOpen(true);
    window.addEventListener("project:open", onOpen);
    return () => window.removeEventListener("project:open", onOpen);
  }, [project.id]);
  const highlighted = !!activeTech && usesTech(project, activeTech);
  return (
    <motion.article
      id={`project-${project.id}`}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "spotlight flex flex-col rounded-xl border bg-elev transition-colors",
        highlighted ? "border-accent/60 shadow-[0_0_0_1px_var(--accent-soft)]" : "border-line hover:border-line-strong",
      )}
    >
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {project.categories.map((c) => (
            <span key={c} className="font-mono text-[11px] text-subtle">
              #{c.toLowerCase().replace(/[^a-z]+/g, "-")}
            </span>
          ))}
          {project.status && (
            <span className="ml-auto rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[10px] text-accent">
              {project.status}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-lg font-medium leading-snug">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Tag key={t} active={!!activeTech && norm(t) === norm(activeTech)}>
              {t}
            </Tag>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-5 border-t border-line pt-5">
                <div>
                  <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-subtle">problem</p>
                  <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
                </div>
                <div>
                  <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-subtle">implementation</p>
                  <ul className="space-y-1.5">
                    {project.implementation.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-muted">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <Pipeline steps={project.architecture} />
                {project.images?.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={asset(src)} alt={`${project.title} screenshot`} loading="lazy" className="rounded-lg border border-line" />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1 border-t border-line px-3 py-2">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-muted hover:text-fg"
        >
          {open ? "Less" : "Details"}
          <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
        </button>
        <div className="ml-auto flex items-center gap-1">
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted hover:text-fg"
            >
              <GitHubIcon className="size-3.5" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-muted hover:text-fg"
            >
              Live <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects({ activeTech, clearTech }: { activeTech: string | null; clearTech: () => void }) {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  useEffect(() => {
    const reset = () => setCat("All");
    window.addEventListener("projects:reset", reset);
    return () => window.removeEventListener("projects:reset", reset);
  }, []);
  const list = projects.filter((p) => cat === "All" || p.categories.includes(cat as ProjectCategory));
  const matches = activeTech ? projects.filter((p) => usesTech(p, activeTech)).length : 0;

  return (
    <Section
      id="projects"
      index="03"
      label="projects"
      title="Project explorer"
      description="Research and engineering work. Filter by area, expand a card for the problem, implementation and architecture."
    >
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={cn(
              "rounded-full border px-3 py-1 text-sm transition-colors",
              cat === c ? "border-fg bg-fg text-bg" : "border-line text-muted hover:text-fg",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeTech && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="flex items-center gap-3 rounded-lg border border-accent/40 bg-accent-soft px-4 py-2.5 text-sm">
              <span>
                <span className="font-mono text-accent">{activeTech}</span>{" "}
                <span className="text-muted">
                  is used in {matches} project{matches === 1 ? "" : "s"}
                </span>
              </span>
              <button onClick={clearTech} aria-label="Clear technology highlight" className="ml-auto text-muted hover:text-fg">
                <X className="size-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} activeTech={activeTech} dimmed={!!activeTech && !usesTech(p, activeTech)} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
