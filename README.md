# Lumino — Premium Candle Brand

A multi-page product website for a premium candle brand, built with storytelling-driven design, immersive animations, and an earthy dark aesthetic.

**Live Demo:** [localhost:3000](http://localhost:3000) (dev server)

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — scattered SVG background, interactive candle, featured products, brand story, newsletter |
| `/shop` | Shop — category filters (woody, floral, citrus, herbal), animated product grid |
| `/shop/[slug]` | Product Detail — scent notes, quantity selector, add-to-cart, related products |
| `/about` | About — parallax hero, alternating story blocks, brand values |
| `/cart` | Cart — item management, quantity controls, order summary |

## Tech Stack

| Tool | Role |
|------|------|
| **Next.js 16** (App Router) | Framework, routing, SSR/SSG |
| **TypeScript** | Type safety |
| **Tailwind CSS v4** | Styling via CSS-first config |
| **Framer Motion** | Page transitions, scroll animations, layout animations |
| **GSAP** | Particle systems, flame flicker, floating effects |
| **Zustand** | Cart state with localStorage persistence |
| **Lucide React** | Icons |

## Design

- **Palette:** Dark, warm — espresso backgrounds, terracotta/gold accents, cream text
- **Typography:** DM Serif Display (headings) + DM Sans (body)
- **Animations:** Floating ember particles, pulsating ambient glow, scroll reveals, page transitions, interactive SVG candle with GSAP flame physics
- **Layout:** Clip-path hero, rounded-2xl cards, scattered SVG icon backgrounds

## Features

- Persistent nav with flame logo, active link tracking, animated cart badge
- GSAP-powered ambient particle system across all pages (rising, swaying, pulsating)
- Interactive SVG candle — flame flickers continuously, intensifies on hover, wax drips appear
- Scroll-triggered animations (fade-up, directional reveals, stagger)
- Framer Motion page transitions and layout animations on filter change
- Cart persisted to localStorage via Zustand middleware
- Toast notifications for cart and newsletter actions
- Fully responsive (mobile hamburger menu, adaptive grid)
- Accessible (semantic HTML, aria labels, keyboard navigation, reduced-motion support)

## Project Structure

```
src/
  app/                    # Pages (home, shop, product detail, about, cart)
  components/
    layout/               # Nav, Footer, MobileMenu
    ui/                   # Button, Toast, ScrollReveal, InteractiveCandle, AmbientGlow, etc.
    product/              # ProductCard, ScentNotes
    home/                 # Hero, FeaturedProducts, BrandStrip, NewsletterForm
    about/                # AboutHero, BrandStory, Values
  data/                   # Static product + brand content
  store/                  # Zustand store (cart + toast)
  lib/                    # Utilities, SVG candle image generator
  types/                  # Shared TypeScript types
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Product Data

10 candles across 4 scent categories, each with:
- Three-tier scent notes (top, heart, base)
- Generated SVG product images with category-specific color variants
- Full descriptions and pricing

Product images are currently SVG illustrations. Replace with real photography by updating `src/data/products.ts`.
