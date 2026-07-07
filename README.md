# Shobha Interiors — Home & Office Interior Designers (India)

A modern, easy-to-read interior-design website for the Indian market, with premium aesthetics and
smooth, scroll-driven animation. Built with **Vite + React + Tailwind CSS + Framer Motion**, with
inertial smooth scrolling via **Lenis**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## What's inside

| Section | Highlights |
| --- | --- |
| **Navbar** | Transparent over hero → solid/blurred on scroll, animated mobile menu |
| **Hero** | Full-bleed parallax image, staggered word-reveal headline, scroll cue |
| **Stories** | Instagram-style circular highlights → full-screen viewer with segmented progress bars, auto-advance, tap prev/next, hold-to-pause, keyboard nav |
| **About** | Studio story, count-up stats, auto-scrolling client marquee |
| **Services** | 4 grouped cards (Residential, Commercial, Specialized, Consultation) with icon + hover wash |
| **Portfolio** | Filterable gallery (animated pill filter) + full lightbox (keyboard + arrows) |
| **Process** | 4-step timeline with a scroll-linked progress line |
| **Testimonials** | Auto-scrolling marquee, pauses on hover |
| **Team** | Grayscale → colour hover reveals |
| **Contact** | Floating-label form with animated focus states + studio details |
| **Footer** | Newsletter signup, quick nav, socials |

Global touches: scroll-progress bar, custom cursor follower, section fade/slide reveals,
`prefers-reduced-motion` respected.

## Customising

- **Content** — everything (services, projects, testimonials, team, stats) lives in
  [`src/data.js`](src/data.js). Edit there; no component changes needed.
- **Brand colours & fonts** — [`tailwind.config.js`](tailwind.config.js) (`cream`, `clay`,
  `charcoal`, `sage`, `gold`…). Fonts are loaded in [`index.html`](index.html).
- **Images** — currently Unsplash URLs in `src/data.js` and the hero/about components. Swap for
  your own project photography (drop files in `public/` and reference `/your-image.jpg`).

## Tech

React 18 · Vite 5 · Tailwind 3 · Framer Motion 11 · Lenis 1
