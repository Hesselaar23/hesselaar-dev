# hesselaar.dev

My little corner of the internet: the projects that work, and the graveyard of the ones that didn't.

- `site/` is the whole website (plain HTML, CSS and JS, no build step). Cloudflare (Workers static assets, see `wrangler.jsonc`) publishes it on every push to `main`.
- Add or bury a project in `site/data.js`.
- `npm test` runs the tests (Node 20+, no dependencies).
- Preview locally: `python3 -m http.server -d site 8080`, then open http://localhost:8080
