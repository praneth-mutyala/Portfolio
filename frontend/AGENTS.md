# Repository Guidelines

## Project Structure

The React/Vite application is in this directory. `src/` contains the single-page app: shared UI in `components/`, page sections in `sections/`, content data in `data/`, hooks in `hooks/`, and imported images in `assets/`. Static files served as-is belong in `public/` (including fonts and the resume). There is no configured test suite.

## Build, Test, and Development

Run commands from `frontend/`:

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production site in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint with the React and Oxc plugins.

Run `npm run build` and `npm run lint` before submitting changes. Deployment builds this directory with Node 22 and publishes `dist/` to GitHub Pages.

## Code and Content Conventions

Use functional React components in `.jsx` files and keep components focused. Use PascalCase for component filenames and names (for example, `ProjectCaseStudy.jsx`); use camelCase for hooks and data modules (for example, `useReveal.js`, `projects.js`). Keep portfolio copy and structured content in `src/data/`, rather than embedding it in presentation components. Preserve the existing design tokens and responsive patterns in `src/index.css`; use the theme colors instead of introducing raw color values. Follow the existing two-space JavaScript indentation and lint rules. Add `public/` asset URLs using `import.meta.env.BASE_URL` so they work under the `/Portfolio/` deployment path.

## Testing

No unit or integration test framework is configured. For UI changes, check the relevant page in `npm run dev` at desktop and mobile widths, then run the build and linter. Do not add test infrastructure without a clear need.

## Commits and Pull Requests

Git history includes short imperative messages such as “Fix frontend nested-repo push…” and “Use npm install…”. Follow that concise style. A pull request should explain the visible or functional change, list checks run, link related issues when available, and include screenshots for visual changes. Changes to the deployment workflow should call out their effect on the GitHub Pages release.
