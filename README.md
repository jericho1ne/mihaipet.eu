# mihaipet.eu

Personal portfolio built with Vue 3, Vite, TypeScript, and Sass. Use Node 24
(`nvm use`) and pnpm 10.25.0, pinned in `package.json`.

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
The original Bootstrap stylesheet and Google Font remain linked in the HTML
entrypoints to preserve the existing design. The main site no longer uses jQuery
or CDN scripts. The homepage graph uses Vue and the `d3-force` module.

Main pages and project detail pages have real HTML entrypoints at their existing
URLs, with page titles, descriptions, and social metadata in the HTML. Vue renders
the page content in the browser; navigation uses ordinary links, without a router
or a server requirement. Project data lives in `src/data/projects.json`. When adding
a page or project, add its HTML entrypoint and corresponding data entry; Vite reads
the entry list from `src/data/pages.json` and `src/data/projects.json`.

Files in `public/` are served at the site root and copied unchanged to `dist/`.
This includes the media, resume, project images, sitemap, Apache configuration,
and the independent cycling archive at `/cycling/` (which retains its original
scripts and styling).

Deploy the contents of `dist/` to a static host. The copied `.htaccess` is for
Apache; other hosts need their own configuration for extensionless URL aliases.
Existing `.html` links work without rewrites. Some older project embeds reference
external demos that are not included in this repository.
