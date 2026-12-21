# Threadline — brand assets

## The idea behind the mark

**Two evidence threads converge into one verified record.**

- The **blue thread** and **teal thread** are the streams of context that normally
  live apart — requirements and implementation on one side, verification and risk
  on the other. Small beads along them mark the links in the chain.
- They flow into a single **amber seal with a check** — the *decision of record*:
  authoritative, dated, and verified.
- The shape is deliberately a continuous, unbroken path: the thread from
  requirement to approval is never lost.

The palette matches the product UI: deep navy `#0B1220`, blue `#5E7BFF`, violet
`#8E7CFF`, teal `#12B8A6`, mint `#3FD9C4`, and amber `#F5C451` for the record.

## Files

| File | Use |
|---|---|
| `logo-mark.svg` / `logo-mark.png` (1024²) | App icon, favicon, social avatar |
| `logo-primary.svg` / `logo-primary.png` (2040×800) | Horizontal lockup on **light** backgrounds |
| `logo-primary-dark.svg` / `logo-primary-dark.png` | Horizontal lockup on **dark** backgrounds |
| `logo-stacked.svg` / `logo-stacked.png` (1600×1080) | Square/vertical contexts, **light** |
| `logo-stacked-dark.svg` / `logo-stacked-dark.png` | Square/vertical contexts, **dark** |
| `logo-preview.png` | Contact sheet of all variants and small sizes |
| `logo-3x2.png` (3000×2000) | Presentable 3:2 logo lockup for project pages, submissions and social use |
| `youtube-thumbnail.png` (1280×720) | YouTube video thumbnail — "Audit-ready in 2 minutes" |
| `marketplace-logo-144.png` (144²) | Atlassian Marketplace app logo |

The app icon shipped with the Forge app lives at
`static/threadline/assets/threadline.svg` (64×64 version of the mark).

## Typography

Wordmark: **Avenir Next Bold** (fallback Helvetica Neue / Arial), tight tracking.
Tagline: **Avenir Next Demi Bold**, uppercase, wide tracking, muted slate.

## Usage

- Use the light lockup on white/light surfaces and the dark lockup on navy/dark.
- Keep clear space around the lockup equal to at least half the mark's height.
- Don't stretch, rotate, recolor the mark, or place the light lockup on a dark
  background (and vice versa).
- Minimum mark size: 24 px. Below that, use the mark alone.

## Re-render the PNGs

```bash
node scripts/render-brand.mjs
```
