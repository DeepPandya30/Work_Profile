"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { links, products, profile, projects, timeline } from "@/data/profile";
import { highlightTech, openPalette, openProject, scrollToSection, selectProduct, toggleTheme } from "@/lib/events";
import { asset } from "@/lib/utils";

type Line = { kind: "cmd" | "out"; text: ReactNode };

const sections = ["about", "live", "experience", "projects", "skills", "github", "contact"];
const projectIds = projects.map((p) => p.id);
const allTech = Array.from(new Set(projects.flatMap((p) => p.tech)));

const boot: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: [`${profile.name} — ${profile.role}`] },
  { cmd: "cat focus.txt", out: ["quant risk · HFT · ML / DL · NLP · data engineering"] },
  { cmd: "help", out: ["type `help` for commands · Tab to autocomplete · ⌘K for the palette"] },
];

const commands = [
  "help", "whoami", "ls", "live", "visit", "open", "stack", "interests", "experience", "theme",
  "email", "resume", "github", "palette", "clear", "cd", ...sections,
];

const lcp = (xs: string[]) => xs.reduce((a, b) => {
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(0, i);
});

/** Tab completion for the command or its argument. Returns the new value and any ambiguous options. */
function complete(input: string): { value: string; options: string[] } {
  const parts = input.split(/\s+/);
  if (parts.length <= 1) {
    const m = Array.from(new Set(commands.filter((c) => c.startsWith(parts[0].toLowerCase()))));
    if (m.length === 1) return { value: m[0] + " ", options: [] };
    return { value: m.length ? lcp(m) : input, options: m.length > 1 ? m : [] };
  }
  const [cmd, arg = ""] = parts;
  const pool = cmd === "visit" ? products.map((p) => p.id) : cmd === "open" ? projectIds : cmd === "stack" ? allTech.map((t) => t.toLowerCase()) : cmd === "cd" ? sections : [];
  const m = pool.filter((x) => x.startsWith(arg.toLowerCase()));
  if (m.length === 1) return { value: `${cmd} ${m[0]}`, options: [] };
  return { value: m.length ? `${cmd} ${lcp(m)}` : input, options: m.length > 1 ? m : [] };
}

function run(input: string): { out: ReactNode[]; clear?: boolean } {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const c = (cmd ?? "").toLowerCase();
  const arg = args.join(" ").toLowerCase();
  if (!c) return { out: [] };
  if (c === "clear") return { out: [], clear: true };
  if (c === "help")
    return {
      out: [
        "commands:",
        "  whoami           who I am",
        "  live             list live products",
        "  visit <product>  preview a live product",
        "  ls               list projects",
        "  open <project>   open a project card",
        "  stack <tech>     projects using a tech",
        "  experience       work history",
        "  interests        engineering interests",
        "  cd <section>     jump to a section",
        "  theme  email  github  resume  palette  clear",
        "tip: Tab autocompletes · ↑↓ history",
      ],
    };
  if (c === "whoami") return { out: [`${profile.name} — ${profile.role}`, profile.location] };
  if (c === "ls" || (c === "cat" && args[0] === "projects"))
    return { out: [...projects.map((p) => `${p.id.padEnd(18)} ${p.title}`), "→ `open <id>` to view one"] };
  if (c === "live")
    return { out: [...products.map((p) => `${p.id.padEnd(15)} ${p.name} — ${p.tagline}`), "→ `visit <id>` to preview one"] };
  if (c === "visit") {
    const p = products.find((x) => x.id === arg || x.id.startsWith(arg) || x.name.toLowerCase().includes(arg));
    if (!arg || !p) return { out: [`usage: visit <${products.map((x) => x.id).join("|")}>`] };
    selectProduct(p.id);
    return { out: [`previewing ${p.name} → ${p.url}`] };
  }
  if (c === "open") {
    const p = projects.find((x) => x.id === arg || x.id.startsWith(arg) || x.title.toLowerCase().includes(arg));
    if (!arg || !p) return { out: [`usage: open <${projectIds.join("|")}>`] };
    openProject(p.id);
    return { out: [`opening ${p.title}…`] };
  }
  if (c === "stack") {
    const t = allTech.find((x) => x.toLowerCase() === arg);
    if (!t) return { out: ["usage: stack <tech>   e.g. stack pytorch, stack faiss"] };
    highlightTech(t);
    scrollToSection("projects");
    const used = projects.filter((p) => p.tech.includes(t)).map((p) => `  • ${p.title}`);
    return { out: [`${t} is used in:`, ...used] };
  }
  if (c === "experience")
    return { out: timeline.filter((t) => t.kind === "work").map((t) => `${t.period.padEnd(20)} ${t.title} — ${t.org.split("·")[0].trim()}`) };
  if (c === "interests") return { out: [profile.interests.join(" · ")] };
  if (c === "theme") return { out: [`theme → ${toggleTheme() ? "dark" : "light"}`] };
  if (c === "palette") {
    openPalette();
    return { out: ["opening command palette…"] };
  }
  if (c === "github") {
    window.open(links.github, "_blank", "noopener");
    return { out: [links.github] };
  }
  if (c === "email") {
    if (!links.email) return { out: ["email not configured"] };
    navigator.clipboard?.writeText(links.email).catch(() => {});
    return { out: [`${links.email}  (copied to clipboard)`] };
  }
  if (c === "resume") {
    if (!links.resume) return { out: ["resume coming soon — see `github` meanwhile"] };
    window.open(asset(links.resume), "_blank", "noopener");
    return { out: ["opening resume…"] };
  }
  const target = c === "cd" ? args[0] : c;
  if (target && sections.includes(target)) {
    scrollToSection(target);
    return { out: [`→ ${target}`] };
  }
  if (c === "sudo") return { out: ["permission denied: risk limits apply to everyone."] };
  if (c === "exit") return { out: ["there is no escape. try `contact` instead."] };
  return { out: [`command not found: ${c} — type \`help\``] };
}

const chips = ["help", "live", "ls", "open scholarlens", "stack pytorch", "experience", "theme"];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Boot sequence: type each command, then print its output.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    (async () => {
      await sleep(400);
      for (const step of boot) {
        for (let i = reduce ? step.cmd.length : 1; i <= step.cmd.length; i++) {
          if (cancelled) return;
          setTyping(step.cmd.slice(0, i));
          await sleep(45);
        }
        await sleep(180);
        if (cancelled) return;
        setTyping("");
        setLines((l) => [...l, { kind: "cmd", text: step.cmd }, ...step.out.map((o) => ({ kind: "out" as const, text: o }))]);
        await sleep(350);
      }
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    // Scroll only the terminal body (never the page) to the latest line.
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [lines, typing]);

  const exec = (cmd: string) => {
    const res = run(cmd);
    setHistory((h) => (cmd.trim() ? [cmd, ...h] : h));
    setHIdx(-1);
    if (res.clear) setLines([]);
    else setLines((l) => [...l, { kind: "cmd", text: cmd }, ...res.out.map((o) => ({ kind: "out" as const, text: o }))]);
    setValue("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    exec(value);
  };

  const prompt = (
    <span className="select-none">
      <span className="text-accent">deep@work</span>
      <span className="text-subtle">:~$ </span>
    </span>
  );

  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-elev shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)]"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="ml-2 font-mono text-[11px] text-subtle">zsh — interactive</span>
      </div>
      <div
        ref={body}
        className="h-64 overflow-y-auto overflow-x-hidden break-words px-4 py-3 font-mono text-[13px] leading-6 sm:h-72"
        role="log"
        aria-live="polite"
        aria-label="Interactive terminal"
      >
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <div key={i}>
              {prompt}
              <span>{l.text}</span>
            </div>
          ) : (
            <div key={i} className="whitespace-pre-wrap text-muted">
              {l.text}
            </div>
          ),
        )}
        {!ready ? (
          <div>
            {prompt}
            <span>{typing}</span>
            <span className="caret" />
          </div>
        ) : (
          <form onSubmit={submit} className="flex">
            <label htmlFor="term-input">{prompt}</label>
            <input
              id="term-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Tab") {
                  e.preventDefault();
                  const r = complete(value);
                  if (r.options.length)
                    setLines((l) => [...l, { kind: "cmd", text: value }, { kind: "out", text: r.options.join("   ") }]);
                  setValue(r.value);
                } else if (e.key === "ArrowUp" && history.length) {
                  e.preventDefault();
                  const n = Math.min(hIdx + 1, history.length - 1);
                  setHIdx(n);
                  setValue(history[n]);
                } else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  const n = hIdx - 1;
                  setHIdx(Math.max(n, -1));
                  setValue(n >= 0 ? history[n] : "");
                }
              }}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label="Terminal command"
              className="min-w-0 flex-1 bg-transparent text-fg caret-[var(--accent)] outline-none focus-visible:outline-none"
            />
          </form>
        )}
      </div>
      <div className="flex gap-1.5 overflow-x-auto border-t border-line px-3 py-2">
        {chips.map((c) => (
          <button
            key={c}
            disabled={!ready}
            onClick={(e) => {
              e.stopPropagation();
              exec(c);
            }}
            className="shrink-0 rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-fg disabled:opacity-40"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
