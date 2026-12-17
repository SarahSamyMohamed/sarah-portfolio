# Visual direction — The Digital Exhibition

Source: https://www.figma.com/slides/O4mQ6nXDJDJ2GdgsLxYVCs (Sarah's 70-slide portfolio). Build an editorial, vertically scrolling portfolio with selected presentation-like chapter transitions. Preserve Sarah's identity, not a generic agency template. Bold, editorial, structured, immersive, confident.

## Foundations
| Token | Value |
|---|---|
| canvas | #000000 |
| foreground | #FFFFFF |
| mustard | #EAB855 |
| red | #D92F1E |
| muted text (proposed web token) | #B8B8B8 |
| divider (proposed) | #333333 |
| media placeholder (proposed) | #161616 |

First four colors are extracted from Figma (rounded to 8-bit RGB). Display: Barlow Condensed ExtraBold 800 for hero/chapter titles, SemiBold 600 for section/project titles, Bold 700 for uppercase links. Body: Geist Regular 400. No replacement font unless unavailable; use condensed sans-serif fallback. Typography samples: slide hero 200px, section title 84px, body 25px on 1920px artboard; do not copy these literally into CSS.

Suggested web scale: hero clamp(64px, 10vw, 160px), chapter clamp(56px, 8vw, 128px), H2 clamp(36px, 5vw, 72px), H3 clamp(28px, 3vw, 48px), body 16–18px/1.6, labels 12–14px with 0.12em tracking. Hero line-height .85–.95, heading 1.0–1.1. Links mustard on black, black on mustard, underline with offset. Red reserved for circles, bullets and annotation anchors, not body copy. Maintain accessible contrast.

## Composition
12-column desktop grid, 8 tablet, 4 mobile; max content width 1440px, page gutter clamp(20px, 6vw, 96px), gaps 24–40px. Vertical sections 80–144px desktop, 48–80px mobile. Align small labels and text with strong edges. Use square corners, restrained rules, asymmetry, generous whitespace. Avoid pill-heavy UI, glass, generic gradient backgrounds, fake dashboards, excessive borders/shadows. Project artwork may retain its own colors. No fabricated mockups.

Hero: sparse black canvas; large uppercase headline left, square authentic portrait lower-right with partially obscured red circle behind. Small role and supporting line. Keep portrait modest, not a full hero background. Navigation small uppercase. Proposed title: SARAH’S DESIGN / PORTFOLIO (original wording); alternate DESIGN WITH / INTENTION only if Sarah approves. Red circle decorative, aria-hidden.

Chapter dividers: mustard background, huge black uppercase text and chapter number; optional small contents links. Use 35–55vh on desktop, auto height on mobile; not forced full-screen scroll snapping. Black work sections alternate full-width images and text/image split (approx 5/7 columns), using actual media aspect ratios. Present long screenshots uncropped or via optional zoom. Case study callouts use fine lines/red dots like slides, with text captions in normal flow on mobile. Use standalone project artwork, not flattened slides with duplicated text.

## Interaction
Subtle entrance opacity/translate and hero stagger (300–600ms), hover image scale 1.02 only if crop-safe, visible focus, chapter number and sticky case-study index, previous/next project navigation. Optional lightbox with keyboard escape, focus trap and return focus. No scroll hijacking, custom cursor or required animation. Honor prefers-reduced-motion and retain content without JS animation. On mobile stack text and image; preserve narrative order, avoid fixed heights and overflow. Keep page navigation available at all times.
