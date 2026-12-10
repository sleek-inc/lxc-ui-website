# LXC UI Website

The source of **[lxc-ui.sleek-inc.app](https://lxc-ui.sleek-inc.app)**, the official LXC UI website: the pages and docs for [LXC UI](https://github.com/sleek-inc/lxc-ui), a multi-tenant web console for LXC containers on Incus, and for [LXC UI OS](https://github.com/sleek-inc/lxc-ui-distro), the Arch Linux based image that installs it.

Built with [Astro](https://astro.build) and TypeScript, styled with the console's own design system (see `DESIGN.md`).

## Requirements

- Node.js 22.23.4 or newer

## Commands

All commands are run from the root of the project:

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start the dev server at `localhost:4321`     |
| `npm run build`   | Build the production site to `./dist/`       |
| `npm run preview` | Preview the build locally before deploying   |
| `npm run astro`   | Run Astro CLI commands (`astro add`, `astro check`) |

## Project structure

```text
/
├── public/          Static assets served as-is
├── src/
│   └── pages/       File-based routes (index.astro is the home page)
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Deploy

The `Dockerfile` builds the site with Node and serves `dist/` from nginx on port 80 (config in `docker/nginx.conf`). Unknown paths get the site's 404 page with a 404 status, files under `/_astro/` are cached for a year as immutable, and pages are served with `Cache-Control: no-cache`.

```sh
docker build -t lxc-ui-website .
docker run --rm -p 8080:80 lxc-ui-website   # http://localhost:8080
```

On Coolify, use the Dockerfile build pack, set the exposed port to 80, and point the domain at `https://lxc-ui.sleek-inc.app`. Coolify's proxy terminates TLS; the container speaks plain HTTP.
