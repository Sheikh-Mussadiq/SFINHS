# SFINHS — Shaikha Fatima Institute of Nursing & Allied Health Sciences

Premium educational institution landing page (design/demo). All body copy is Lorem Ipsum.

## Tech Stack
- React + TypeScript (Vite)
- Tailwind CSS v3
- Framer Motion (animations, `useReducedMotion` throughout)
- Lucide React (icons) — pinned to `0.469.0` for brand icons

## Commands
- `npm run dev` — start dev server (http://localhost:5173)
- `npm run build` — type-check + production build to `dist/`
- `npm run preview` — preview the production build

## Design System (v3 — warm humanist with regional identity)

### Design philosophy
Leans into the "Shaikha Fatima" Gulf/Emirati identity through Islamic geometric
design principles — not literally (no mosques or calligraphy), but through
8-pointed star motifs, geometric pattern textures, arabesque dividers, and a
warm desert earth-tone palette. Differentiated from generic Western university
sites.

### Typography
- **Fraunces** (serif, headings) — warm, optical-sized, has character
- **Inter** (sans, body) — clean, readable
- Italic Fraunces used for accent moments (hero "discover", pull quotes)

### Color palette (CSS variables in `src/index.css`)
- `--primary` deep Islamic green `#1a4d3a` — institutional gravitas
- `--secondary` olive `#6b8e4e` — gradient pair
- `--accent` warm gold `#c9a961` — single accent for CTAs, highlights
- `--accent-warm` terracotta `#b85c3c` — secondary warm accent
- `--background` warm sand `#f7f2e8` — not pure white
- `--surface` lighter sand `#ede5d3`
- `--text` deep warm brown ink `#2a1f15`
- `--rule` warm hairline `#d4c9b0`

### Geometric motifs (`src/components/ui/Patterns.tsx`)
- `Star8` — 8-pointed star (Khatim), the core Islamic geometric motif
- `StarPattern` — repeating star tessellation as SVG background texture
- `HexPattern` — hexagonal tessellation pattern
- `ArabesqueDivider` — horizontal divider with central star
- `CornerOrnament` — geometric corner framing element

### Photography treatment
- `.grade-warm` — warm golden-hour grading (sepia + saturate + hue rotate)
- `.grade-warm-deep` — deeper warm grading for dramatic moments
- Replaces the cold duotone from v2

### Motion
- `prefers-reduced-motion` respected globally via CSS media query AND
  per-component via framer-motion's `useReducedMotion` hook

## Architecture
```
src/
  components/
    layout/    Navbar, Footer, ScrollProgress, BackToTop
    sections/  Hero, About, Programs, Faculty, Clinical,
               Admissions, News, Testimonials
    ui/        Button, Logo, SectionHeading, Reveal, AnimatedCounter,
               Patterns (geometric SVG motifs)
  data/site.ts  all section content (single source)
  lib/motion.ts shared Framer Motion variants + useReveal hook
```

## Section design
- **Hero** — deep green background with star pattern texture, decorative
  rotating star, split editorial layout, italic accent word, geometric
  divider with central star, italic pull-quote
- **About** — warm-graded image with corner ornament, numbered pillar list
- **Programs** — interactive explorer with filter chips + modal detail panel
- **Faculty** — portrait grid with warm grading + hover-reveal bio
- **Clinical** — dark green sticky-scroll narrative with star pattern bg
- **Admissions** — interactive 4-step form with gold progress bar
- **News** — featured + list editorial layout with arabesque divider
- **Testimonials** — large serif blockquote carousel with decorative star
- **Footer** — star pattern bg, arabesque divider, newsletter, links, socials

## Notes
- All imagery uses Unsplash placeholder URLs with `.grade-warm` filter
- `lucide-react` is pinned because newer versions removed brand/social icons
- Active-section detection uses "section crossing the offset line" algorithm
