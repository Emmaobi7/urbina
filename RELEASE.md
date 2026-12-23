# Urbina Enterprises Inc. · Demo release

The production output is a static, single-page site. React adds navigation, room previews and a local email draft to pre-rendered business content. The desktop Three.js scene is optional. Mobile, reduced motion and WebGL failure leave ordinary links available. No external deployment has been made.

## Build and preview

Use Node 22 for the configured Netlify build. Local verification ran on Node 20.20.0 with npm 10.8.2. Run from the project root.

```sh
npm ci
npm run build
npm test
npm run preview -- --host 127.0.0.1 --strictPort
```

Visit http://127.0.0.1:4173/ and check the service tour and draft flow. Use npm run dev for editing. The build runs npm run typecheck, Vite and scripts/render.mjs. The renderer uses a temporary server-side bundle under node_modules/.cache and writes HTML and indexing files in dist. Only dist is public. The included tests check built content, anchor targets, assets and domain metadata. They require a completed build.

## Deployment after authorization

1. Connect an authorized repository to Netlify. Use the repository root, npm run build and dist as the publish directory. The included netlify.toml sets Node 22, response headers and immutable caching for hashed assets. For another static host, publish the contents of dist at the origin root and reproduce those headers. Serve HTML and unversioned images with revalidation.
2. Keep SITE_URL unset for previews. This generates noindex,nofollow, a relative sharing image and no canonical or sitemap. This is not access control. Restrict preview access at the host if confidential.
3. Confirm the destination hostname and migration plan first. Rental scheduling, the shop and cart currently use https://urbina.ca/rentals/, https://urbina.ca/shop/ and https://urbina.ca/cart/. Replacing that origin with only this static build would break those links and existing detail pages. Keep the existing site operational or route those paths to the existing systems and map legacy URLs before cutover. Hash links require no catch-all rewrite.
4. In the production context only, set SITE_URL to the approved HTTPS origin without a path. For a local check, run the following with the example origin replaced. Do not ship the example value.

```sh
SITE_URL=https://example.com npm run build
npm test
```

5. Confirm the canonical and og:url in dist/index.html, the absolute og:image, robots.txt and sitemap.xml. The sitemap contains the one page, excluding fragments. Verify the host's HTTPS certificate, DNS, CSP, caching, sharing preview and transaction links on staging before switching traffic. Preserve the previous deployment and DNS settings for rollback. No hosting credentials belong in the frontend.

## QA record

- npm ls --depth=0 resolved all dependencies. npm audit returned zero known vulnerabilities at review time. No new runtime dependencies. No configured lint script or installed Lighthouse executable.
- TypeScript, both build modes and the static release tests passed. The temporary example-domain configuration was removed by rebuilding the default preview. Final localhost checks returned HTTP 200 for the homepage, official mark, icon, social image and robots file. All four chapters were present with script execution disabled.
- Headless Chromium with software WebGL exercised the production preview at 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844 and 360×800. Full-page captures were reviewed. No horizontal overflow or unresolved internal anchor targets. Canvas loaded on desktop and tablets and stayed off on phones. Checked room synchronization, keyboard skip link, mobile menu and Escape, service-specific quote choices, required fields, malformed email, draft feedback, reduced motion and forced WebGL failure. No browser warnings or errors in the final checks.
- Browser checks used temporary tooling. To repeat manually, follow Explore Services, select each room, confirm the matching chapter and its quote selection, then test Contact with blank fields, malformed email and a valid draft. Test Back, keyboard-only focus, mobile menu dismissal, reduced motion and disabled WebGL. Do not send a real request during testing.
- The application and build inputs were checked for hardcoded credentials, environment exposure, markup injection and remote scripts. No such issue was identified. Git history was unavailable. Hosting headers are configured but have not been tested on a deployed host.

## Performance observations

Single local Chromium measurements from PerformanceObserver before interaction during the release pass, with no network or CPU throttling. The phone-sized run reused the browser session. These are preliminary lab observations, not field percentiles. A subsequent build-only change replaced the pre-render mechanism and removed duplicate image preload markup. The client bundle hashes stayed the same.

| View | LCP | Layout shift sum excluding recent input |
|---|---:|---:|
| 1440 × 900 | 243 ms | 0.00325 |
| 390 × 844 | 247 ms | 0.00233 |

Vite estimated 66.56 kB gzip for entry JavaScript and 3.78 kB for CSS. Optional scene code totals 138.08 kB gzip across two chunks. The small entrance WebP is about 61 KiB versus 312 KiB for the full image. Three.js shares geometry, caches shadows and stops scheduling frames when settled. Reliable heap, frame-rate and INP measurements were unavailable. Measure on representative physical devices and the real host before promising performance.

## Business and release gates

The [homepage](https://urbina.ca/), its saved markup, [contact](https://urbina.ca/contact/), [residential services](https://urbina.ca/services/), [rentals](https://urbina.ca/rentals/), [shop](https://urbina.ca/shop/) and [cart](https://urbina.ca/cart/) were checked alongside the [source register](FOUNDATION.md). The mark and icon come from Urbina. The company statement, staff wording, phone, email, address, hours and coverage follow published text. The homepage lists commercial services and floor treatments. Detailed commercial copy follows the earlier source register. No copyright year or independent credentials were added. Confirm the published “Grand Cache” spelling and any distinction between weekday office hours and 24/7 availability before editing them.

- The demo prepares a mailto draft and supports copying. Nothing is delivered by the website. If direct submission is required, agree on the recipient, privacy and retention rules, then add server-side validation, abuse controls, delivery handling and failure feedback. Review the form-action and connect-src policies for the approved integration. Do not expose mail credentials or report success before server acceptance.
- Get approval for the proposed headline, architectural illustrations and generic equipment and supplies imagery. They do not establish current inventory. Verify actual booking, checkout and email delivery separately with authorization.
- Confirm hosting access, domain, migration routes and rollback responsibility. Complete physical-device, Safari, Firefox, assistive-technology and production performance checks. This is a demonstration release, with no public launch or accessibility certification implied.
