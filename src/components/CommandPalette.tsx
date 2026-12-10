"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  FolderGit2,
  Globe,
  Hash,
  MonitorPlay,
  Mail,
  Search,
  SunMoon,
  Tag as TagIcon,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { links, products, projects } from "@/data/profile";
import { highlightTech, openProject, scrollToSection, selectProduct, toggleTheme } from "@/lib/events";
import { cn, norm } from "@/lib/utils";
import { navItems } from "./Nav";
import { GitHubIcon } from "./ui";

interface Action {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon | typeof GitHubIcon;
  run: () => void;
}

function buildActions(): Action[] {
  const techs = Array.from(new Set(projects.flatMap((p) => p.tech)));
  const actions: Action[] = [
    ...navItems.map((n) => ({
      id: `go-${n.id}`,
      group: "Navigate",
      label: `Go to ${n.label}`,
      icon: Hash,
      run: () => scrollToSection(n.id),
    })),
    ...products.map((p) => ({
      id: `prod-${p.id}`,
      group: "Live products",
      label: `Preview ${p.name}`,
      hint: "preview",
      keywords: p.tagline + " " + p.focus.join(" "),
      icon: MonitorPlay,
      run: () => selectProduct(p.id),
    })),
    ...products.map((p) => ({
      id: `visit-${p.id}`,
      group: "Live products",
      label: `Visit ${p.name}`,
      hint: p.url.replace(/^https?:\/\//, "").replace(/\/$/, ""),
      keywords: p.tagline,
      icon: Globe,
      run: () => window.open(p.url, "_blank", "noopener"),
    })),
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.title,
      hint: "open",
      keywords: p.tech.join(" ") + " " + p.categories.join(" "),
      icon: ArrowRight,
      run: () => openProject(p.id),
    })),
    ...projects
      .filter((p) => p.repo)
      .map((p) => ({
        id: `repo-${p.id}`,
        group: "Repositories",
        label: `${p.repo!.split("/").pop()}`,
        hint: "github",
        keywords: p.title,
        icon: FolderGit2,
        run: () => window.open(p.repo, "_blank", "noopener"),
      })),
    ...techs.map((t) => ({
      id: `tech-${t}`,
      group: "Highlight technology",
      label: t,
      icon: TagIcon,
      run: () => {
        highlightTech(t);
        scrollToSection("projects");
      },
    })),
    { id: "theme", group: "General", label: "Toggle light / dark theme", icon: SunMoon, run: () => toggleTheme() },
    { id: "github", group: "General", label: "Open GitHub profile", icon: GitHubIcon, run: () => window.open(links.github, "_blank", "noopener") },
  ];
  if (links.email) {
    actions.push(
      { id: "email", group: "General", label: "Send an email", icon: Mail, run: () => (window.location.href = `mailto:${links.email}`) },
      { id: "copy-email", group: "General", label: "Copy email address", icon: Copy, run: () => navigator.clipboard?.writeText(links.email) },
    );
  }
  return actions;
}

/** Subsequence fuzzy match: "sclns" matches "ScholarLens". Returns a score (lower is better) or -1. */
function fuzzy(text: string, q: string) {
  if (!q) return 0;
  const t = norm(text);
  const direct = t.indexOf(q);
  if (direct >= 0) return direct;
  let ti = 0;
  let gaps = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return -1;
    gaps += found - ti;
    ti = found + 1;
  }
  return 100 + gaps;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const actions = useMemo(() => buildActions(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !/input|textarea/i.test((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, []);

  const results = useMemo(() => {
    const q = norm(query);
    return actions
      .map((a) => ({ a, s: Math.min(...[a.label, a.keywords ?? ""].map((t) => fuzzy(t, q)).map((s) => (s < 0 ? Infinity : s))) }))
      .filter((r) => r.s !== Infinity)
      .sort((x, y) => (q ? x.s - y.s : 0))
      .map((r) => r.a)
      .slice(0, q ? 12 : 40);
  }, [actions, query]);

  const close = () => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  };

  const run = (a: Action | undefined) => {
    if (!a) return;
    close();
    // let the dialog close before scrolling
    setTimeout(a.run, 60);
  };

  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-xl border border-line-strong bg-elev shadow-2xl"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 text-subtle" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIndex((i) => Math.min(i + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    run(results[index]);
                  } else if (e.key === "Escape") {
                    close();
                  }
                }}
                placeholder="Search sections, projects, technologies…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `pal-${results[index].id}` : undefined}
                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle focus-visible:outline-none"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle">esc</kbd>
            </div>
            <ul ref={listRef} id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-subtle">No results</li>}
              {results.map((a, i) => {
                const header = i === 0 || results[i - 1].group !== a.group ? a.group : null;
                return (
                  <li key={a.id} role="presentation">
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-wider text-subtle first:pt-1">
                        {header}
                      </p>
                    )}
                    <button
                      id={`pal-${a.id}`}
                      data-i={i}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(a)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm",
                        i === index ? "bg-accent-soft text-fg" : "text-muted",
                      )}
                    >
                      <a.icon className={cn("size-4 shrink-0", i === index ? "text-accent" : "text-subtle")} />
                      <span className="truncate">{a.label}</span>
                      {i === index && <CornerDownLeft className="ml-auto size-3.5 text-subtle" />}
                      {i !== index && a.hint && <span className="ml-auto font-mono text-[10px] text-subtle">{a.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-4 py-2 font-mono text-[10px] text-subtle">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">⌘K / ctrl+K · /</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
