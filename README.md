# Portfolio

React/Vite portfolio site. The application and its dependencies live in `frontend/`.

## Local development

```sh
cd frontend
npm install
npm run dev
```

## Deploy to Vercel

1. Import this Git repository into Vercel as a new project.
2. Set **Root Directory** to `frontend` and **Framework Preset** to **Vite**.
3. Select **Node.js 22.x** in the project settings.
4. Deploy. No environment variables are required.

`frontend/vercel.json` configures dependency installation with `npm install`,
builds with `npm run build -- --base=/`, and publishes `dist/`. The base override
makes asset and resume URLs work at the root of the Vercel domain. The normal
`npm run build` command retains `/Portfolio/` for the existing GitHub Pages workflow.

To check the Vercel build locally, run these commands from `frontend/`:

```sh
npm run build -- --base=/
npm run preview -- --base=/
```

Open the local URL printed by Vite. Run `npm run lint` to check the source code.
