# Project: TryBrix (trybrix.site), web studio + free tools

Design history (private, outside the repo): C:\Ani\TryBrix\docs\trybrix-site-history. The GitHub repo is PUBLIC: never commit personal details (name, phone, personal email, CV).

## Working rules
- Astro static site. No server, no API calls, no secrets. Built into `dist/`, which is committed (GitHub Pages publishes it from `main`).
- Never hardcode text in components. All words and links live in `src/data/site.ts`.
- Brand only (since 10 Dec 2026): "TryBrix · Build, launch and grow online.", voice "we". No founder name, CV, LinkedIn/GitHub or 3D-portfolio link anywhere on the site. Email: hello@trybrix.site (Google Workspace Business Base, since 10 Dec 2026).
- Pricing section (since 10 Dec 2026): "from" prices in site.ts → pricing. No GST is added (Ani is not GST registered). The AI corner is hidden (component kept), the "More we have built" block is removed.
- Services: websites, web apps & dashboards, Google setup & SEO, ads & social media posts. No graphic-design or video services.
- Logo and link-preview images come from scripts/brand.html: run `npm run brand` after changing it.
- Brand: deep #16123f, indigo #4f46e5, coral #ff6b4a (buttons, deep text), mint #2dd4bf. Pattern: the Accounts Call design kit.
- Keep `public/accountscall/` (client preview) untouched. The CV and resume PDFs were removed on 10 Dec 2026 (Ani's request).
- Build one phase at a time and stop for Ani's OK. Run `npm test` (and `npm run test:e2e`) before reporting.
- Never publish without Ani's OK: `git push site rebuild/no-3d:main` publishes trybrix.site; pushing `origin` main publishes the 3D site (3d.trybrix.site). See DEPLOY.md.
