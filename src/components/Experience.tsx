"use client";

import { motion, useScroll } from "framer-motion";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { timeline, type TimelineItem } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Pill, Reveal, Section } from "./ui";

/** Vertical timeline whose line draws itself as you scroll. */
function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <ol ref={ref} className="relative mx-auto max-w-4xl">
      <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line md:left-[183px]" />
      <motion.span
        aria-hidden
        style={{ scaleY: scrollYProgress }}
        className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gold md:left-[183px]"
      />
      {items.map((item, i) => (
        <li key={item.id} className="relative pb-14 pl-10 last:pb-0 md:grid md:grid-cols-[160px_1fr] md:gap-12 md:pl-0">
          <Reveal delay={0.05} className="mb-2 text-sm font-medium text-subtle md:mb-0 md:pt-1 md:text-right">
            {item.period}
          </Reveal>
          <motion.span
            aria-hidden
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9 }}
            className={cn(
              "absolute left-0 top-1.5 size-[15px] rounded-full border-[3px] border-bg ring-1 md:left-[176px]",
              item.current ? "bg-gold ring-gold" : "bg-accent-soft ring-line-strong",
            )}
          />
          <Reveal delay={0.1 + i * 0.02}>
            <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
            <p className="mt-0.5 text-sm font-medium text-accent">
              @ {item.org}
              {item.location && <span className="text-subtle"> · {item.location}</span>}
            </p>
            {item.meta && <Pill className="mt-3">{item.meta}</Pill>}
            {item.points && (
              <ul className="mt-3 space-y-1.5 text-sm text-ink">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="experience" icon={Briefcase} title="Experience">
      <Timeline items={timeline.filter((t) => t.kind === "work" || t.kind === "teaching")} />
    </Section>
  );
}

export function Education() {
  const edu = timeline.filter((t) => t.kind === "education");
  const wins = timeline.filter((t) => t.kind === "achievement");
  return (
    <Section id="education" icon={GraduationCap} title="Education">
      <Timeline items={edu} />
      {wins.length > 0 && (
        <div className="mx-auto mt-16 flex max-w-4xl flex-wrap justify-center gap-4">
          {wins.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.1} className="w-full sm:w-[calc(50%-0.5rem)]">
              <div className="flex gap-4 rounded-2xl border border-line bg-soft p-5">
                <Award className="size-6 shrink-0 text-accent" strokeWidth={1.6} />
                <div>
                  <p className="font-semibold leading-snug">{w.title}</p>
                  <p className="mt-1 text-sm text-muted">{w.org}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
