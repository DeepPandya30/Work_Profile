export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a /public asset path with the deploy base path (GitHub Pages sub-path). */
export function asset(path: string) {
  if (!path || /^https?:\/\//.test(path)) return path;
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const norm = (s: string) => s.trim().toLowerCase();
