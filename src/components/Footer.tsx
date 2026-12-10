import { links, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <p>
          Built with Next.js, Tailwind & Framer Motion ·{" "}
          <a href={`${links.github}/Work_Profile`} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            source
          </a>
        </p>
      </div>
    </footer>
  );
}
