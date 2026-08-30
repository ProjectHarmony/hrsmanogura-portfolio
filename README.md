# Harmon Rod Manogura — Developer Portfolio

A personal portfolio site built with React and Vite. It's meant to be shown to recruiters
and interviewers, so every technical decision below is one you should be able to defend
in a conversation — see [Interview Talking Points](#interview-talking-points) at the
bottom.

## ⚠️ Before you publish this

The three entries in [`src/data/projects.ts`](src/data/projects.ts) use real screenshots
of the live sites. Add a GitHub link where you have one, and make sure you can still
speak to every project on the page in detail.

## Tech stack

| Tool | Why it's here |
|---|---|
| React + Vite | Fast dev server, small production bundles, no framework magic to explain away in an interview. |
| TypeScript | Catches prop/data-shape mistakes at build time instead of in the browser. |
| React Router | Only used for one real thing: a separate, lazy-loaded route per project case study. |
| Tailwind CSS v4 | Utility classes instead of hand-rolled CSS files; no runtime cost, purges unused styles at build time. |
| ESLint + Prettier | Consistent code style and basic correctness/accessibility linting (`eslint-plugin-jsx-a11y`). |

Deliberately **not** included: Redux/state libraries (there's no state that needs
sharing across distant components), a CSS-in-JS runtime, a UI kit, or a backend
framework — none of them would solve a real problem this project has.

## Project structure

```
src/
├── assets/        Static images (project placeholder screenshots)
├── components/    Generic, reusable UI (Nav, Button, ProjectCard, ErrorBoundary...)
├── sections/      One file per portfolio section (Hero, About, Skills, Contact...)
├── pages/         Route-level components (Home, ProjectDetail, NotFound)
├── layouts/       RootLayout — nav + footer shell every page shares
├── hooks/         Reusable stateful logic (useInViewAnimation, ...)
├── data/          Content: experience.ts, skills.ts, projects.ts, education.ts, site.ts
└── utils/         Small pure helpers (class-name joining)
```

Content lives in `src/data/*.ts`, separate from the components that render it. To
update your experience, skills, or projects, edit those files — you don't need to touch
any component.

## Installation

```bash
npm install
```

No environment variables or backend are required — the site is fully static.

## Development

```bash
npm run dev
```

Runs the Vite dev server at `http://localhost:5173`.

## Production build

```bash
npm run build    # type-checks (src and vite.config.ts) then builds
npm run preview  # serves the production build locally at http://localhost:4173
```

## Linting & formatting

```bash
npm run lint
npm run format
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import it in Vercel — it auto-detects the Vite framework preset.
3. Deploy. No environment variables needed.

`vercel.json` includes a rewrite so client-side routes like `/projects/some-slug`
resolve correctly instead of 404ing on a hard refresh (a static SPA has no server-side
knowledge of React Router's routes without this).

## Contact

The Contact section links directly to email, phone, LinkedIn, and GitHub
(`src/data/site.ts`) instead of a form — there's no backend, no API key to protect, and
no submission to lose to a misconfigured mail provider. It's a deliberate tradeoff for a
personal site: a recruiter clicking "Email" opens their own mail client with the address
pre-filled, which is one click instead of typing a message into a form and waiting.

## Performance optimizations

| Optimization | Problem it solves | Tradeoff |
|---|---|---|
| Route-level code splitting (`React.lazy` for `ProjectDetail`) | Without it, code for a page most visitors never open still ships in the initial bundle. | One extra network request + a loading state the first time someone opens a case study. |
| System font stack (no web font download) | Web fonts block text rendering until downloaded, or cause a visible font swap (layout shift, flash of unstyled text). | Less typographic personality than a custom font. |
| `loading="lazy"` on project card images | Images below the fold don't need to compete with above-the-fold content for bandwidth on page load. | Slight delay before an image appears if the user scrolls to it very quickly. |
| Explicit `width`/`height` on every `<img>` | Without dimensions, the browser doesn't reserve space for an image before it loads, causing content to jump (layout shift) once it does. | None — this should always be done. |
| `prefers-reduced-motion` respected (global CSS + `usePrefersReducedMotion`) | Motion-triggered discomfort for users who've asked the OS to reduce it. | None — it's an accessibility requirement, not a performance one, but it's cheap to add alongside the animation work. |
| No state-management library, no UI kit | Every dependency is extra JavaScript to download, parse, and ship in bug reports. | You write a bit more code by hand instead of importing it. |

### Why the hero section has no photo

The hero is text plus two buttons — there is no image competing to be the page's
Largest Contentful Paint (LCP) element. That's a deliberate choice: the fastest image
to load is the one you don't request at all. If you add a professional photo later,
load it **eagerly** (no `loading="lazy"`) since it's above the fold and likely to be
the LCP element, give it explicit `width`/`height`, and export it as WebP. Everything
below the fold (project screenshots) should stay `loading="lazy"` — the browser can
defer them without the user noticing, since they aren't visible yet anyway.

## Accessibility

- Skip-to-content link as the first focusable element on every page.
- One `<h1>` per page, with `<h2>`s for each section — heading order isn't skipped.
- Visible focus ring (`:focus-visible`) applied consistently, not suppressed anywhere.
- Mobile nav toggle button uses `aria-expanded`/`aria-controls` instead of a generic div.
- Decorative images use empty/meaningful `alt` appropriately; icon-only buttons get a
  `sr-only` label.
- `eslint-plugin-jsx-a11y` runs as part of `npm run lint`, catching common mistakes
  (missing alt text, invalid ARIA, non-interactive elements with click handlers) before
  they ship.

## SEO

- Descriptive `<title>` and `<meta name="description">` in `index.html`.
- Open Graph and Twitter Card tags for link previews.
- `robots.txt` and `sitemap.xml` in `public/`.
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) instead of generic
  `<div>`s, which both screen readers and search engines use to understand page
  structure.

**Before going live**, replace `https://your-portfolio-domain.com` in `index.html`,
`public/robots.txt`, `public/sitemap.xml`, and `src/data/site.ts` with your real domain.

## Lighthouse results

Measured against the production build (`npm run build && npm run preview`) via
`npx lighthouse http://localhost:4173 --output=json`:

| Category | Score |
|---|---|
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Key metrics from that run: Largest Contentful Paint 1.4s, Cumulative Layout Shift 0,
Total Blocking Time 10ms. This was measured on `localhost` with no real network
latency and placeholder SVG images (much lighter than real photos), so treat it as a
best-case number — re-run it after you swap in real project screenshots and a deployed
URL, and expect it to move a little.

## Error handling

- **Failed lazy-loaded route**: `ErrorBoundary` around the `Suspense` boundary for
  `ProjectDetail` catches a failed dynamic import (e.g. a stale deploy or flaky
  connection) and shows a friendly retry message instead of a blank page.
- **Unknown project slug**: `/projects/anything-invalid` renders the same `NotFound`
  page as an unmatched route, rather than crashing.
- **Unmatched routes**: a catch-all route renders a 404 page with a link home.

## Design decisions worth knowing

- **Dark, high-contrast, text-first design** — avoids the generic gradient/glassmorphism
  look, keeps focus on the content (experience, projects), and is cheap to render.
- **One accent color** (`--color-accent`, a teal) used sparingly for links, focus
  rings, and highlights, so it stays meaningful instead of decorative.
- **CSS variables + Tailwind's `@theme`** for the palette, defined once in
  `src/index.css`, so changing the brand color is a one-line edit.

---

## Interview Talking Points

**Q: Why React + Vite instead of Next.js or Create React App?**
This is a static, client-rendered site with no server-side rendering or data-fetching
needs — Next.js's SSR/SSG machinery wouldn't be used, so it would just be extra
complexity. Vite gives a fast dev server (native ES modules, no bundling in dev) and an
optimized Rollup-based production build, with far less configuration than the
now-unmaintained Create React App.

**Q: Why break the UI into components and sections instead of one big file?**
Each section (Hero, Projects, Contact...) has its own data needs and can be reasoned
about, tested, and changed independently. Shared pieces (Button, ProjectCard) live in
`components/` so a style change happens in one place instead of six.

**Q: Why lazy-load the project case-study page?**
Most visitors read the landing page and never click into a case study. Bundling that
page's code into the main JS file means everyone pays for a page most people don't
visit. `React.lazy` + dynamic `import()` splits it into its own chunk that only loads
when someone actually clicks "Case study."

**Q: Why code-split at the route level specifically, not more aggressively?**
Splitting every small component into its own chunk adds network-request overhead that
can outweigh the savings for anything above roughly a few KB. Route-level splitting is
where the win is obvious and measurable: the case-study page is a separate chunk
(~2KB gzipped) at build time, and the small sections that build the landing page stay
together since they all render on first load anyway.

**Q: How did you approach image optimization?**
Every image ships with explicit `width`/`height` so the browser reserves layout space
before the image loads — this is what keeps Cumulative Layout Shift at 0. Below-the-fold
images (project cards) use `loading="lazy"` so they don't compete for bandwidth with
content the user can already see. The hero has no image at all, so there's nothing
above the fold to optimize away — the text itself is the LCP element.

**Q: What did Lighthouse tell you, and what did you do about it?**
I ran Lighthouse against the actual production build rather than assuming a score.
It came back 100 across Performance, Accessibility, Best Practices, and SEO on
localhost. I'm explicit in the README that this is a best-case number (no real network
latency, lightweight placeholder images) and that it should be re-run after real
project screenshots and a live domain are in place.

**Q: How did you handle accessibility?**
Mostly with correct HTML: semantic landmarks, one heading per level, and a visible focus
style that's never suppressed. ARIA is only added where HTML doesn't already provide the
behavior — for example `aria-expanded`/`aria-controls` on the mobile menu button.

**Q: How does responsive design work here?**
Tailwind's mobile-first breakpoints mean the base styles target small screens, and
larger layouts (like the multi-column project grid) are added at `sm:`/`lg:` breakpoints
— rather than starting from a desktop layout and cramming it down. The nav collapses to
a hamburger menu below `md:`, tested down to a 375px viewport.

**Q: Why links instead of a contact form?**
A form needs somewhere to send its submissions — either a third-party email API (an API
key to protect) or a backend to write (infrastructure a static portfolio doesn't
otherwise need). Linking straight to `mailto:`/`tel:`/LinkedIn/GitHub gets a recruiter
in touch in one click, with zero moving parts to misconfigure or have go down.

**Q: How is error handling structured?**
Errors are handled at the boundary where they can actually happen: an `ErrorBoundary`
around the lazy-loaded route catches a failed chunk load (e.g. a stale deploy) instead
of showing a blank page, and unmatched routes render a 404 instead of crashing. None of
these expose a raw stack trace to the user — those go to `console.error` for debugging
instead.

**Q: How did you decide what NOT to add?**
Every dependency was justified by a problem it solves that the alternative (writing it
by hand, or not having the feature) doesn't solve well enough. There's no Redux because
there's no state shared across distant, unrelated components. No CSS-in-JS runtime
because Tailwind's utility classes cover the same need at build time instead of
runtime. No UI kit because the design is simple enough that a handful of custom
components (`Button`, `ProjectCard`) are less code than configuring someone else's.
