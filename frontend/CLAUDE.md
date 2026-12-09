# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack
- React 19 (Vite) + Tailwind CSS v4 via `@tailwindcss/vite` (plugin in `vite.config.js`, both packages in this folder's devDependencies; no `tailwind.config.js`). If the plugin is missing, the build still succeeds but emits no utility classes — check `dist/assets/*.css` for raw `@theme`/`@tailwind` directives.
- Single scrolling page, no router — navigation is plain `#section` anchors
- No backend yet — fully static, deploys to GitHub Pages (see root `../CLAUDE.md` for the deploy workflow)
- Node via nvm (CI uses Node 22)
- Plain JSX, no TypeScript

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build (output in `dist/`)
- `npm run lint` — run oxlint (config in `.oxlintrc.json`: react + oxc plugins)
- `npm run preview` — preview the production build

No test suite is configured yet.

## Structure
- `src/App.jsx` — skip link, sticky `Nav`, `<main>` with the sections in order, `Footer`; also runs `useReveal()` once for scroll reveals.
- `src/sections/` — one component per page section, in order: `Hero` (`#top`), `Work` (`#work`), `Projects` (`#projects`), `Capabilities` (`#capabilities`), `About` (`#about`), `Contact` (`#contact`). The ids are the nav's anchor targets; nav links live in `components/Nav.jsx`, and `hooks/useActiveSection.js` highlights the one in view.
- `src/main.jsx` — rewrites pre-redesign `#/route` URLs (e.g. `#/projects` → `#projects`) before render so old shared links still land on the right section.
- `src/components/` — shared UI: `Section` (rule + label + h2, labels the `<section>`), `Container` (page width/gutters), `Links` (`TextLink`, `ButtonLink`; `external` adds ↗ and a screen-reader "opens in a new tab"), `Field` (a `<dl>` row that hides null values in production and shows a dashed `Todo` marker in dev), `RoleEntry`, `ProjectCaseStudy`, `Nav`, `Footer`.
- `src/data/` — all content: `profile.js` (identity, positioning, about, email, socials, education, certifications), `experience.js` (summary, problem/contribution/approach/result highlights, tools, full bullets), `projects.js` (case-study fields; `featured` picks the big layouts), `capabilities.js`. Components only render it. Missing evidence is marked `// TODO(content):` and left null — never fill it with invented copy.
- `src/assets/` — images imported by components (`profile.jpg` is the 4:5 crop used on the site; `profile.PNG` is the user's full-resolution original, kept on purpose)
- `public/` — served as-is: `monogram.svg` favicon, `fonts/` (self-hosted Newsreader, OFL), and the resume PDF (`Praneth Mutyala_Senior AI Engineer.pdf`)
- No icon library or sprite: the design uses text links with a `↗` glyph instead of icons.

## Motion
- Add `className="reveal"` (optionally `style={{ '--reveal-index': n }}`, n ≤ 3, for a 60ms stagger) to fade an element in on scroll. Styles are in `index.css`; nothing is hidden unless `useReveal` has set `<html data-reveal-ready>`, and reduced-motion users get no animation.

## Base path
`vite.config.js` sets `base: "/Portfolio/"` — the GitHub Pages project URL is `https://praneth-mutyala.github.io/Portfolio/`, and the path must match the repo name's case. In JSX, anything in `public/` must be referenced via `import.meta.env.BASE_URL` (e.g. `` `${import.meta.env.BASE_URL}some-file.pdf` ``), not a root-absolute `/some-file.pdf`, or it 404s in production. Root-absolute paths in `index.html` and CSS `url()` are rewritten by Vite automatically.

## Design system
- Light and dark themes, chosen automatically from `prefers-color-scheme` (no toggle). Colours are CSS variables on `:root` in `src/index.css`, overridden in a dark-mode media query, and exposed to Tailwind via `@theme inline` as `bg`, `surface`, `text`, `muted`, `line`, `accent` (e.g. `bg-surface`, `text-muted`). Use these, never raw hex.
- Headings use the serif `font-serif` (Newsreader); body uses the system sans stack.
- Sticky nav is 64px tall; `html { scroll-padding-top: 5rem }` keeps anchored headings clear of it.

## Conventions
- Functional components only, no class components
- Content lives in `src/data/`; components/pages just render it
- Don't add new npm packages without asking first
- Each page gets its content/layout spec worked out with the user before being built (interactively, sometimes captured in `SPEC.md` — currently the Experience page spec) — don't fabricate copy, bios, links, or content that hasn't actually been provided
