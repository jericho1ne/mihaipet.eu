# mihaipet.eu

Static portfolio website built with Vue 3, Vite, TypeScript, and Sass, managed
with pnpm.

![Portfolio landing page with an interactive skills graph and profile links](landing-page.jpg)

Use Node 24 (`nvm use`) and pnpm 10.25.0, pinned in `package.json`.

```sh
pnpm install
pnpm dev
```

Commands:

- `pnpm check` — strict TypeScript and Vue template checks, including Vite config.
- `pnpm typecheck` — alias for `pnpm check`.
- `pnpm build` — typecheck, then build the static site into `dist/`.
- `pnpm preview` — serve the production build locally.
- `pnpm clean` — prune the pnpm store, remove `node_modules`, and reinstall;
  copied from `../math-grade/web`.

`src/styles/main.scss` is the central style entrypoint, imported by `src/main.ts`.
Layouts use native flexbox with no CSS framework. Shared Sass mixins in
`src/styles/_mixins.scss` cover flex rows, vertical stacks, content widths,
breakpoints, and keyboard focus. Styles are split into base, layout, home, and
component modules. Google Fonts is linked in `index.html`; the homepage graph
uses Vue and the `d3-force` module.

The main app has one HTML entrypoint, `index.html`. Vue Router uses clean URLs:
`/`, `/projects`, `/film-and-photo`, `/tutorials`, and `/project/:slug`.
The old `.html` URLs redirect to their clean equivalents, preserving query strings
and fragments. Unknown routes display a page-not-found view.

Routes live in `src/router.ts`. Project routes come from `src/data/projects.json`;
adding a project requires no HTML file. Main page metadata lives in
`src/data/pages.json`. Titles, descriptions, canonical URLs, and Open Graph metadata
update after navigation in the browser. Social crawlers that do not run JavaScript
see the default homepage metadata in `index.html`.

Files in `public/` are served at the site root and copied unchanged to `dist/`.
This includes the media, resume, project images, sitemap, Apache configuration,
and the independent cycling archive at `/cycling/` (which retains its original
scripts and styling).

Deploy the contents of `dist/` to a static host. The included `.htaccess` configures
Apache with legacy redirects and an `index.html` fallback for Vue Router. Other
hosts must serve existing files normally and rewrite application URLs to
`/index.html` so direct visits and refreshes work. Vite dev and preview provide
this fallback locally. Some older project embeds reference external demos that
are not included in this repository.
