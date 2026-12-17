# Media manifest & export guide

Original Figma source: https://www.figma.com/slides/O4mQ6nXDJDJ2GdgsLxYVCs

Status: original asset bytes could not be downloaded in this environment; all paths below are intended filenames, not existing files. Use placeholders in development. The Figma file was inspected read-only. Do not use stock imagery or generate substitute project UI. Request approved original exports from Sarah or use Codex's Figma integration if connected and authorized.

## Priority exports
| Local path (under public/images/) | Figma node / slide | Purpose |
|---|---|---|
| sarah/portrait.webp | 57:990 (slide 1) | square portrait; separate red circle in CSS |
| madinet-masr-community/cover.webp | 58:1281 (slide 9) | cover visual / video poster |
| madinet-masr-community/before.webp | 4:597 (slide 10) | before phone |
| madinet-masr-community/after-01.webp | 58:1264 (slide 11) | after phone |
| madinet-masr-community/after-02.webp | 58:1268 (slide 11) | after phone |
| the-knowledge-hub/cover.webp | 58:1242 (slide 13) | project artwork only |
| the-knowledge-hub/before.webp | 4:522 or 4:534 (slides 14–15) | original brand transition diagram |
| the-knowledge-hub/after.webp | 4:555 (slide 17) | new brand hierarchy |
| the-knowledge-hub/outcome.webp | 4:562 (slide 18) | final design |
| safe-investments/cover.webp | 4:630 (slide 19) | project artwork |
| safe-investments/dashboard.webp | 4:647 (slide 21) | percentages and money comparison |
| safe-investments/outcome.webp | 4:656 (slide 22) | final design |
| baheya/cover.webp | 68:869 (slide 23) | project artwork |
| baheya/before.webp | 68:885 (slide 24) | existing donation design if present |
| baheya/after.webp | 4:422 (slide 25) | redesigned narrative |
| orbion-ai/dark-01.webp to dark-06.webp | 68:783, 68:786, 68:789, 68:792, 68:795, 68:798 (slide 27) | six phone frames; check order and theme |
| orbion-ai/light.webp | slide 27 or linked prototype | initial light EN |
| forsa-finance/youthful.webp, minimal.webp | 4:400 (slide 28) | two directions |
| health-ui/dark.webp, light.webp | 4:410 (slide 29) | two themes |
| toyota-amtc/cover.webp | 4:431 (slide 30) | website mockup |
| saadiyat-shores/cover.webp | 4:439 (slide 31) | website mockup |
| beats-ai/cover.webp | 4:466 (slide 32) | website mockup |
| deraya-insurance/cover.webp | 4:475 (slide 33) | website mockup |
| dsgnr/cover.webp | 4:488 (slide 34) | website mockup |
| alchemy-experience/cover.webp | 4:497 (slide 35) | website mockup |
| expertise/system.webp | 4:671 (slide 37) | design system demo poster |
| expertise/components.webp | 4:685 (slide 38) | component variants |
| expertise/tokens.webp | 4:694 (slide 39) | token examples |
| expertise/documentation.webp | 4:721 (slide 40) | behavior documentation |
| expertise/mentoring-before.webp | 4:834 (slide 62) | initial concepts |
| expertise/mentoring-after.webp | 58:1297 / 4:843 (slides 63–64) | aligned concepts |
| expertise/organization.webp | 4:857 (slide 66) | Figma file organization |
| expertise/seat-cost.webp | 4:863 (slide 67) | redact billing details before publication |
| expertise/migration.webp | 4:876 (slide 68) | XD to Figma comparison |
| expertise/qa.webp | 4:885 (slide 69) | redact internal issue tracker details |
| brands/ | 4:155 (slide 6) | export each approved logo, verify lead/support grouping |

Where the node is a slide root, inspect child nodes and export only relevant artwork, not the entire slide. Some visuals are recorded videos or image fills; request original MP4/WebM and poster if appropriate, add controls, captions/transcript where available, no autoplay with audio. Process step visuals: slides 42–60, optional, export individually if permission allows.

## Export and integration
- Prefer original images or 2x exports, WebP/AVIF for photographs/screenshots where legibility permits, PNG for transparent or crisp UI, SVG for logos/icons. Do not upscale low-res source images. Keep phone frames and full-page screenshots intact.
- Map paths explicitly in a typed media manifest with status missing/available, intrinsic dimensions, alt text, attribution and optional poster. Do not request missing paths from browser. Use actual dimensions after export, not guessed dimensions.
- Placeholder labels should describe intended asset (e.g. “Madinet Masr — before housekeeping flow”). Default desktop cover aspect 16:10; portrait 1:1; phone 9:19.5 or actual source ratio. Use CSS neutral placeholder with fine rule, no fake UI. Hide optional missing media in production.
- Check client permission, confidentiality, personal data, brand permissions, testimonial consent and prototype sharing settings. Do not publish private screenshots of internal systems without review. Replace placeholders before public launch.
