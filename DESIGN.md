# Design System — Cozy Room Decor Landing

## Aesthetic Direction
Warm, inviting, Pinterest-inspired showcase emphasizing emotional resonance and lifestyle aspiration. Cozy, accessible, premium-adjacent without sterility. Focus on soft ambient warmth, generously rounded forms, subtle glow effects on interactive surfaces.

## Color Palette (OKLCH)

| Name | Light | Dark | Purpose |
|------|-------|------|---------|
| Background | `0.975 0.005 75` | `0.22 0.008 75` | Page base; warm cream |
| Foreground | `0.25 0.01 75` | `0.92 0.01 70` | Body text; high contrast |
| Card | `0.99 0.008 75` | `0.26 0.01 70` | Elevated surfaces; product cards |
| Primary | `0.55 0.12 65` | `0.72 0.12 60` | Warm gold-brown; CTAs, accents |
| Secondary | `0.9 0.015 70` | `0.3 0.01 72` | Soft neutral; secondary actions |
| Accent | `0.68 0.15 55` | `0.75 0.14 55` | Warm gold; highlights, glow |
| Muted | `0.92 0.01 70` | `0.3 0.01 72` | Disabled, subtle UI |
| Destructive | `0.55 0.22 25` | `0.65 0.19 22` | Error states (rare) |

## Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Display | Fraunces | 600–700 | Section headlines, hero title |
| Body | Figtree | 400–500 | Product descriptions, body copy |
| Mono | System | 400 | Code, technical labels (if needed) |

## Structural Zones

| Zone | Background | Treatment | Border |
|------|------------|-----------|--------|
| Header | `bg-background` | Warm cream, minimal | None |
| Hero | `bg-gradient-warm` | Soft radial glow, image overlay | None |
| Content Sections | `bg-background` | Alternating sections with soft spacing | None |
| Product Cards | `bg-card` | Glow effect on hover, soft shadow | `border-border` light |
| Footer | `bg-muted/40` | Subtle background, light text | `border-t border-border` |
| Mobile Breakpoint | `sm:` | Full-width, generous padding on mobile | Standard Tailwind |

## Shape Language

- **Card Radius**: `1.5rem` (24px) — generous, inviting
- **Button Radius**: `1.5rem` — matches cards
- **Input Radius**: `1.5rem` — consistent form styling
- **Spacing Density**: Generous (gap 6–8 on cards, section margins 6–8 rem)

## Interactive Patterns

| Element | State | Behavior |
|---------|-------|----------|
| Product Card | Default | `shadow-soft`, `glow-warm` (always on) |
| Product Card | Hover | `shadow-elevated`, `glow-warm-hover` (enhanced) |
| CTA Button | Default | `bg-primary`, `text-primary-foreground`, `rounded-lg` |
| CTA Button | Hover | `opacity-90`, `scale-105` (subtle scale) |
| Link | Default | `text-accent`, underline optional |
| Link | Hover | `text-accent` with `opacity-80` |

## Animations & Motion

| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `fade-in` | 500ms | ease-out | Section entrance on scroll (optional) |
| `slide-up` | 400ms | ease-out | Card entrance from bottom |
| `transition-smooth` | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | All interactive element transitions |

## Custom Utilities

- `.glow-warm` — warm accent glow, always applied to product cards
- `.glow-warm-hover` — enhanced glow on interaction
- `.shadow-soft` — subtle soft shadow (4px, 12px blur)
- `.shadow-elevated` — stronger shadow for layered surfaces
- `.transition-smooth` — smooth easing for all interactive elements

## Dark Mode

Dark mode uses slightly adjusted hues to maintain warmth; background darkens to charcoal-brown (`0.22 0.008 75`), cards to light brown (`0.26 0.01 70`). Foreground text lifts to `0.92 0.01 70` for readability. Accent and primary maintain warm undertones.

## Anti-Patterns Avoided

- No cool greys or stark blacks — all neutrals warm-shifted
- No uniform shadow throughout — hierarchy via soft, elevated shadows
- No generic blue CTAs — warm gold-brown primary
- No harsh corners — all rounded `24px` minimum
- No flat, unfinished footer — intentional background treatment
- No bounce animations or playful motion — calm, smooth transitions

## Mobile-First Breakpoints

- **Mobile** (`<640px`): Full width, generous padding (1.5rem), single-column cards
- **Tablet** (`640px–1024px`): 2-column grid, balanced margins
- **Desktop** (`>1024px`): 3-column grid, centered container with max-width

## Fonts Bundled

- **Fraunces** (serif): Display headlines, emotional, premium-feeling
- **Figtree** (sans-serif): Body, approachable, readable at small sizes

---
*Design system crafted for warmth, accessibility, and inspirational resonance. Execution prioritizes mobile experience and emotional connection over decoration.*
