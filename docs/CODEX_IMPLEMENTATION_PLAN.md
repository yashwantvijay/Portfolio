# Codex Implementation Plan — Portfolio v2

## Starting point
- Base branch: `portfolio-v2`; never edit `master` directly.
- Read: `docs/PHASE_1_AUDIT.md` and `docs/DESIGN_SPEC.md`.
- Figma: https://www.figma.com/design/1Fvg7bcGF5OXMNce5MN10n (Desktop node 2:2; Mobile node 2:39).
- Existing draft PR #1.

## Phase 2A: repair and baseline (required first)
1. Diagnose failing Vercel status by reading logs; state actual root cause, not a guess.
2. Check Node version, `npm install`, `npm run typecheck`, and `npm run build`; commit lockfile.
3. Configure minimal GitHub Actions CI for install/typecheck/build on PRs.
4. Run current app locally and capture baseline screenshots at 1440, 768, 390.

**Acceptance:** reproducible clean build, Vercel preview success, documented baseline. Stop if a required dependency fails and report exact error.

## Phase 2B: architecture
1. Split main into `src/App.tsx`, `src/components/{Header,Hero,SectionHeading,ProjectCard,Footer}.tsx`, `src/sections/{Work,About,Experience,Contact}.tsx`.
2. Move copy and projects into `src/data/portfolio.ts` with typed interfaces; all known links must be real.
3. Implement tokenized CSS variables and accessible semantic markup.
4. Remove legacy assets only after confirming v2 has no references to them.

**Acceptance:** no duplicate content, small reusable components, no unresolved imports or TS errors.

## Phase 3: match Figma mockups
1. Desktop 1440: editorial hero and 3-card Bento: Ark leading, PurpleMerit secondary, Portfolio smaller.
2. Mobile 390: stacked project cards with matching hierarchy and touch targets.
3. Tablet 768: intentional intermediate layout, no horizontal scroll.
4. Use real project imagery only when approved; otherwise clear tasteful previews marked as conceptual.
5. Visual comparison screenshots and corrections.

**Acceptance:** close structural match to Figma desktop/mobile, accessible layouts, no fake case-study metrics.

## Phase 4: content polish
- Verify employment dates, employer, role, project ownership, achievements and confidentiality.
- Replace placeholder imagery with authorized screenshots.
- Add current resume PDF and direct CTA after confirming file.
- Add truthful availability status, canonical links, favicon and Open Graph image.
- Include meaningful problem/solution/role/tech for each featured project.

## Phase 5: QA and release
- Playwright smoke tests: navigation anchors, all outbound links, mobile menu, CTA, screenshot snapshots, no console errors or overflow.
- Accessibility: keyboard navigation, focus visibility, contrast, reduced-motion behavior, heading hierarchy and alt text.
- Lighthouse: target ≥90 for accessibility/best practices/SEO, aim ≥90 performance on representative environment (not guaranteed).
- Confirm Vercel preview, record tests and known issues in PR.
- Do not merge without user review.

## Suggested starter Codex prompt
```
You are working in yashwantvijay/Portfolio on branch portfolio-v2.
Start by reading docs/PHASE_1_AUDIT.md, docs/DESIGN_SPEC.md and docs/CODEX_IMPLEMENTATION_PLAN.md.
First diagnose and fix the Vercel deployment failure, set up a reproducible build and basic CI.
Then refactor the existing React/TS app into reusable components.
Implement the Hybrid Dark + Bento design using the Figma file (desktop node 2:2, mobile node 2:39). Preserve genuine content and mark placeholders clearly; never fabricate metrics, experience or project access.
Run typecheck, build and browser smoke tests, compare screenshots at 1440/768/390, and document what passed and failed.
Commit changes only to portfolio-v2 and update draft PR #1. Do not merge or deploy to production without approval.
```
