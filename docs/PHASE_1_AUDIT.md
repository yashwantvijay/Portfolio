# Phase 1 — Repository Audit (2026-12-20)

## Scope
Repository: `yashwantvijay/Portfolio`
Protected original: `master`
Development branch: `portfolio-v2`
Draft PR: https://github.com/yashwantvijay/Portfolio/pull/1
Design: https://www.figma.com/design/1Fvg7bcGF5OXMNce5MN10n

## Verified findings

### Legacy master
- Static HTML/CSS/JavaScript portfolio.
- About copy still describes the owner as a student seeking a reputed company; outdated for an employed engineer.
- Main projects section is commented out and includes links to another account's projects.
- Legacy EmailJS contact form uses a public client-side integration. Do not copy to v2 without a reviewed backend, validation and abuse protection.
- Imported multiple icon libraries, ScrollReveal, Google Fonts, and external scripts.
- Repository contains heavy unused imagery, including multi-megabyte assets.

### Initial portfolio-v2
- React 18 + TypeScript + Vite; all content currently lives in `src/main.tsx`.
- `src/styles.css` is a single large global stylesheet with hardcoded colors and spacing.
- Layout includes hero, selected work, skills, experience, and contact.
- Project artwork is CSS-generated placeholder imagery, not actual screenshots.
- Legacy files still exist in the branch after migration, so review and remove safely.
- No lockfile or browser tests checked into the reviewed branch.
- GitHub check for head `f83da07d021a309a4af84de9d53243498a2992dd`: Vercel **failure**.
- No GitHub Actions workflow runs reported for that head.
- Cause of Vercel failure is **not established**. Inspect build logs before changes.

## Priorities
P0: Diagnose Vercel deployment, establish reproducible npm build, and add CI.
P0: Confirm all claims in projects and experience are accurate and non-confidential.
P1: Refactor JSX into semantic reusable section components and typed project data.
P1: Implement Figma hybrid dark + Bento patterns, especially project layout.
P1: Add real approved project previews and current resume; avoid dead links.
P1: Audit image sizes and unused assets; remove obsolete dependencies.
P2: Accessibility, mobile menu, keyboard focus, reduced motion, image alt text, Open Graph preview and favicon.
P2: Add Playwright desktop/mobile screenshot and smoke tests.

## Release gating
- `npm ci`, `npm run typecheck`, `npm run build` pass.
- Vercel preview passes.
- Browser smoke tests pass at 390px, 768px, 1440px.
- No console errors, broken links, or horizontal overflow.
- WCAG AA text contrast where applicable, keyboard-accessible navigation, reduced motion.
- Recruiter-focused content reviewed; confidential employer details excluded.
- Do not merge to `master` before review.
