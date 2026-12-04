# finandnance.com — Agent Instructions

Marketing site for the _Fin and Nance_ children's book series on financial literacy ([finandnance.com](https://finandnance.com)). Vue 3 + Vite + Tailwind CSS, deployed to Cloudflare Pages.

## Repository standards

[garretpatten/github-standards](https://github.com/garretpatten/github-standards) is the
**canonical source of truth** for how every `garretpatten` repository must be structured
and maintained: license, security policy, contributing, community files, README
branding, CODEOWNERS, branch protection, pull requests, signed commits, Dependabot,
dependency hygiene, secret hygiene, workflow permissions, action pinning, repository
metadata, CI and quality, and exceptions.

- **Before starting any task**, read the current standards from the source of truth
  rather than from memory or a cached copy — they change over time. The standards index
  is at <https://github.com/garretpatten/github-standards#standards-files>; fetch raw
  files from
  `https://raw.githubusercontent.com/garretpatten/github-standards/master/<standard>.md`
  (via web fetch, `curl`, or `gh api`) and read every standard relevant to the task.
- **While working**, apply the standards to every change: workflows, dependency files,
  community files, repository metadata, and commit practices must conform to the
  standards as they exist at the time of the change.
- **When you detect drift** — this repository lagging behind a standard that changed —
  bring the repository back in line as part of normal work and call it out in your
  summary. If an update would be large or ambiguous, propose it instead of applying it
  silently.
- **Before finishing**, confirm the work satisfies the
  [verification](https://github.com/garretpatten/github-standards/blob/master/verification.md)
  standard and that local checks pass.
- For a full compliance review, use the `github-audit` skill, which audits a repository
  against these standards and reports numbered findings.

## Commands

Requires Node.js **24+** (see `.nvmrc` / `package.json` engines).

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview production build
npm test         # full local gate: unit tests, production build, a11y audit
npm run test:unit:watch     # unit tests in watch mode
npm run test:unit:coverage  # unit tests with V8 coverage + thresholds
npm run test:a11y           # axe-core/Playwright accessibility audit
```

Unit tests (Vitest + `@vue/test-utils` + jsdom) live in `src/**/__tests__/`. Run them after changes; PRs are gated on them via `.github/workflows/unit-tests.yaml`. Verify visual changes manually in the browser after `npm run dev` or `npm run preview`.

## Project layout

```text
src/
├── components/    # Header, Footer, BookCard, …
├── views/         # LandingView, AboutView, BooksView
├── router/        # Route definitions (createWebHistory)
├── stores/        # Pinia stores (theme / dark mode)
├── assets/css/    # Tailwind layers + motion utilities (main.css)
├── App.vue        # Shell: Header, router-view transition, Footer, theme init
└── main.js        # App bootstrap
public/             # Static assets served at site root (images, _redirects)
```

Path alias: `@` → `src/` (see `vite.config.js`).

## Stack and patterns

- **Vue 3** with `<script setup>` and the Composition API. No Options API in new code.
- **Vue Router** for pages; add routes in `src/router/index.js` and create a view under `src/views/`.
- **Pinia** for shared state. `useThemeStore` in `src/stores/theme.js` keeps **`dark`** on `<html>` — the UI is **Gruvbox Dark Hard only** (system light mode is ignored).
- **Tailwind CSS** for styling. Prefer utility classes in templates; shared motion/UI patterns live in `src/assets/css/main.css` (`@layer components` / `@layer utilities`).
- **@vueuse/core** where composables help.
- **Vitest** (`vitest.config.js`, jsdom + `@vue/test-utils`) for unit tests under `src/**/__tests__/`. Gate PRs via `.github/workflows/unit-tests.yaml`.

Reuse existing components (`BookCard`, etc.) before adding new abstractions.

## Styling and UX

- **Dark / theme**: `darkMode: "class"` in `tailwind.config.js`; **`index.html` + `theme.js` always add `dark`** so the pastel light shell is never used. Keep `dark:` variants where dual utilities remain.
- **Palette**: Theme colors (`cobalt`, `iris`, `forest`, `sun`, **`torch`** orange, **`ruby`** red, `gray`) in `tailwind.config.js` match Gruvbox Dark Hard ANSI bright/normal pairs (dotfiles Kitty `Gruvbox-Dark-Hard.conf`). Prefer tokens over arbitrary hex.
- **Motion**: Default interaction timing is **230ms** (`duration-[230ms]`). Reuse classes like `interactive-lift`, `soft-enter`, and route/menu transitions defined in `main.css` instead of one-off animations.
- **Layout**: `container mx-auto` with responsive padding matches `App.vue`. Keep pages readable (`max-w-*` on content sections).
- **Accessibility**: Preserve `aria-*` on interactive controls (e.g. mobile nav in `Header.vue`).

## Deployment

- Build output: `dist/`. `base` is `/` for Cloudflare Pages.
- SPA routing: `public/_redirects` (and root `_redirects`) use `/* /index.html 200`.
- Put new static files in `public/` when they need a fixed URL path.

## Pull requests and security

PRs run the reusable **Security Checks** workflow (Semgrep, Trufflehog). Avoid introducing secrets, credentials, or sensitive personal data in the repo.

## Scope and changes

- Keep diffs focused on the requested task. No drive-by refactors or unrelated file edits.
- Do not edit generated output (`dist/`) or commit unless the user asks.
- Content changes (copy, book lists) usually belong in the relevant view or component under `src/views/` or `src/components/`.
- License: MIT — see [LICENSE](./LICENSE).

## Canonical references

| Concern                        | File                        |
| ------------------------------ | --------------------------- |
| App shell & route transitions  | `src/App.vue`               |
| Navigation & responsive header | `src/components/Header.vue` |
| Theme / dark mode              | `src/stores/theme.js`       |
| Routes                         | `src/router/index.js`       |
| Global CSS & motion            | `src/assets/css/main.css`   |
| Tailwind theme                 | `tailwind.config.js`        |
| Vite / build                   | `vite.config.js`            |

## GitHub Actions

Whenever a GitHub workflow is added, all GitHub Action pins in that workflow
should be updated to point to the full-length commit SHA of the most recent
release.
