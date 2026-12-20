# Portfolio V2 — Hybrid Dark + Bento Design Specification

Figma editable frames: https://www.figma.com/design/1Fvg7bcGF5OXMNce5MN10n
Desktop: node `2:2` (1440 × 2050)
Mobile: node `2:39` (390 × 2350)

## Visual direction
Dark editorial foundation with oversized sans-serif type and understated lime accent. Bento grid project cards provide variation and emphasis. Avoid generic neon, animated orbs, excessive gradients, and fake analytics.

## Tokens
- Canvas `#101210`
- Card `#1C211E`
- Elevated card `#253029`
- Primary text `#F0F1EA`
- Secondary text `#AAB3A7`
- Accent `#D5EF92`
- Borders `#364038`
- Purple project surface `#36304E`
- Typeface: Inter available in mockups. Implement with one consistent heading/body type family or deliberate two-family pair after testing.
- Desktop container max 1296px, 72px side padding at 1440px.
- Mobile 390px with 22px page gutter; adapt at 320px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Card radius: 16–20px; pill CTAs 28–34px.

## Page layout
1. Sticky/minimal header: Y·V brand, Work/About/Experience/Contact, mobile accessible menu.
2. Hero: engineering-centric heading, real introductory statement, explore-work primary CTA, availability only if user confirms.
3. Selected work: Bento visual card grid — Ark large (lead), PurpleMerit medium, Portfolio smaller. Content must explain problem / role / implementation / outcomes without invented metrics.
4. About: concise approach and strengths card.
5. Expertise: frontend, mobile, backend integration; no unverifiable claims.
6. Experience: employer, role, verified dates, scope, key achievements.
7. Contact: clear CTA, GitHub/LinkedIn; email and downloadable resume only once verified and supplied.
8. Footer: contact and navigation.

## Responsive behavior
- 1440px: two-column / mixed-card Bento.
- 768px: reduce spacing, cards stack or form two balanced columns without overcrowding.
- 390px: single column with full-width project cards.
- 320px: no overflow, text safely wraps, touch targets ≥44px.

## Interaction
- Hover: subtle card lift/outline; keyboard focus visible.
- Scroll: optional small entrance motion only after content paints.
- Reduced motion: turn animations off.
- Keep project links real; no inactive button affordances.
- Contact CTA leads to a working validated endpoint.

## Figma mockup limitations
Frames are editable initial concepts, not final screenshots of the running application. Project artwork and some copy are placeholders. The Figma Starter MCP quota prevented additional screenshot verification; review visually in Figma before implementation signoff.
