# Project: TryBrix (trybrix.site), web studio + free tools

Design: docs/superpowers/specs/2026-11-28-portfolio-rebuild-design.md. Read it before starting a phase.

## Working rules
- Astro static site. No server, no API calls, no secrets. Built into `dist/`, which is committed (GitHub Pages publishes it from `main`).
- Never hardcode text in components. All words and links live in `src/data/site.ts`.
- Brand first (since 30 Nov 2026): "TryBrix · Build, launch and grow online.", voice "we". The founder (Anil Swami) is named only in About, the CV and structured data.
- Services: websites, web apps & dashboards, Google setup & SEO, ads & digital marketing. No graphic-design or video services.
- Logo and link-preview images come from scripts/brand.html: run `npm run brand` after changing it.
- Brand: deep #16123f, indigo #4f46e5, coral #ff6b4a (buttons, deep text), mint #2dd4bf. Pattern: the Accounts Call design kit.
- Keep `public/accountscall/` (client preview) and `public/anil-swami-resume.pdf` untouched.
- Build one phase at a time and stop for Ani's OK. Run `npm test` (and `npm run test:e2e`) before reporting.
- Never publish without Ani's OK: `git push site rebuild/no-3d:main` publishes trybrix.site; pushing `origin` main publishes the 3D site (3d.trybrix.site). See DEPLOY.md.
