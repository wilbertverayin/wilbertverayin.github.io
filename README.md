# wilbertverayin.github.io

Personal portfolio for Wilbert Verayin — Senior Full Stack Engineer.

Live at [wilbertverayin.com](https://wilbertverayin.com)

## Stack

Static HTML/CSS/JS — no build step, no framework. Deployed via GitHub Pages.

- `index.html` — landing page (hero, what I build, featured projects, contact)
- `projects/index.html` — full project list
- `resume/index.html` — resume route
- `data/projects.json` — single source of truth for all project data
- `scripts/render-projects.mjs`: writes the project cards from the JSON into the pages
- `sitemap.xml`, `robots.txt`: crawl hints (Cloudflare prepends its managed AI-crawler rules to `robots.txt`)
- `assets/` — screenshots and videos used by project cards

## Projects

Project entries live only in [data/projects.json](data/projects.json). Edit that file, not this README.

The project cards are written into `index.html` and `projects/index.html` as static HTML, so crawlers see them without JavaScript. After editing the JSON, run:

```bash
node scripts/render-projects.mjs
```

CI runs it with `--check` and fails when the pages are out of date.

New screenshots need a 640px variant next to them (`name-640.webp`) for `srcset`; the script uses it when it exists.

## Deployment

Push to `master` → GitHub Pages builds and deploys automatically.

Custom domain configured via `CNAME` → `wilbertverayin.com`
