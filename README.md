# diegooverride.github.io

Personal hiring portfolio for **Diego Fernandes de Oliveira** — Software Engineer (Full Stack).

Live site: [https://diegooverride.github.io](https://diegooverride.github.io)

This is a **personal candidacy surface**, not a commercial Override agency promo. Override product work stays on its own channel; this site positions Diego for senior software engineering conversations.

## Why Astro (not Next.js)

| Concern | Astro | Next.js (static export) |
| --- | --- | --- |
| Content / i18n site | First-class multi-page + `i18n` routing | App Router adds server/runtime surface you do not need |
| Runtime | Zero Node server on GitHub Pages | Static export works, but default mental model is a Node app |
| Bundle | Ships less JS by default (islands) | Heavier client baseline unless carefully pruned |
| CI / Pages | `astro build` → static `dist/` | More moving parts for the same static outcome |
| Fit | Portfolio + EN/PT pages | Prefer when you need App Router patterns, RSC, or a real API |

**Decision:** Astro + TypeScript + Tailwind CSS. No backend, database, or paid services.

## Stack

- Astro 5+ (static)
- TypeScript (strict)
- Tailwind CSS v4
- ESLint + Prettier
- Vitest (content/config smoke tests)
- GitHub Actions → GitHub Pages

## Content

- **EN default** at `/`, **PT** at `/pt/`
- Hero, About, Experience (from CV), Expertise, Engineering Projects, Education, Contact
- Projects link real repos: `event-driven-order-platform`, `ai-engineering-agents`, `override-site` (as a shipped product site, not a company pitch)
- Contact: LinkedIn, GitHub, `diego.override@gmail.com` (phone optional)
- No PDF until one is provided

## Local development

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm test
npm run build
npm run preview
```

## Deploy (GitHub Pages)

1. Merge this PR to `main` (Diego merges; do not leave `cursor[bot]` as merge author if avoidable).
2. Repo **Settings → Pages**:
   - Source: **GitHub Actions** (not “Deploy from a branch”)
3. On every push to `main`, `.github/workflows/deploy.yml` builds and deploys.
4. Site URL: `https://diegooverride.github.io`

User/organization Pages sites for `*.github.io` repos publish from the Actions workflow when configured as above. If Pages still shows a branch source, switch it to **GitHub Actions** once.

## Quality

- Semantic HTML, skip link, focus styles, `prefers-reduced-motion`
- SEO: title/description, canonical, hreflang, Open Graph, Twitter card
- `robots.txt` + `@astrojs/sitemap`
- CI on PRs: lint → test → build

## License

UNLICENSED — personal portfolio by Diego Fernandes de Oliveira.
