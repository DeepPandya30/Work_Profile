// Tiny cross-component event bus (palette, terminal, cards talk through window events).

export function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {}
  return next;
}

export const openPalette = () => window.dispatchEvent(new Event("palette:open"));

export const highlightTech = (tech: string | null) =>
  window.dispatchEvent(new CustomEvent("tech:highlight", { detail: tech }));

/** Scroll to a project card and expand it. */
export function openProject(id: string) {
  const hidden = !document.getElementById(`project-${id}`);
  // Card may be hidden by a category filter: reset filters first, then wait for it to mount.
  if (hidden) window.dispatchEvent(new Event("projects:reset"));
  setTimeout(() => {
    window.dispatchEvent(new CustomEvent("project:open", { detail: id }));
    document.getElementById(`project-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, hidden ? 120 : 0);
}

/** Select a live product in the showcase and scroll to it. */
export function selectProduct(id: string) {
  window.dispatchEvent(new CustomEvent("product:select", { detail: id }));
  document.getElementById("live")?.scrollIntoView({ behavior: "smooth" });
}

export const scrollToSection = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
