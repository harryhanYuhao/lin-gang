# Lingang Packaging — English B2B Website

A professional, frontend-only marketing website for **Wenzhou Lingang Packaging Co., Ltd.**
(温州临港包装有限公司), tailored to overseas B2B customers. Built with Next.js + TypeScript
+ Tailwind CSS and exported as a static site.

Source data and imagery were adapted from the existing domestic site at
[zg.lingangpack.com](https://zg.lingangpack.com/). The **新闻资讯 (News)** page is intentionally
omitted per project requirements.

## Tech stack

| Concern        | Choice                                              |
| -------------- | --------------------------------------------------- |
| Framework      | Next.js 14 (App Router)                             |
| Language       | TypeScript                                          |
| Styling        | Tailwind CSS (custom `brand-*` green palette)       |
| Icons          | `lucide-react`                                      |
| Font           | Inter (via `next/font`)                             |
| Output         | Static export (`output: "export"`) — no server needed |
| Backend        | None (frontend-only). See "Adding a backend" below. |

## Pages

| Route                | Purpose                                                                  |
| -------------------- | ------------------------------------------------------------------------ |
| `/`                  | Hero, trust stats, about teaser, business lines, featured products, why-us, certifications, clients, CTA |
| `/about/`            | Company story, vision/mission/values, milestones                         |
| `/products/`         | Grid of all products with a category filter (Molded Pulp / Cartons)      |
| `/products/[slug]/`  | One detail page per product (8 total): description, features, applications, related products, RFQ CTA |
| `/capabilities/`     | Manufacturing equipment, process workflow, certifications                |
| `/contact/`          | RFQ form (opens visitor's email client), contact details, embedded map   |

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:3000
npm run build    # produce a static export into ./out
npm run lint     # run ESLint
```

`npm run build` writes a fully static site to **`./out`** — deploy that directory
to any static host (Vercel, Netlify, Cloudflare Pages, Nginx, S3 + CloudFront, etc.).

## Content & customization

All copy and structured data live in a single source of truth:

```
src/content/site.ts
```

Edit company info, products, certifications, clients, stats, and contact details there
and the changes propagate across every page. **No need to hunt through components for a
phone number or product description.**

### To update imagery

Drop replacement files into `public/images/{logo,banner,products,certs,factory}/` using the
same filenames referenced in `src/content/site.ts`, or add new files and update the paths.

## Configuration

### Contact details

Located in `src/content/site.ts` under `contact`. The phone numbers and address are
sourced from the original site. The sales email is currently a **placeholder**:

```ts
email: "sales@lingangpack.com",  // TODO(sales): replace with the verified inbox
```

Update this before launch — it is the target address for the contact form's `mailto:`
submissions and the footer's email link.

### Site URL

`site.url` in `src/content/site.ts` controls canonical URLs, the sitemap, and OpenGraph
tags. Point it at the production domain when ready (currently
`https://www.lingangpack.com`).

## How the contact form works

The RFQ form on `/contact/` is **frontend-only**. On submit it builds a `mailto:` link
with the visitor's input and opens their email client pre-addressed to the sales inbox.
No data is transmitted to or stored on this site — so there's no spam exposure and no
database to maintain.

## Adding a backend (future)

This project was scoped as frontend-only, but the architecture is backend-ready:

1. Remove `output: "export"` from `next.config.mjs` to re-enable the Node server.
2. Add API routes under `src/app/api/` (e.g. `/api/rfq`) — no rewrite needed.
3. Replace the `mailto:` href in `src/components/ContactForm.tsx` with a `fetch()` POST
   to your new endpoint and handle validation/errors in the UI.

## Deploy

**Vercel** — import the repo; zero config (it auto-detects Next.js).

**Any static host** — run `npm run build` and upload the `./out` folder. Configure
SPA-style fallbacks to `404.html` if the host requires it.

## Project structure

```
src/
├── app/
│   ├── about/             # /about
│   ├── capabilities/      # /capabilities
│   ├── contact/           # /contact
│   ├── products/
│   │   ├── [slug]/        # /products/:slug  (dynamic, SSG)
│   │   └── page.tsx       # /products
│   ├── globals.css        # Tailwind layers + component classes
│   ├── layout.tsx         # Root layout, fonts, metadata
│   ├── not-found.tsx      # Custom 404
│   ├── page.tsx           # Home
│   ├── robots.ts          # robots.txt
│   └── sitemap.ts         # sitemap.xml
├── components/            # Header, Footer, Hero, cards, forms, etc.
└── content/
    └── site.ts            # ← single source of truth for all content
public/
└── images/{logo,banner,products,certs,factory,og}/
```
