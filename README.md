# Mirko Bonomi's Personal Site

Personal website built with Next.js 16, React 19, Tailwind CSS v4, and Motion.

Live site: [https://mgb.is-a.dev](https://mgb.is-a.dev)

## Features

- Minimal one-page portfolio layout
- Writing support with MDX
- Responsive and accessible design
- Content sync from a local Obsidian vault (optional)

## Getting Started

```bash
git clone https://github.com/mbonum/mbonum.github.io.git
cd mbonum.github.io
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Content Sync (local)

Writing posts live in your Obsidian vault as markdown. Set the source path, then run `pnpm publish:site` (sync + build) to regenerate the article pages under `app/blog/` and the homepage writing list in `app/blog-index.ts` — both are generated, do not edit them manually:

```bash
export OBSIDIAN_PUBLIC_DIR=/path/to/your/public/notes
pnpm publish:site
```

Posts can set `title`, `description`, and `date` via frontmatter. Without them, the title falls back to the first heading or filename, the description to the first paragraph, and the date to the file's modification time. The profile summary lives in `app/content.ts` (hand-maintained).

Commit the generated files under `app/` before pushing if you want them published on GitHub Pages.

## Analytics

The site supports free, privacy-friendly aggregate analytics through Cloudflare Web Analytics. Create a Web Analytics site in Cloudflare, copy the beacon token, and add it as a GitHub repository variable:

```bash
NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN=your-cloudflare-token
```

When the token is missing, the analytics script is not rendered. Writing article opens appear in Cloudflare as page views for `/blog/...` paths.

## Deployment

Pushes to `main` build and deploy via GitHub Actions (`.github/workflows/nextjs.yml`). In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
