# hesselaar.dev

My little corner of the internet: the projects that work, and the graveyard of the ones that didn't.

Built with Vite, React, Tailwind CSS and [shadcn/ui](https://ui.shadcn.com).

- Add a project or bury one in `src/data.ts`.
- `npm install` once, then:
  - `npm run dev`: local preview with hot reload
  - `npm test`: run the tests (Vitest)
  - `npm run build`: build the site into `dist/`
- Deploy: Cloudflare Workers static assets (see `wrangler.jsonc`) serves `dist/`. In Cloudflare's build settings the build command is `npm run build` (output: `dist`); every push to `main` publishes.
- Add more shadcn components with `npx shadcn@latest add <name>`.
