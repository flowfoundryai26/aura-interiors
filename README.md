# Aura Interiors

A static, mobile-first Next.js App Router site for a Vijayawada interior design studio. The catalogue contains design concepts illustrated with Unsplash stock images. No completed client work, review, business number or street address is implied.

## Run locally

Use Node.js 24 LTS or newer and npm. Run these commands from this directory.

```sh
npm ci
npm run images
npm run dev
```

The development site opens at http://localhost:3000. For production checks run the following.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Open http://localhost:4311 to inspect the static export. The build regenerates responsive images before Next.js exports the App Router pages. Only `out/` needs to be hosted. There is no Node server in production.

## Cloudflare Pages

The existing Direct Upload project is `aura-interiors` at https://aura-interiors.pages.dev. To update it from PowerShell with an authenticated Wrangler CLI, run the commands below. Deployment publishes the contents of `out/` to the main site. If deploying from Git instead, use the settings below in a Git-connected Pages project.

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://aura-interiors.pages.dev"
npm run build
if ($LASTEXITCODE -eq 0) { npx wrangler pages deploy out --project-name=aura-interiors --branch=main }
```

Use the project directory containing this README as the Pages root. In a repository that includes the parent workspace, set the root to `aura-interiors`. For a standalone checkout leave the root unchanged.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `out` |
| Node version | `NODE_VERSION=24` |
| Canonical origin | `NEXT_PUBLIC_SITE_URL` set to the public HTTPS origin without a path |
| WhatsApp destination | `NEXT_PUBLIC_WHATSAPP` set to the verified business number with country code |

The canonical URL, Open Graph image, robots file, sitemap and LocalBusiness data use the configured site origin. If no origin is set, the build falls back to `CF_PAGES_URL` and then to the local preview address. Set a stable production origin and rebuild before publishing a manual upload. Check /robots.txt, /sitemap.xml and the page source after deployment.

## Activate enquiries

1. In `src/config/studio.ts`, set `studio.whatsapp` or provide the build variable above. For India use 91 followed by the 10 mobile digits, without a leading zero. This is public site data. Set the separate `phone` field for click-to-call.
2. Rebuild. With no usable number, every WhatsApp action opens a copyable preview. With a configured number, the shared helper in `src/lib/enquiry.ts` creates a URL-encoded draft at wa.me. The visitor must tap Send in WhatsApp. Opening that URL passes the completed text to WhatsApp. The site has no data store, analytics, booking endpoint or form logging.
3. Check a service, a gallery project and a full consultation. The budget link starts an enquiry about the selected range alone. Use the form submit button to include the other details.

## Edit content

- Keep contact details, map and direction URLs, social profiles, policies, optional developer credit, services, process, benefits, budgets, project descriptions, FAQs and imagery in `src/config/studio.ts`. Empty links stay hidden. The initial map shows the city only. Replace it with the verified Google Maps embed URL and set `directions` when the precise location is known.
- Each project has a unique image key and name, filter membership, property type, style and optional location. Keep `concept: true` on sample work. When replacing all samples, also update the introductory stock disclosure in `src/app/page.tsx`. Update hero names and imagery together so the WhatsApp drafts identify the right rooms.
- Add statistics and reviews only with permission and supporting records. Set `verified: true` on approved entries. Review photos are optional, and ratings are integers from 1 to 5. Navigation follows the verified review list. Set `googleReviews` to the public profile.
- Set `comparison` to an object with `before`, `after` and `name` only when both images show the same room from a matching angle. The two image keys must be registered in `images`.
- Replace the originals under `assets/` with licensed files and update the source credits. Use short unique file stems matching keys in `images`, which stores the alt text. Keep the first living room at `assets/hero.jpg` for the social preview or change the social share source in `scripts/images.mjs`. Run `npm run images` before type checking new keys. Commit the generated dimensions in `src/config/photos.json`. WebPs are regenerated at build time.
- Theme variables and responsive layouts live in `src/app/globals.css`. Local Inter and Playfair Display fonts come from Fontsource packages with licences copied to `public/`. The SVG monogram was created for this site.
- Swiper handles navigation and gestures. All carousels are manual. Motion handles transitions and Anime.js draws the mark, verified counters and timeline. Reduced motion disables animation.

## Browser tests

Run `npm test` after building, with Chrome installed. Playwright starts the static preview if needed. Set `PLAYWRIGHT_CHANNEL=chromium` to use a locally installed Playwright Chromium browser instead. Run with the same WhatsApp environment setting as the build. The tests intercept outgoing WhatsApp requests and block the Google Maps frame. They use the supplied concept names, categories and fields, so update assertions after changing the catalogue. The test suite covers phone, tablet and desktop layouts, gallery and hero navigation, validation, draft text and copy behaviour.

## Image credits

See [photographers and source links](assets/CREDITS.md) and the [Unsplash License](https://unsplash.com/license). The collection includes Indian interiors and international design references. Locations are deliberately omitted from concept cards.
