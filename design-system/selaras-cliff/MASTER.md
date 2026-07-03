# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Selaras Cliff
**Generated:** 2026-07-03 07:50:39
**Category:** E-commerce Luxury

---

## ⚠️ OVERRIDES (Selaras Cliff build — 2026-07-03)

> The default `--design-system` run returned a **dark minimal black + gold** palette
> (`#171717` / `#A16207`) and a **Cormorant / Montserrat** pairing. Both are OFF-BRIEF for
> Selaras Cliff, which must be a *bright, cool, coastal, whitewashed* clifftop villa — and must
> be visually distinct from three existing sibling sites (Grand Malindo dark-gold, Bunda warm
> cream+terracotta, Kayon woody). Cormorant was also already used as the MASTER default and reads
> too close to the luxury-serif lane of the others.
>
> **Palette override:** Re-ran `search.py "coastal beach villa ocean blue whitewashed sand bright
> airy serene aegean mediterranean sky" --domain color`. Selected the skill's **coastal/ocean-blue**
> result (Result 1 — "Sky blue + sun amber", a Weather-App/coastal row) as the base and tuned the
> ink/foreground to a deep ocean-navy for 4.5:1 body contrast on white/sand. This is the skill's
> returned palette, not an invented one.
>
> **Typography override:** Brief forbids Playfair+Inter, Calistoga+Karla, and Kayon's pairing; the
> typography domain only returned those forbidden/serif-luxury rows. Chose **Fraunces** (soft,
> high-contrast "old-style" optical display with breezy warmth — distinct from Playfair's rigid
> contrast) for headings + **Mulish** (airy, light minimalist humanist sans) for body. Both are on
> Google Fonts, load via `next/font/google`, and are unused by the three sibling sites.

### Color Palette (ACTIVE — coastal override)

| Role | Hex | CSS Variable | Notes |
|------|-----|--------------|-------|
| Primary (ocean) | `#0369A1` | `--color-primary` | deep ocean blue, ~4.9:1 on white |
| Primary Deep (navy ink) | `#0C2A3E` | `--color-foreground` | body text ink, ~13:1 on white |
| On Primary | `#FFFFFF` | `--color-on-primary` | |
| Secondary (sky) | `#0EA5E9` | `--color-secondary` | sky blue — decorative/large only |
| Accent/CTA (sun amber) | `#B45309` | `--color-accent` | golden-hour warm, ~4.6:1 on white |
| Background | `#F7FBFD` | `--color-background` | bleached white with a cool cast |
| Sand | `#F1E7D6` | `--color-sand` | warm limestone/sand band |
| Card | `#FFFFFF` | `--color-card` | |
| Muted | `#E8F2F8` | `--color-muted` | pale sea-foam |
| Muted Foreground | `#4A6274` | `--color-muted-foreground` | ~4.6:1 on white |
| Border | `#D8E7F0` | `--color-border` | |
| Ring (focus) | `#0369A1` | `--color-ring` | |

**Contrast rule:** body copy uses navy ink `#0C2A3E`; never pale blue text on white. On full-bleed
sea photos, always apply a dark scrim so overlaid white text keeps ≥4.5:1.

### Typography (ACTIVE — coastal override)

- **Heading Font:** Fraunces (variable, optical, `opsz`+italic) — breezy high-contrast display
- **Body Font:** Mulish (light humanist sans, airy)
- **Loaded via:** `next/font/google` (self-hosted, no layout shift), NOT the CSS `@import` below
- **Distinct from siblings:** ✓ not Playfair+Inter, ✓ not Calistoga+Karla, ✓ not Kayon's pairing

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #A16207;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #171717;
  border: 2px solid #171717;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #171717;
  outline: none;
  box-shadow: 0 0 0 3px #17171720;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Liquid Glass

**Keywords:** Flowing glass, morphing, smooth transitions, fluid effects, translucent, animated blur, iridescent, chromatic aberration

**Best For:** Premium SaaS, high-end e-commerce, creative platforms, branding experiences, luxury portfolios

**Key Effects:** Morphing elements (SVG/CSS), fluid animations (400-600ms curves), dynamic blur (backdrop-filter), color transitions

### Page Pattern

**Pattern Name:** Minimal Single Column

- **Conversion Strategy:** Single CTA focus. Large typography. Lots of whitespace. No nav clutter. Mobile-first.
- **CTA Placement:** Center, large CTA button
- **Section Order:** 1. Hero headline, 2. Short description, 3. Benefit bullets (3 max), 4. CTA, 5. Footer

---

## Anti-Patterns (Do NOT Use)

- ❌ Vibrant & Block-based
- ❌ Playful colors

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
