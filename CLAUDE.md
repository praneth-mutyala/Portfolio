# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repo layout
- The actual project — a React/Vite portfolio site — lives entirely in `frontend/`. Run all commands (`npm run dev`, `npm run build`, `npm run lint`) from inside `frontend/`, not from this root.
- See `frontend/CLAUDE.md` for the real stack details, commands, architecture, and conventions.
- The `package.json`/`package-lock.json`/`node_modules` at this root are vestigial (leftover `tailwindcss` / `@tailwindcss/vite` install predating the `frontend/` app) — not part of the build, don't add dependencies here.
- The git repo is rooted here (not in `frontend/`). Branch `main`.

## Deployment
- `.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`: Node 22, `npm install` + `npm run build` in `frontend/`, uploads `frontend/dist`. Pushing to `main` = publishing the live site.
- Uses `npm install`, not `npm ci`, deliberately — don't switch it back.
