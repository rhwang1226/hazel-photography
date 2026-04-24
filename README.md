# Hazel Tao Photography

An editorial, light-themed photography portfolio for Hazel Tao, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lenis.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (the dev server will automatically pick the next open port if 3000 is taken).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Produce a production build |
| `npm start` | Run the production build |

## Design system

Values are defined as Tailwind v4 theme tokens in [`app/globals.css`](app/globals.css):

- **Palette** — `cream` `#FAF7F2`, `cream-deep` `#F3EDE3`, `ink` `#1A1714`, `ink-soft`, `muted`, `border`, `accent` `#A8896B`, `accent-deep`, `accent-soft`.
- **Fonts** — `Fraunces` (display serif) + `Inter` (body), loaded via `next/font/google` for zero-CLS.
- **Motion** — shared easing `[0.22, 1, 0.36, 1]` used throughout for an editorial feel. All motion respects `prefers-reduced-motion`.

## Project layout

```
app/                  Routes (App Router)
  layout.tsx          Root layout: fonts, smooth scroll, navbar, footer, page transition
  page.tsx            Home
  portfolio/          Portfolio + lightbox
  about/              About + philosophy
  services/           Services + process timeline
  contact/            Contact info + form
components/
  layout/             Navbar, Footer, SmoothScroll, PageTransition
  home/               Hero, FeaturedWork, CategoryStrip, TestimonialsCarousel, CTASection
  portfolio/          CategoryFilter, MasonryGrid, Lightbox, PortfolioView
  about/              AboutSection, PhilosophyList
  services/           ServicesGrid, ProcessTimeline
  contact/            ContactInfo, ContactForm
  ui/                 FadeIn, AnimatedHeading, MagneticButton, Marquee, icons
lib/
  data/               photos, services, testimonials, site metadata
  utils/cn.ts         clsx + tailwind-merge helper
```

## Swapping in Hazel's real work

All placeholder imagery is wired through a single file: [`lib/data/photos.ts`](lib/data/photos.ts).

1. Drop Hazel's images into `public/gallery/` (or keep them remote).
2. Replace each entry's `src`, `width`, `height`, `alt`, and `category`.
3. Mark a few as `featured: true` — those appear on the home page hero sections and in the first-tile position for each category strip.
4. Update `heroImage` and `aboutPortrait` exports for the homepage hero and About page portrait.

If you host the originals locally, you can remove the Unsplash entry from `next.config.ts`'s `images.remotePatterns`.

## Wiring up the contact form

[`components/contact/ContactForm.tsx`](components/contact/ContactForm.tsx) currently handles client-side validation and logs submissions to the console before simulating a successful send. To send real email:

- **Formspree / Basin**: change the form to `method="POST"` with an `action="https://formspree.io/f/xxxxx"` attribute.
- **Resend / Postmark via a route handler**: create `app/api/contact/route.ts`, POST the form JSON from `onSubmit`, then forward to the provider SDK.
- **Notion / Airtable**: same as above, with the provider's REST API.

The component exposes a `success` state for a graceful animated confirmation — wire any of the above in the `onSubmit` handler.

## Accessibility notes

- All motion short-circuits when `prefers-reduced-motion: reduce` is set.
- Lightbox is keyboard-navigable (`Esc`, `←`, `→`) and locks body scroll while open.
- Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`) are used throughout.
- Focus-visible rings use the accent color for clear keyboard focus.

## Deployment

Zero-config on Vercel — push to GitHub and import. For other hosts, `npm run build` produces a fully static export-friendly output (all current pages are statically rendered).
