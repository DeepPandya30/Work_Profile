"use client";

import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { links } from "@/data/profile";
import { Reveal, Section } from "./ui";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-fg placeholder:text-subtle transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-amber-100";

export function Contact() {
  const [sent, setSent] = useState(false);

  // Static site: compose the message in the visitor's mail app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = String(f.get("subject") || "Hello from your portfolio");
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Section id="contact" icon={Mail} title="Contact">
      <Reveal className="mx-auto max-w-md">
        <form onSubmit={onSubmit} className="space-y-3 rounded-3xl border border-line-strong bg-accent-soft p-7">
          <p className="font-semibold text-accent">Reach out</p>
          <p className="!mt-1 pb-2 text-sm text-ink">Building something in markets or ML? Let&apos;s talk.</p>
          <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
          <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
          <input name="subject" placeholder="Subject" aria-label="Subject" className={field} />
          <textarea name="message" required rows={4} placeholder="Your message" aria-label="Your message" className={field} />
          <div className="flex items-center gap-4 pt-2">
            <button
              type="submit"
              className="h-11 rounded-full bg-fg px-7 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              Send
            </button>
            {sent && <span className="text-sm text-accent">Opening your mail app…</span>}
          </div>
        </form>
      </Reveal>
    </Section>
  );
}
