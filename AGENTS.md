# AGENTS.md

Personal portfolio site for Samuel. React 19 + Vite + TypeScript, deployed to Vercel.

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm typecheck
pnpm test
```

## Verification order

`pnpm lint && pnpm typecheck && pnpm build` — all must pass. Existing lint warnings should be reviewed separately from regressions.

## Architecture

- **Entry**: `src/main.tsx` — renders the app plus Vercel Analytics and Speed Insights.
- **App**: `src/App.tsx` — lazy-loads each section and wraps it with the shared navbar and footer.
- **Sections**: Home, Services, Skills, Projects, Dev Logs, Experience, and Contact (single page at `/`).
- **Standalone routes** (resolved manually in `App.tsx`, served by Vercel rewrites): `/log/<slug>`, `/certificados`, `/devlogs` (archive), `/projetos`, `/projetos/<slug>`.
- **Content data**: `src/content/projects.ts` and `src/content/certificates.ts` are the single sources for project and certificate cards.
- **Shared**: `src/components/`, `src/hooks/`, and `src/icons/`.
- **Assets**: `src/assets/` — images and certificate PDFs are imported directly by Vite.
- **Blog**: Markdown posts live in `content/logs/*.md`; images are in `public/log-images/`. `scripts/generate-log-index.mjs` (runs on `pnpm build`) emits the lightweight `src/content/logIndex.json` metadata index and `public/sitemap.xml`; post bodies load on demand via `loadLogBody`. Add `draft: true` to frontmatter to exclude a post from the index, listings, and sitemap.

## Conventions

- TypeScript strict mode.
- pnpm is the supported package manager; keep `pnpm-lock.yaml` in sync when dependencies change.
- Tailwind classes are preferred over inline styles.
- Accent: `#b74b4b`; background: `#09090b`; surfaces: `#111114` and `#18181c`.
- Primary font: Poppins. DM Mono is reserved for metadata, dates, and technology labels.
- Visual language: dark surfaces, restrained red highlights, subtle borders, rounded interactive cards, and consistent spacing.
- Preserve existing routes, content, analytics events, and WhatsApp contact behavior unless a task explicitly changes them.

## Blog

- Posts use frontmatter with `title`, `date`, `description`, optional image fields, and tags. `draft: true` excludes a post from listings and the sitemap.
- Slug = filename. The loader is `src/content/logs.ts`.
- Blog code blocks use the `.blog-pre` and `.hljs-*` styles in `src/index.css`.

## Static social image

- `public/og-image.svg` is the editable 1200×630 share-card source. `prebuild` renders `og-card-v2.png`, `favicon-32.png`, and `apple-touch-icon.png` through `sharp`; keep Open Graph, Twitter, and Person schema image URLs pointed at `og-card-v2.png`. The bundle visualizer is opt-in only: `ANALYZE=true pnpm build`. `public/favicon.svg` is the source mark; keep it aligned with the dark/red brand.

## Testing

Vitest + Testing Library + jsdom. Setup file: `src/test/setup.ts`; Vite config contains the Vitest configuration.