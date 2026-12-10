# Work_Profile — Deep Pandya

Interactive developer portfolio for **Deep Pandya** — Quantitative Risk Analyst (HFT) with a background in machine learning, deep learning, NLP and data engineering.

**Live:** https://deeppandya30.github.io/Work_Profile/

Built with Next.js (static export), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Features

- **Hero** with a cursor-reactive dot field and an interactive terminal (`help`, `ls`, `open <project>`, `stack <tech>`, `experience`, `theme`, `email`, Tab completion, ↑/↓ history, tappable command chips)
- **⌘K / Ctrl+K / `/` command palette** — fuzzy search to jump to sections, open projects, highlight technologies, toggle theme, copy email
- Scroll progress bar and cursor spotlight on cards
- **About** — intro, current role, interests
- **Live products** — Morning Market Brief, AI Pulse and Amey AI Labs with real screenshots in a browser frame, live reachability status, features and links (terminal `live` / `visit <id>`, palette)
- **Experience timeline** — filterable (work / education / teaching / achievements), expandable entries
- **Project explorer** — category filters, expandable cards with problem, implementation and architecture flow
- **Skills explorer** — click a technology to highlight the projects that use it (no fake proficiency bars)
- **GitHub dashboard** — live stats, contribution calendar, languages and repositories from the public GitHub API, cached 30 min with graceful fallbacks on rate limits/errors
- **Contact** — links plus a mail-composer form (no backend required)
- Dark-first with light mode, responsive, keyboard accessible, respects `prefers-reduced-motion`, SEO metadata + JSON-LD

## Editing content

Everything lives in **`src/data/profile.ts`** — name, links, timeline, projects, skills. Components read from it; no other changes needed.

Things to fill in (marked `TODO` in that file):

| Field | What to set |
| --- | --- |
| `links.linkedin` | LinkedIn profile URL (enables LinkedIn buttons) |
| `links.resume` | Add `public/resume.pdf`, then set this to `"/resume.pdf"` to show the Download Resume button |
| `timeline[quant-risk].period` | Joining month, e.g. `"Oct 2026 – Present"` |
| `timeline[ait-be].title` | Exact undergraduate degree name |
| `products[]` | Live products — add an entry and a screenshot in `public/products/` |
| `projects[].demo` / `images` | Live demo URLs and screenshots (put images in `public/projects/`) |

Empty strings hide the corresponding UI.

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
```

## Deploy — GitHub Pages (current setup)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Repo **Settings → Pages → Source: GitHub Actions** (already configured).
2. Push to `main`. The site is published at `https://<user>.github.io/<repo>/`.

The workflow sets `PAGES_BASE_PATH=/<repo-name>` so assets resolve under the sub-path. If you rename the repo, also update `site.url` in `src/data/profile.ts`, `public/robots.txt` and `public/sitemap.xml`.

## Deploy — Vercel (alternative)

1. Import the repo at https://vercel.com/new (framework preset: Next.js).
2. Leave `PAGES_BASE_PATH` unset — the site is served from the root.
3. Update `site.url` in `src/data/profile.ts` to the Vercel domain.

Or via CLI: `npm i -g vercel && vercel --prod`.

## Project structure

```
src/
  app/            layout (SEO, theme bootstrapping), page, global styles
  components/     Hero, Terminal, About, Experience, Projects, Skills,
                  GitHubDashboard, Contact, Nav, Footer, ui primitives
  data/profile.ts all site content
  lib/utils.ts    base-path + helpers
profile-readme/   README for the GitHub profile repo (DeepPandya30/DeepPandya30)
```

## GitHub profile README

`profile-readme/README.md` is ready to use as your GitHub profile page: create a public repo named exactly **`DeepPandya30`** and copy the file into it as `README.md`.
