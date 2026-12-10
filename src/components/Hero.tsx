"use client";

import { motion } from "framer-motion";
import { FileDown, Mail, MapPin } from "lucide-react";
import { links, profile } from "@/data/profile";
import { asset } from "@/lib/utils";
import { DotField } from "./DotField";
import { Terminal } from "./Terminal";
import { ButtonLink, GitHubIcon, LinkedInIcon } from "./ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const words = profile.name.split(" ");
  return (
    <section id="top" className="relative overflow-clip">
      <DotField />
      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pb-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-elev px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.role} · HFT
          </motion.div>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className="mr-[0.25em] inline-block"
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 flex items-center gap-1.5 font-mono text-xs text-subtle"
          >
            <MapPin className="size-3.5" /> {profile.location}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {links.resume && (
              <ButtonLink variant="primary" href={asset(links.resume)} download>
                <FileDown className="size-4" /> Download Resume
              </ButtonLink>
            )}
            <ButtonLink href={links.github}>
              <GitHubIcon /> GitHub
            </ButtonLink>
            {links.linkedin && (
              <ButtonLink href={links.linkedin}>
                <LinkedInIcon /> LinkedIn
              </ButtonLink>
            )}
            <ButtonLink href="#contact">
              <Mail className="size-4" /> Contact
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
