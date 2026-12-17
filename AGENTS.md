# Codex implementation instructions

Read DESIGN.md, STRUCTURE.md, CONTENT.md and ASSETS.md before coding. These files are the authoritative brief. CONTENT.md takes precedence for factual claims, DESIGN.md for visual rules, STRUCTURE.md for routes, ASSETS.md for media paths. Do not change the Figma source.

Build a complete responsive, production-quality portfolio, not a mockup or single static slide. If repository already exists, inspect package.json, routing and conventions and preserve the stack where practical. Otherwise use Next.js App Router, TypeScript, Tailwind CSS, optional Motion for restrained transitions; use stable compatible dependencies. No backend/database/authentication required. Use next/font for Barlow Condensed and Geist where supported; otherwise documented local font loading. Do not add paid services.

Implement shared layout, header/mobile navigation, footer, ChapterDivider, ProjectFeature, ProjectGallery, ProjectDetail, CaseStudySection, AssetFrame, MetricStrip, ExpertiseSection, Timeline, optional ImageLightbox and SectionIndex. Store content in typed data files rather than duplicating hard-coded copy. Use dynamic project routes with static params, metadata and not-found handling. Keep content editable; include source slide references in data but not visible UI. Add semantic HTML, one H1 per route, alt text, keyboard interaction, focus states, reduced motion, accessible contrast, and responsive images with sizes. No unrequested analytics or tracking.

AssetFrame must render actual local asset only if available (use explicit manifest/status, not client request guessing). Missing assets render a tasteful dark outline with short descriptive label in development. Do not use random stock, fabricated interfaces, generated portraits, or remote placeholder images. In production hide optional missing assets, retain a clearly labeled placeholder for required visuals until replacement; document launch blockers. External URLs in content are source-provided and not tested; preserve exact destinations or use the documented prototype route construction. Do not invent contact, case study metrics or client logos. Review permissions before publication.

Implementation sequence:
1. Inspect repo and docs; list plan and gaps; scaffold only if needed.
2. Build design tokens, fonts, responsive layout and data models.
3. Implement home first, then work index and all 13 project routes, expertise and about.
4. Integrate available assets; preserve aspect ratios. Implement accessible motion/navigation.
5. Run lint, typecheck, build; test all routes, internal links, mobile menu and keyboard interactions. Check viewport widths 375, 768, 1024, 1440 and no horizontal overflow. Verify placeholders and no invented links. If browser tooling available inspect screenshots and fix visual issues.
6. Provide README with start/build commands, project structure, content edits, asset replacement and unresolved publication checklist. Report actual tests, failures and missing media; never claim tests not performed.

Acceptance: all routes functional; all thirteen project records present; four deep stories vs nine short showcases; faithful black/mustard/red identity; strong Barlow Condensed headings and Geist copy; scroll-based chapter rhythm; no generic template look; proper mobile reflow; clear contact; no unsupported claims; no broken image requests; no dead controls.
