"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { focusAreas, links, marquee, profile } from "@/data/profile";
import { asset } from "@/lib/utils";
import { Eyebrow, GitHubIcon, LinkedInIcon, Reveal, ease } from "./ui";

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft warm backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-24 size-[520px] rounded-full bg-amber-100/60 blur-3xl" />
        <div className="absolute right-0 top-40 size-[420px] rounded-full bg-slate-200/50 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.headline.map((line, i) => (
              <span key={line} className="block pb-1">
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.1 + i * 0.2, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6, ease }}
            className="mt-8 max-w-lg space-y-3 text-ink"
          >
            {profile.heroLines.map((l) => (
              <p key={l}>{l}</p>
            ))}
            <p className="pt-1 text-lg font-semibold text-fg">
              I&apos;m {profile.name}, {profile.role} in high-frequency trading.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              Get in touch
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="size-5" />
            </a>
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="size-5" />
              </a>
            )}
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="size-4" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease }}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent-soft via-white to-slate-100 shadow-[0_40px_90px_-40px_rgba(11,31,58,0.3)]">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(profile.photo)} alt={profile.name} className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center">
                <span className="font-serif text-8xl text-fg/80">{initials}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Focus areas */}
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="border-t border-line pt-12">
          <Reveal>
            <Eyebrow>What I work on</Eyebrow>
          </Reveal>
          <div className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
            {focusAreas.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1} className="sm:px-8 sm:first:pl-0">
                <h3 className="font-serif text-2xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <a href="#experience" aria-label="Scroll down" className="mx-auto mt-14 flex w-fit text-subtle hover:text-accent">
          <ArrowDown className="size-5" />
        </a>
      </div>
    </section>
  );
}

export function Marquee() {
  const row = marquee.map((w) => `${w} •`).join(" ");
  return (
    <div aria-hidden className="overflow-hidden border-y border-line bg-accent-soft py-3.5">
      <div className="marquee">
        {[0, 1].map((k) => (
          <span key={k} className="whitespace-nowrap pr-6 text-sm font-semibold uppercase tracking-[0.35em] text-accent/70">
            {row} {row} {row}
          </span>
        ))}
      </div>
    </div>
  );
}
