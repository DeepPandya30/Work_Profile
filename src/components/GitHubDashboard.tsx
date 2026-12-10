"use client";

import { AlertCircle, ArrowUpRight, BookMarked, GitFork, RefreshCw, Star, Users } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { links } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Card, GitHubIcon, Reveal, Section } from "./ui";

interface GhUser {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}
interface GhRepo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}
interface Contrib {
  total: Record<string, number>;
  contributions: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[];
}

type State<T> = { status: "loading" } | { status: "ok"; data: T } | { status: "error"; message: string };

const TTL = 30 * 60 * 1000; // cache API responses for 30 min to stay well under rate limits

async function cachedJson<T>(key: string, url: string, force = false): Promise<T> {
  if (!force) {
    try {
      const hit = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (hit && Date.now() - hit.t < TTL) return hit.d as T;
    } catch {}
  }
  const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) {
    const limited = res.status === 403 || res.status === 429;
    throw new Error(limited ? "GitHub API rate limit reached — try again later." : `Request failed (${res.status}).`);
  }
  const d = (await res.json()) as T;
  try {
    sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d }));
  } catch {}
  return d;
}

const langColors: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "C++": "#f34b7d",
  C: "#555555",
  MATLAB: "#e16737",
};

function Heatmap({ data }: { data: Contrib }) {
  const weeks = useMemo(() => {
    const days = data.contributions;
    if (!days.length) return [];
    const pad = new Date(days[0].date + "T00:00:00").getDay();
    const cells: (Contrib["contributions"][number] | null)[] = [...Array(pad).fill(null), ...days];
    const out = [];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [data]);
  const total = data.total.lastYear ?? Object.values(data.total).reduce((a, b) => a + b, 0);
  const shade = ["bg-line", "bg-accent/30", "bg-accent/55", "bg-accent/80", "bg-accent"];

  return (
    <div>
      <p className="text-sm text-muted">
        <span className="font-medium text-fg">{total}</span> contributions in the last year
      </p>
      <div className="mt-4 overflow-x-auto pb-2">
        <div className="flex w-max gap-[3px]" role="img" aria-label={`${total} GitHub contributions in the last year`}>
          {weeks.map((w, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {w.map((d, j) =>
                d ? (
                  <span
                    key={j}
                    title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                    className={cn("size-[10px] rounded-[2px]", shade[d.level])}
                  />
                ) : (
                  <span key={j} className="size-[10px]" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 font-mono text-[10px] text-subtle">
        less {shade.map((s) => <span key={s} className={cn("size-[10px] rounded-[2px]", s)} />)} more
      </div>
    </div>
  );
}

function ErrorBox({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-bg p-4 text-sm text-muted">
      <AlertCircle className="size-4 text-subtle" />
      <span>{message}</span>
      <button onClick={onRetry} className="inline-flex items-center gap-1 text-fg hover:text-accent">
        <RefreshCw className="size-3.5" /> Retry
      </button>
      <a href={links.github} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-fg hover:text-accent">
        View on GitHub <ArrowUpRight className="size-3.5" />
      </a>
    </div>
  );
}

const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-md bg-line", className)} />
);

export function GitHubDashboard() {
  const user = links.githubUsername;
  const [profile, setProfile] = useState<State<GhUser>>({ status: "loading" });
  const [repos, setRepos] = useState<State<GhRepo[]>>({ status: "loading" });
  const [contrib, setContrib] = useState<State<Contrib>>({ status: "loading" });

  const fetchAll = useCallback(
    (force = false) => {
      cachedJson<GhUser>(`gh:user:${user}`, `https://api.github.com/users/${user}`, force)
        .then((data) => setProfile({ status: "ok", data }))
        .catch((e: Error) => setProfile({ status: "error", message: e.message }));
      cachedJson<GhRepo[]>(`gh:repos:${user}`, `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, force)
        .then((data) => setRepos({ status: "ok", data }))
        .catch((e: Error) => setRepos({ status: "error", message: e.message }));
      // Public contribution calendar data (GitHub's REST API doesn't expose it without auth).
      cachedJson<Contrib>(`gh:contrib:${user}`, `https://github-contributions-api.jogruber.de/v4/${user}?y=last`, force)
        .then((data) => setContrib({ status: "ok", data }))
        .catch(() => setContrib({ status: "error", message: "Contribution calendar is unavailable right now." }));
    },
    [user],
  );

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const load = (force = false) => {
    setProfile({ status: "loading" });
    setRepos({ status: "loading" });
    setContrib({ status: "loading" });
    fetchAll(force);
  };

  const derived = useMemo(() => {
    if (repos.status !== "ok") return null;
    const own = repos.data.filter((r) => !r.fork);
    const stars = own.reduce((a, r) => a + r.stargazers_count, 0);
    const forks = own.reduce((a, r) => a + r.forks_count, 0);
    const langs = new Map<string, number>();
    own.forEach((r) => r.language && langs.set(r.language, (langs.get(r.language) ?? 0) + 1));
    const langList = [...langs.entries()].sort((a, b) => b[1] - a[1]);
    const withLang = langList.reduce((a, [, n]) => a + n, 0);
    const top = [...own]
      .filter((r) => !r.archived)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at))
      .slice(0, 6);
    return { stars, forks, langList, withLang, top };
  }, [repos]);

  const stats = [
    { label: "Public repos", value: profile.status === "ok" ? profile.data.public_repos : null, icon: BookMarked },
    { label: "Stars earned", value: derived?.stars ?? null, icon: Star },
    { label: "Forks", value: derived?.forks ?? null, icon: GitFork },
    { label: "Followers", value: profile.status === "ok" ? profile.data.followers : null, icon: Users },
  ];
  const statsFailed = profile.status === "error" && repos.status === "error";

  return (
    <Section
      id="github"
      index="05"
      label="github"
      title="GitHub dashboard"
      description="Live data from the public GitHub API — fetched in your browser and cached for 30 minutes."
    >
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted hover:text-fg"
        >
          <GitHubIcon /> github.com/{user} <ArrowUpRight className="size-3.5" />
        </a>
        <button
          onClick={() => load(true)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-xs text-muted hover:text-fg"
        >
          <RefreshCw className="size-3" /> Refresh
        </button>
      </div>

      {statsFailed ? (
        <ErrorBox message={repos.status === "error" ? repos.message : "Could not load GitHub data."} onRetry={() => load(true)} />
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.04}>
              <Card className="p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
                  <s.icon className="size-3.5" /> {s.label}
                </div>
                {s.value === null ? (
                  <Skeleton className="mt-3 h-7 w-12" />
                ) : (
                  <p className="mt-2 text-2xl font-semibold tabular-nums">{s.value}</p>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      )}

      <Reveal>
        <Card className="mt-4 p-5">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-subtle">contribution calendar</h3>
          {contrib.status === "loading" && <Skeleton className="h-28 w-full" />}
          {contrib.status === "error" && <ErrorBox message={contrib.message} onRetry={() => load(true)} />}
          {contrib.status === "ok" && <Heatmap data={contrib.data} />}
        </Card>
      </Reveal>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <Card className="h-full p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle">languages</h3>
            <p className="mt-1 text-xs text-subtle">primary language, by repository count</p>
            {repos.status === "loading" && <Skeleton className="mt-4 h-32 w-full" />}
            {repos.status === "error" && <p className="mt-4 text-sm text-muted">{repos.message}</p>}
            {derived && (
              <>
                <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-line">
                  {derived.langList.map(([l, n]) => (
                    <span key={l} style={{ width: `${(n / derived.withLang) * 100}%`, background: langColors[l] ?? "var(--subtle)" }} />
                  ))}
                </div>
                <ul className="mt-4 space-y-2">
                  {derived.langList.map(([l, n]) => (
                    <li key={l} className="flex items-center gap-2 text-sm">
                      <span className="size-2.5 rounded-full" style={{ background: langColors[l] ?? "var(--subtle)" }} />
                      <span>{l}</span>
                      <span className="ml-auto font-mono text-xs text-subtle">
                        {n} repo{n === 1 ? "" : "s"}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="h-full p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-subtle">repositories</h3>
            {repos.status === "loading" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-20" />
                ))}
              </div>
            )}
            {repos.status === "error" && <p className="mt-4 text-sm text-muted">{repos.message}</p>}
            {derived && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {derived.top.map((r) => (
                  <li key={r.name}>
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-lg border border-line p-3.5 transition-colors hover:border-line-strong"
                    >
                      <span className="flex items-center gap-1 font-mono text-sm">
                        {r.name}
                        <ArrowUpRight className="size-3.5 text-subtle opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 line-clamp-2 text-xs text-muted">{r.description || "No description"}</span>
                      <span className="mt-auto flex items-center gap-3 pt-3 font-mono text-[11px] text-subtle">
                        {r.language && (
                          <span className="flex items-center gap-1">
                            <span className="size-2 rounded-full" style={{ background: langColors[r.language] ?? "var(--subtle)" }} />
                            {r.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Star className="size-3" /> {r.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitFork className="size-3" /> {r.forks_count}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
