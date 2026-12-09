# Cinexphere website

Multi-page marketing site for Cinexphere (premium audio & home theatre), built with
**Next.js 16 (App Router) + TypeScript + Tailwind CSS 4**, exported as a static site.
Design follows *Cinexphere Brand Guidelines v1.0 (Dec 2026)*.

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # static export to ./out (deploy anywhere: Vercel, Netlify, S3, cPanel)
npm run lint
```

## Pages

Home · About Us · Our Services (+ 7 service pages) · Products (+ product pages) ·
Projects (+ project pages) · Contact · Book a Listening Session · Privacy · Terms · 404.
`sitemap.xml` and `robots.txt` are generated.

## Updating content (no design work needed)

| What | Where |
| --- | --- |
| Phone, email, WhatsApp, address, hours, social links | `src/content/site.ts` (leave `null` until verified; links switch on automatically) |
| Services (names/order fixed by the brand guidelines) | `src/content/services.ts` |
| Products, categories, specs, prices | `src/content/products.ts` |
| Projects / portfolio | `src/content/projects.ts` |
| Images | put a JPG in `assets/images/` (same name to replace), run `npm run images` |

### Placeholders still to replace
Nothing has been invented. These are clearly labelled on the site:
- **Contact details, hours, address, social links, WhatsApp number**: all `null`.
- **Products**: 8 placeholder listings (one per category) with no manufacturer, model, specs or price.
- **Projects**: 3 *sample layouts* flagged `sample: true`; replace with real, client-approved projects.
- **Testimonials**: an honest empty state until real feedback with permission exists.
- **About**: company history / team details.
- **Privacy Policy & Terms**: drafts, must be reviewed before launch.
- **Imagery**: all images are original 3D studio renders made for this project (free to use).
  Swap in real photography of Cinexphere installs and products when available.

## Forms
Enquiry and booking forms validate on the client and POST JSON to
`NEXT_PUBLIC_FORM_ENDPOINT` (Formspree, Basin, Getform, or your own API). Until that is set,
the form says plainly that nothing was sent (and offers email if an address is configured).

## Brand rules baked in
- Exact palette tokens in `src/app/globals.css` (Cinema Black, Charcoal, Plum, White, Silver, Ivory). No tints, gradients or opacity changes on brand colours.
- Plum only as filled buttons (white text) on dark; never plum text on black.
- Montserrat (Display/H1/H2) + Inter (everything else), type scale per guidelines; Display capped at 48px.
- Official logo artwork (`public/brand/cinexphere-logo-primary.png`, primary on Charcoal band), never below 160px wide.

## Preview build
`npm run build:preview` produces `./preview`, a flattened copy that runs from any sub-path
(used for the private Claude preview link). Not needed for a normal deployment.

## Renders
`scripts/renders/` holds the three.js scene used to create the imagery
(`node scripts/renders/shoot.mjs` with a local static server; see the file).

## Hosting on GitHub Pages

`.github/workflows/deploy-pages.yml` builds the static site and publishes it to GitHub Pages on every push to `main`.

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (one time only).
2. Push to `main`, or run the workflow by hand from the **Actions** tab.
3. The site appears at `https://<user>.github.io/<repo>/`. The workflow sets `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` itself, so the sub-path works without changes. With a custom domain, the sub-path is dropped automatically.
4. To make the forms deliver, add a repository variable `NEXT_PUBLIC_FORM_ENDPOINT` (Settings → Secrets and variables → Actions → Variables) and re-run the workflow.

GitHub Pages on a private repository needs a paid GitHub plan. On the free plan, the repository must be public.
