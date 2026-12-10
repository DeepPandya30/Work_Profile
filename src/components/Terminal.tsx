"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { links, profile, projects } from "@/data/profile";
import { asset } from "@/lib/utils";

type Line = { kind: "cmd" | "out"; text: ReactNode };

const sections = ["about", "experience", "projects", "skills", "github", "contact"];

const boot: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: [`${profile.name} — ${profile.role}`] },
  { cmd: "cat focus.txt", out: ["quant risk · HFT · ML / DL · NLP · data engineering"] },
  { cmd: "help", out: ["type a command below — try `projects`, `skills` or `contact`"] },
];

function run(input: string): { out: ReactNode[]; clear?: boolean } {
  const [cmd, ...args] = input.trim().split(/\s+/);
  const c = (cmd ?? "").toLowerCase();
  if (!c) return { out: [] };
  if (c === "clear") return { out: [], clear: true };
  if (c === "help")
    return {
      out: [
        "commands:",
        "  whoami          who I am",
        "  ls              list projects",
        "  interests       engineering interests",
        `  ${sections.join(" | ")}   jump to a section`,
        "  resume          open resume",
        "  clear           clear the terminal",
      ],
    };
  if (c === "whoami") return { out: [`${profile.name} — ${profile.role}`, profile.location] };
  if (c === "ls" || (c === "cat" && args[0] === "projects"))
    return { out: projects.map((p) => `${p.id.padEnd(18)} ${p.title}`) };
  if (c === "interests") return { out: [profile.interests.join(" · ")] };
  if (c === "resume") {
    if (!links.resume) return { out: ["resume link not configured yet"] };
    window.open(asset(links.resume), "_blank", "noopener");
    return { out: ["opening resume…"] };
  }
  const target = c === "cd" ? args[0] : c;
  if (target && sections.includes(target)) {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    return { out: [`→ ${target}`] };
  }
  if (c === "sudo") return { out: ["nice try."] };
  return { out: [`command not found: ${c} — type \`help\``] };
}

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
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines, typing]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const res = run(value);
    setHistory((h) => (value.trim() ? [value, ...h] : h));
    setHIdx(-1);
    if (res.clear) setLines([]);
    else setLines((l) => [...l, { kind: "cmd", text: value }, ...res.out.map((o) => ({ kind: "out" as const, text: o }))]);
    setValue("");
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
        className="h-64 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-6 sm:h-72"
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
                if (e.key === "ArrowUp" && history.length) {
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
              className="min-w-0 flex-1 bg-transparent text-fg caret-[var(--accent)] outline-none"
            />
          </form>
        )}
      </div>
    </div>
  );
}
