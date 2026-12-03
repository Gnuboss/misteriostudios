# Misterio Studio

Source for [misterio.bronson.co.za](https://misterio.bronson.co.za): the design and web studio of Bronson Harrington. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/site.ts` | Business facts, nav, **all prices**, projects. Change a price here and every page follows. |
| `src/data/legal.ts` | Outlines for the draft legal pages |
| `src/styles/global.css` | Design tokens (mirrors the Misterio Studio design system) and the orbit/shimmer animations |
| `src/components/` | Header, footer, orbit hero, pricing cards, project cards, FAQ, Roadmap CTA, enquiry form |
| `src/layouts/` | `Base.astro` (head, SEO, JSON-LD) and `ServicePage.astro` (service page shell) |
| `src/pages/` | One file per page; legal pages use `legal/[slug].astro` |
| `public/` | `CNAME`, `robots.txt`, `llms.txt`, favicon |

Fonts (Righteous, Space Grotesk, Space Mono) are self-hosted via Fontsource, so pages make no third-party font requests.

## Go live

1. **GitHub Pages:** in the repo, Settings → Pages → Source: **GitHub Actions**. Every push to `main` builds and deploys (`.github/workflows/deploy.yml`).
2. **DNS:** where bronson.co.za's DNS is managed, add a `CNAME` record: `misterio` → `gnuboss.github.io`.
3. **Custom domain:** Settings → Pages → Custom domain → `misterio.bronson.co.za`, then tick **Enforce HTTPS** once the certificate is issued. (`public/CNAME` already holds the domain.)

## Before launch

- [ ] Enquiries go to im@bronson.co.za (`email` in `src/data/site.ts`). FormSubmit sends a one-time activation email on the first form post: click it to start receiving submissions.
- [ ] Replace the colour blocks in `ProjectCards.astro` with screenshots of each site.
- [ ] Confirm build timelines in the FAQs (branding, websites, WordPress page).
- [ ] Set Divi 5 migration prices (`src/pages/divi-5-migration.astro`).
- [ ] Have the legal pages written and reviewed. They are noindexed and kept out of the sitemap until then. Fill the `[to confirm]` items on `/legal/disclosures/`.
- [ ] Add the Notes collection when the first note is ready.
