# Sarah Samy Mohamed | Portfolio

Next.js App Router, TypeScript, Tailwind CSS and CSS motion. Tested using Node 24 and npm 11 on Windows. From this directory, run `npm ci` and `npm run dev`. Open http://localhost:3000. PowerShell users can substitute npm.cmd for npm.

## Production checks

```sh
npm run lint
npm run typecheck
npm run build
npm run start -- -H 127.0.0.1 -p 3210
```

In another terminal run `npm test`. The Playwright script uses installed Edge by default. Set BROWSER to chrome for installed Chrome. It visits 17 routes at 375, 768, 1024 and 1440 pixels with reduced motion, checks internal destinations, decoded images, missing artwork, keyboard navigation, gallery filters, disclosures and a missing project. Screenshots go into test-results. External destinations require manual review. Stop the server before rebuilding.

## Editing

- app/layout.tsx and header.tsx provide navigation and contact. app/ui.tsx contains shared exhibition components. app/globals.css owns tokens, type scale, layout and motion. next/font/local loads Fontsource Barlow Condensed and Geist from installed packages with no remote font requests.
- app/page.tsx, app/work, app/expertise and app/about implement the routes. The first four entries of data/projects.ts supply case studies. The rest are showcases. Keep slide references and source links with each entry. data/content.ts holds shared copy, expertise and career. Check changes against CONTENT.md.
- data/media.ts maps project and expertise assets. Save approved WebP files under public/images using the paths in ASSETS.md. Add the matching key without extension and actual pixel width and height to data/dimensions.json. This switches the record to available. Update alt text in media.ts and rebuild. Remove a dimensions entry when withdrawing an image. Missing optional images only appear as labels during development.
- The site includes 45 local WebP images from the original slides, including stills from embedded recordings and separate mobile website views. Some phone artwork was clipped in the presentation itself. Use original uncropped frames where available. The source deck was read only.

## Before publication

- Supply orbion-ai/light.webp from the initial English prototype. The source prototype file was inaccessible. Confirm Orbion frame sequence and Forsa direction labels against the prototypes. Check every external destination, sharing permissions and starting screen.
- Obtain approval for Sarah’s portrait, contact information, role, career copy, feedback and self-reported outcomes. The unverified handoff metric is excluded. Confirm client rights and review every screen for personal or confidential information.
- Optional workflow files organization, seat-cost, migration and qa under expertise are withheld pending approval and redaction. Brand logos and role groupings, process illustrations, original recordings with accessible alternatives, CV and interview links are also pending. Keep internal billing and tracker data private.
- Review readability on physical devices and test with a screen reader before release. No deployment or public domain is configured.

