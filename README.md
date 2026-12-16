# diegooverride.github.io

Personal hiring portfolio for **Diego Fernandes de Oliveira** — Senior Software Engineer (Full Stack).

Live site: [https://diegooverride.github.io](https://diegooverride.github.io)

This is a **personal candidacy surface**, not a commercial Override agency promo. Visual direction: professional portfolio with light retro-gaming accents (lavender UI, original pixel avatar room, pixel footer landscape).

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

- Astro (static)
- TypeScript (strict)
- Tailwind CSS v4 + CSS design tokens
- Geist / Manrope for UI; Press Start 2P only for decorative pixel bits
- ESLint + Prettier
- Vitest (content/config smoke tests)
- GitHub Actions → GitHub Pages

## Content

- **EN default** at `/`, **PT** at `/pt/`
- Two-column desktop layout (~55/45): hero + skills + projects | experience + education + focus + contact
- Experience from CV: Thepes → JumpTech
- Projects: `event-driven-order-platform`, `ai-engineering-agents`, `override-site` (engineering artifact, not company pitch)
- Blog nav hidden until content exists
- Contact: LinkedIn, GitHub, `diego.override@gmail.com`
- No CV PDF download until one is provided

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

1. Merge the approved PR to `main` (Diego merges; avoid `cursor[bot]` as merge author if possible).
2. Repo **Settings → Pages**:
   - Source: **GitHub Actions** (not “Deploy from a branch”)
3. On every push to `main`, `.github/workflows/deploy.yml` builds and deploys.
4. Site URL: `https://diegooverride.github.io`

## Quality

- Semantic HTML, skip link, focus styles, `prefers-reduced-motion`
- SEO: title/description, canonical, hreflang, Open Graph, Twitter card
- `robots.txt` + `@astrojs/sitemap`
- CI on PRs: lint → test → build

## License

UNLICENSED — personal portfolio by Diego Fernandes de Oliveira.
