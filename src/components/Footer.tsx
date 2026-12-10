import { Mail } from "lucide-react";
import { links, profile } from "@/data/profile";
import { GitHubIcon, LinkedInIcon } from "./ui";

const icon = "text-ink transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-line py-10 text-center">
      <div className="flex justify-center gap-6">
        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}>
          <GitHubIcon className="size-5" />
        </a>
        {links.linkedin && (
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={icon}>
            <LinkedInIcon className="size-5" />
          </a>
        )}
        <a href={`mailto:${links.email}`} aria-label="Email" className={icon}>
          <Mail className="size-5" />
        </a>
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
