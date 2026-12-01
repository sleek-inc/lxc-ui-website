# LXC UI Website

The marketing and documentation website for [LXC UI](https://github.com/sleek-inc/lxc-ui), a web dashboard for LXC on Linux.

Built with [Astro](https://astro.build) and TypeScript. This is currently a bare scaffold; pages and the LXC UI design system come next.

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
