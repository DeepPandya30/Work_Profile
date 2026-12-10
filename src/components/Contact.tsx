"use client";

import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { links, profile } from "@/data/profile";
import { Card, GitHubIcon, LinkedInIcon, Reveal, Section } from "./ui";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  const channels = [
    links.email && { label: "Email", value: links.email, href: `mailto:${links.email}`, icon: Mail },
    links.linkedin && { label: "LinkedIn", value: links.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: links.linkedin, icon: LinkedInIcon },
    { label: "GitHub", value: links.github.replace(/^https?:\/\//, ""), href: links.github, icon: GitHubIcon },
  ].filter(Boolean) as { label: string; value: string; href: string; icon: typeof Mail }[];

  // Static site: compose the message in the visitor's mail client.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(form.subject || `Hello ${profile.name.split(" ")[0]}`)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const input =
    "w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none transition-colors placeholder:text-subtle focus:border-accent";

  return (
    <Section
      id="contact"
      index="06"
      label="contact"
      title="Let's talk."
      description="Open to conversations about quantitative engineering, risk, machine learning and interesting engineering problems."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="space-y-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-elev p-4 transition-colors hover:border-line-strong"
                >
                  <span className="grid size-10 place-items-center rounded-lg border border-line text-muted group-hover:text-accent">
                    <c.icon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-subtle">{c.label}</span>
                    <span className="block truncate font-mono text-sm">{c.value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 text-subtle group-hover:text-fg" />
                </a>
              </li>
            ))}
          </ul>
          {links.email && (
            <button onClick={copy} className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted hover:text-fg">
              {copied ? <Check className="size-3.5 text-accent" /> : <Copy className="size-3.5" />}
              {copied ? "Copied" : "Copy email address"}
            </button>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <Card className="p-5 sm:p-6">
            {links.email ? (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs text-subtle">Name</label>
                    <input id="c-name" required className={input} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="mb-1.5 block text-xs text-subtle">Subject</label>
                    <input id="c-subject" className={input} placeholder="What's it about?" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs text-subtle">Message</label>
                  <textarea id="c-msg" required rows={5} className={input} placeholder="Hi Deep, …" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <div className="flex items-center gap-3">
                  <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-4 text-sm font-medium text-bg hover:opacity-90">
                    <Send className="size-4" /> Compose email
                  </button>
                  <span className="text-xs text-subtle">Opens in your mail app.</span>
                </div>
              </form>
            ) : (
              <p className="text-sm text-muted">
                The best way to reach me is via the channels listed here.
              </p>
            )}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
