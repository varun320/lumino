# Lumino — Premium Candle Brand Website PRD

## Overview

Lumino is a premium candle brand website built as a multi-page, storytelling-driven experience. The site communicates warmth, craftsmanship, and earthy luxury through a curated product collection, immersive scroll animations, and distinctive clip-path layouts.

**Target feel:** Aesop / Le Labo — warm, earthy, artisanal.

---

## Tech Stack

| Technology | Role | Version |
|-----------|------|---------|
| **Next.js** (App Router) | Framework, routing, SSR/SSG | 15.x |
| **TypeScript** | Type safety across the codebase | 5.x |
| **Tailwind CSS** | Utility-first styling, design tokens | 4.x |
| **Framer Motion** | Page transitions, scroll animations, layout animations | 11.x |
| **Zustand** | Client-side state (cart, toast) | 5.x |
| **next-themes** | Dark mode toggle + system preference | 0.4.x |

**Data:** Static TypeScript constants (no database, no CMS). Products, categories, and brand content live in `src/data/`.

**Images:** High-quality stock photography from Unsplash — warm-toned candle and lifestyle imagery.

---

## Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `cream` | `#FAF7F2` | Page backgrounds |
| `warm-white` | `#FFFDF9` | Card backgrounds, elevated surfaces |
| `charcoal` | `#2C2C2C` | Primary text |
| `stone` | `#8C7E6E` | Secondary text, muted labels |
| `terracotta` | `#C4784A` | Accents, CTAs, active states |
| `sand` | `#E8DED1` | Borders, dividers, subtle backgrounds |
| `espresso` | `#3E2F23` | Nav, footer, dark sections |
| `gold` | `#B8956A` | Hover accents, premium highlights |

These are defined as Tailwind custom colors in `tailwind.config.ts` so they are referenced as `bg-cream`, `text-charcoal`, etc. throughout the codebase.

### Typography

| Role | Font | Weight | Source |
|------|------|--------|--------|
| Headings | Playfair Display | 400, 600, 700 | Google Fonts |
| Body | Inter | 400, 500, 600 | Google Fonts |
| Labels / Tags | Inter (uppercase, letter-spaced) | 500 | Google Fonts |

Loaded via `next/font/google` for optimal performance (no FOUT, self-hosted subsets).

### Spacing & Layout

- Max content width: `1280px`, horizontally centered.
- Section vertical padding: `80px` desktop, `48px` mobile.
- Grid system: CSS Grid — 12-column desktop, collapses to single column on mobile.
- Border radius: `4px` globally. Subtle, not bubbly.
- Card elevation: `box-shadow` on hover only (`0 4px 20px rgba(0,0,0,0.06)`).

### Responsive Breakpoints

| Breakpoint | Width | Columns |
|-----------|-------|---------|
| Mobile | < 768px | 1 |
| Tablet | 768px - 1023px | 2 |
| Desktop | >= 1024px | 3 (grid), 12 (layout) |

### Motion Principles

All animations are **subtle and purposeful**. Nothing flashy — movement should feel like the page is gently revealing itself.

| Animation | Duration | Easing | Details |
|-----------|----------|--------|---------|
| Page transition | 400ms | ease | Fade + 12px vertical slide |
| Scroll reveal (fade-up) | 500ms | ease-out | 20px upward travel, triggered at 20% viewport entry |
| Stagger (child elements) | 500ms each | ease-out | 80-100ms delay between siblings |
| Hover (cards) | 150ms | ease | Slight Y lift (-4px) + shadow |
| Toast enter | 300ms | ease-out | Slide down from top-right |
| Toast exit | 200ms | ease-in | Fade out |
| Filter transition | 300ms | ease | Framer Motion `layout` prop for grid reflow |

**Scroll animation rules:**
- Triggered once (no re-triggering on scroll back up).
- Only applied to elements entering the viewport — nothing above the fold animates on scroll.
- Maximum 3 animated elements visible simultaneously to avoid visual noise.
- `scroll-reveal.tsx` component wraps any element that needs a scroll-triggered entrance.

### Clip-Path Strategy

Clip-path is used sparingly to break the rectangular grid and create a crafted, editorial feel. Two to three signature shapes repeat across the site for visual consistency.

| Location | Shape | CSS |
|----------|-------|-----|
| Hero bottom edge | Diagonal cut | `clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%)` |
| Brand Story Strip image | Angled left edge | `clip-path: polygon(10% 0, 100% 0, 100% 100%, 0 100%)` |
| About hero bottom | Soft curve | `clip-path: ellipse(75% 90% at 50% 0%)` |
| Product detail image | Corner crop | `clip-path: polygon(0 0, 100% 0, 100% 92%, 8% 100%)` |
| Section dividers | Angled transitions | Applied to section wrappers via `clip-section.tsx` |

**`clip-section.tsx`** is a reusable wrapper component that accepts a `variant` prop (`"diagonal"`, `"curve"`, `"angled"`) so clip-path shapes stay consistent and centralized.

---

## Pages

### 1. Homepage (`/`)

**Purpose:** First impression — communicate brand warmth and direct users to shop.

**Sections (top to bottom):**

1. **Hero Section**
   - Full-width lifestyle image (warm-lit candle scene).
   - Overlay: brand tagline (e.g., "Light That Tells a Story"), subtext, "Shop Collection" CTA button.
   - Diagonal clip-path on bottom edge.
   - Animation: text fades up on load, CTA fades in with 200ms delay.

2. **Featured Products**
   - Heading: "Curated Favorites"
   - 3-4 `ProductCard` components in a row. Products with `featured: true`.
   - "View All" link to `/shop`.
   - Animation: cards stagger in (fade-up, 100ms delay between each) on scroll.

3. **Brand Story Strip**
   - Split layout: lifestyle image (left) with angled clip-path, narrative text (right).
   - `sand` background color.
   - Short copy about Lumino's origin and philosophy.
   - Animation: image slides in from left, text from right on scroll.

4. **Newsletter Signup**
   - Centered layout on `espresso` background.
   - Heading, short description, email input + submit button.
   - On submit: validate email format, show success toast, clear input.
   - Animation: gentle fade-up as section enters viewport.

### 2. Shop Page (`/shop`)

**Purpose:** Browse and filter the full product collection.

**Sections:**

1. **Page Header**
   - Title: "Our Collection"
   - Short intro line about the range.
   - Animation: fade-up on load.

2. **Category Filters**
   - Horizontal row of pill buttons: All, Woody, Floral, Citrus, Herbal.
   - Active filter uses `terracotta` background with white text.
   - Clicking a filter updates the displayed products. "All" is default.
   - No animation on the filter bar itself — always visible.

3. **Product Grid**
   - 3 columns desktop, 2 tablet, 1 mobile.
   - Each card links to `/shop/[slug]`.
   - When filter changes, grid re-renders with Framer Motion `layout` animation (smooth reflow, cards fade-up with stagger).

### 3. Product Detail Page (`/shop/[slug]`)

**Purpose:** Deep dive into a single product with purchase intent.

**Sections:**

1. **Product Hero**
   - Two-column layout: large product image (left, with corner clip-path crop), product details (right).
   - Details: product name (h1), category tag, price, description paragraph.
   - Animation: image fades in from left, details from right.

2. **Scent Notes**
   - Three-tier visual breakdown:
     - **Top notes** — the first impression.
     - **Heart notes** — the core scent.
     - **Base notes** — the lingering finish.
   - Each tier shows note names as styled tags/pills.
   - Animation: staggered fade-up per tier.

3. **Add to Cart**
   - Quantity selector: minus/plus buttons flanking a number display. Min 1, max 10.
   - "Add to Cart" button (`terracotta` background, white text).
   - On click: add item to Zustand cart store, show toast "Added to cart".

4. **Related Products**
   - Heading: "You May Also Like"
   - 3 `ProductCard` components — same category, excluding current product. Falls back to random picks if fewer than 3 in category.
   - Animation: stagger fade-up.

### 4. About Page (`/about`)

**Purpose:** Brand storytelling — who Lumino is, what they stand for.

**Sections:**

1. **Hero**
   - Atmospheric full-width image with "Our Story" text overlay.
   - Ellipse clip-path on bottom edge.
   - Subtle parallax: image scrolls at 0.95x speed (barely perceptible, organic feel — not a heavy parallax effect).

2. **Brand Story**
   - 2-3 content blocks, alternating layout: text-left/image-right, then image-left/text-right.
   - Tells the Lumino origin story.
   - Animation: alternating left/right reveals per block on scroll.

3. **Values**
   - 3 values in a row: "Handcrafted", "Sustainable", "Small-Batch" (or similar).
   - Each has a simple icon (Lucide icon), short description.
   - Animation: stagger fade-up.

4. **Closing CTA**
   - "Explore the Collection" button linking to `/shop`.
   - Animation: fade-up.

---

## Persistent Elements

### Navigation

- **Position:** Sticky top, full-width.
- **Background:** `espresso` with white/cream text.
- **Layout:** Logo (left), nav links center (Home, Shop, About), cart icon (right).
- **Active link:** Underline with `terracotta` color, detected via current pathname.
- **Cart badge:** Small circular badge on the cart icon showing `totalItems` from Zustand store. Hidden when count is 0.
- **Mobile:** Hamburger menu icon that toggles a slide-down menu with Framer Motion.

### Footer

- **Background:** `espresso`.
- **Content:** Logo, nav links (horizontal), social media icons (Lucide icons), copyright line.
- **Layout:** Simple, single row on desktop. Stacked on mobile.

### Toast Notifications

- **Position:** Fixed, top-right corner with 16px offset.
- **Appearance:** `warm-white` background, `terracotta` left border (4px), `charcoal` text, subtle shadow.
- **Behavior:** Slides in from the right, auto-dismisses after 3 seconds. Only one toast visible at a time (new toast replaces existing).
- **Triggers:**
  - "Added to cart" — when add-to-cart button is clicked on product detail page.
  - "Subscribed!" — when newsletter form is submitted successfully.

---

## Data Model

### Product

```typescript
export type ScentCategory = "woody" | "floral" | "citrus" | "herbal";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: ScentCategory;
  image: string;
  description: string;
  scentNotes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  featured: boolean;
};
```

### Cart Item

```typescript
export type CartItem = {
  product: Product;
  quantity: number;
};
```

### Brand Content

```typescript
export type BrandValue = {
  icon: string;       // Lucide icon name
  title: string;
  description: string;
};

export type BrandStoryBlock = {
  heading: string;
  text: string;
  image: string;
  imagePosition: "left" | "right";
};
```

### Sample Product Data

8-10 products across 4 categories:

| Name | Category | Price | Featured |
|------|----------|-------|----------|
| Ember & Oak | Woody | $42 | Yes |
| Cedar Hollow | Woody | $38 | No |
| Midnight Pine | Woody | $40 | No |
| Wild Jasmine | Floral | $36 | Yes |
| Peony Garden | Floral | $38 | No |
| Bergamot Sun | Citrus | $34 | Yes |
| Lemon Verbena | Citrus | $32 | No |
| Sage & Rosemary | Herbal | $36 | Yes |
| Lavender Fields | Herbal | $34 | No |
| Eucalyptus Mist | Herbal | $35 | No |

Each product gets a full description and three tiers of scent notes.

---

## Zustand Store

Single store file with two logical slices:

```typescript
// src/store/index.ts

type State = {
  // Cart
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;

  // Toast
  toast: { message: string; id: number } | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
};
```

**Cart behavior:**
- `addItem`: if product already in cart, increment quantity. Otherwise push new entry.
- `removeItem`: remove entry entirely.
- `updateQuantity`: set quantity directly. If 0, remove item.
- `getTotalItems`: sum of all item quantities (used by nav badge).
- **Persistence:** Cart state is persisted to `localStorage` via Zustand's `persist` middleware. Cart survives page refreshes and browser restarts.

**Toast behavior:**
- `showToast`: sets the message and a unique id (timestamp). Starts a 3-second auto-dismiss timer.
- `dismissToast`: clears the toast.
- Each `showToast` call cancels any existing timer and starts fresh.

---

## Project Structure

```
src/
  app/
    layout.tsx              # Root layout: fonts, nav, footer, toast
    template.tsx            # AnimatePresence wrapper for page transitions
    page.tsx                # Homepage
    shop/
      page.tsx              # Shop grid + filters
      [slug]/
        page.tsx            # Product detail
    about/
      page.tsx              # About page
    globals.css             # Tailwind directives + custom base styles
  components/
    layout/
      nav.tsx               # Sticky navigation with cart badge
      footer.tsx            # Site footer
      mobile-menu.tsx       # Mobile hamburger menu
    ui/
      toast.tsx             # Toast notification component
      theme-toggle.tsx      # Dark mode sun/moon toggle
      scroll-reveal.tsx     # Reusable scroll-triggered animation wrapper
      clip-section.tsx      # Reusable clip-path section wrapper
      quantity-selector.tsx # +/- quantity control
      category-filter.tsx   # Pill-style filter buttons
    product/
      product-card.tsx      # Product card (used in grid + related)
      scent-notes.tsx       # Three-tier scent note display
    home/
      hero.tsx              # Homepage hero section
      featured-products.tsx # Featured product row
      brand-strip.tsx       # Brand story strip section
      newsletter-form.tsx   # Newsletter signup form
    about/
      about-hero.tsx        # About page hero
      brand-story.tsx       # Alternating story blocks
      values.tsx            # Values row
  data/
    products.ts             # Product array with full details
    brand.ts                # Brand story blocks, values, taglines
  store/
    index.ts                # Zustand store (cart + toast)
  lib/
    utils.ts                # formatPrice, cn() helper, etc.
  types/
    index.ts                # Shared TypeScript types
```

### Organizational Principles

- **Components are grouped by domain** (`layout/`, `ui/`, `product/`, `home/`, `about/`) not by type. Each folder contains components used by that domain.
- **No barrel exports** (no `index.ts` re-exports). Direct imports keep the dependency graph explicit and tree-shaking clean.
- **Types are centralized** in `src/types/index.ts`. Data files and store import from there.
- **Data is separated from components.** Components never define their own content — they receive it via props or import from `src/data/`.
- **Reusable UI components** (`scroll-reveal`, `clip-section`, `toast`, `quantity-selector`) live in `ui/` and are domain-agnostic.
- **One component per file.** No multi-component files.

---

## Code Quality Standards

### TypeScript
- **Strict mode enabled.** No `any` types. All props are explicitly typed.
- Prefer `type` over `interface` for consistency (unless extending).
- All component props get their own named type (e.g., `type ProductCardProps = { ... }`).

### Components
- Functional components only. No class components.
- Client components (`"use client"`) only where needed: interactive elements (cart, filters, quantity selector, forms, animations). Page-level layouts stay as server components where possible.
- Props are destructured in the function signature.
- No prop drilling beyond one level — if data needs to pass through 2+ layers, restructure or use the store.

### Styling
- Tailwind utility classes exclusively. No inline styles, no CSS modules, no styled-components.
- `cn()` helper (clsx + tailwind-merge) for conditional class merging.
- Design tokens (colors, fonts) are defined once in `tailwind.config.ts` and referenced via Tailwind classes everywhere.

### State Management
- Zustand store is the single source of truth for cart and toast state.
- No `useState` for state that needs to be shared across components.
- Local UI state (e.g., mobile menu open/closed, filter selection) uses `useState` — that's fine, it's component-scoped.

### File Naming
- All files use `kebab-case`: `product-card.tsx`, `scroll-reveal.tsx`.
- No abbreviations: `quantity-selector.tsx` not `qty-sel.tsx`.

### Imports
- Absolute imports via `@/` path alias (maps to `src/`).
- Import order: React/Next → external libraries → internal modules → types → styles.

---

## Accessibility

- Semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
- All images have descriptive `alt` text.
- Interactive elements are keyboard-accessible (tab, enter, escape for mobile menu).
- Color contrast meets WCAG AA (4.5:1 for body text, 3:1 for large text). The `charcoal` on `cream` pairing is ~12:1.
- Toast notifications use `role="status"` and `aria-live="polite"` for screen reader announcement.
- Quantity selector buttons have `aria-label` ("Increase quantity", "Decrease quantity").
- Skip-to-content link hidden visually but accessible via keyboard.
- `prefers-reduced-motion` media query: when enabled, all Framer Motion animations are disabled (set `motion` duration to 0).

---

## Performance

- **Images:** Use `next/image` with `priority` on hero images, lazy loading on everything else. Unsplash URLs with width parameters for responsive sizing.
- **Fonts:** Loaded via `next/font/google` — self-hosted, no external requests, no layout shift.
- **Animations:** Framer Motion animations use `transform` and `opacity` only (GPU-composited, no layout thrashing).
- **Bundle:** Only `"use client"` on components that need interactivity. Pages and layout stay server-rendered where possible.

---

## Dark Mode

### Strategy
Toggle-based dark mode using a `next-themes` provider. The toggle lives in the nav bar (sun/moon icon). User preference is persisted to `localStorage` and respects `prefers-color-scheme` as the initial default.

### Dark Palette

| Token | Light | Dark |
|-------|-------|------|
| `cream` (bg) | `#FAF7F2` | `#1A1714` |
| `warm-white` (cards) | `#FFFDF9` | `#242019` |
| `charcoal` (text) | `#2C2C2C` | `#F5F0E8` |
| `stone` (muted) | `#8C7E6E` | `#A89882` |
| `terracotta` (accent) | `#C4784A` | `#D4885A` (slightly lifted for contrast on dark bg) |
| `sand` (borders) | `#E8DED1` | `#3A332B` |
| `espresso` (nav/footer) | `#3E2F23` | `#141010` |
| `gold` (hover) | `#B8956A` | `#C9A67B` |

### Implementation

- Colors defined as CSS custom properties in `globals.css` (`:root` for light, `.dark` for dark).
- Tailwind references these via `var()` — e.g., `bg-cream` resolves to the correct value in either mode.
- `next-themes` with `attribute="class"` strategy adds/removes `.dark` on `<html>`.
- Transition: `transition-colors duration-300` on `<body>` for smooth theme switching.
- Images: no filter changes — the warm photography works in both modes. Card/section backgrounds do the heavy lifting.

---

## Scope Boundaries

**In scope:**

- 4 pages (Home, Shop, Product Detail, About) with all described sections.
- Static product data (10 products, 4 categories).
- Client-side cart (Zustand) with localStorage persistence.
- Toast notifications for cart and newsletter actions.
- Responsive design (mobile, tablet, desktop).
- Scroll-triggered animations and page transitions.
- Clip-path layouts for visual distinction.
- Dark mode with toggle and system preference detection.

**Out of scope:**

- Backend / API / database.
- Authentication or user accounts.
- Payment processing or checkout flow.
- CMS integration.
- Search functionality.
- SEO metadata (can be added later).
- Internationalization.
