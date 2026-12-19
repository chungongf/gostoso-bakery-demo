# Gostoso Bakery — Independent Website Demonstration Concept

This repository is an **independent website demonstration concept** for Gostoso Bakery in Orlando, FL. It was prepared for demonstration purposes only and is **not** an existing, official, or approved website for Gostoso Bakery.

The concept does not impersonate the business owner, does not use copyrighted bakery photography, and labels sample prices and hours as placeholders pending owner confirmation.

## Verified public facts used

- Business name: Gostoso Bakery
- Address: 5472 International Dr, Orlando, FL 32819
- Phone: (407) 447-8946
- Facebook: https://www.facebook.com/gostosobakery
- Instagram: https://www.instagram.com/gostosobakery/
- Reviews reference: 2,866+ public reviews

## Pages

1. `/` Home
2. `/about` About Us
3. `/menu` Interactive HTML menu
4. `/custom-cakes` Custom cakes, catering, and inquiry form
5. `/gallery` Filterable gallery with lightbox
6. `/visit` Address, map, sample hours, socials
7. `/contact` Phone, map, hours, and 4-field inquiry form

Inquiry forms (Custom Cakes & Catering and Contact) validate inputs and show a confirmation entirely in the browser. Inquiries in this demonstration concept are simulated locally and are never transmitted.

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

The production start script binds to `0.0.0.0` and uses Railway's `PORT` when present:

```bash
next start -H 0.0.0.0 -p ${PORT:-3000}
```

## Environment

See `.env.example`.

- `NEXT_PUBLIC_SITE_URL` — canonical URL for sitemap, robots, and metadata
- `INQUIRY_WEBHOOK_URL` — optional webhook; leave blank to keep inquiries local to the demo

## Notes for a future official site

- Replace demonstration copy, sample prices, and sample hours with owner-approved content
- Replace royalty-free stock photography with bakery-owned images
- Connect the inquiry endpoint to the bakery's preferred inbox or CRM
- Remove the demonstration banners only after the owner approves an official launch

## GitHub Pages (static export)

This copy is configured for GitHub Pages at https://chungongf.github.io/gostoso-bakery-demo/ :

- `next.config.ts`: `output: "export"`, `images.unoptimized`, `basePath: "/gostoso-bakery-demo"`, `assetPrefix: "/gostoso-bakery-demo/"`, `trailingSlash: true`
- Local image paths are prefixed with the base path via `withBasePath()` in `src/lib/base-path.ts` (used by `SiteImage`)
- The server route `src/app/api/inquiry` was removed; `sitemap.ts` and `robots.ts` use `export const dynamic = "force-static"`
- `public/.nojekyll` is included
- `.github/workflows/deploy-pages.yml` builds and deploys `./out` on push to `main` (set the repo's Pages source to "GitHub Actions")

```bash
npm ci
npm run build   # outputs ./out
```
