# Contrast on the school-level maths pages

Pages covered: the maths hub (`/math`, grade tabs and chapter cards) and each chapter page
(`/math/:grade/:chapter`, level cards). All styles are in `Front/client/src/pages/Math.css`.

## What changed

The light grey caption text on blue-grey cards (e.g. "4 short tests" under a chapter title) was
2.86:1, well below WCAG AA (4.5:1 for normal text). We fixed it by **darkening the text and
lightening the card background**. Font sizes are unchanged. Every colour is a CSS variable on
`.mathx`, so the fix applies everywhere these classes are used:

| Token | Before | After | Used for |
|---|---|---|---|
| `--mx-card-bg` | `#dce6ee` | `#eaf0f5` | chapter and level card background |
| `--mx-card-muted` *(new)* | `#7b8a83` | `#4b5d6b` | small captions on cards (counts, "Level 2", "Open", later-level text) |
| `--mx-card-text-ink` | `#4e6f88` | `#3f5f77` | card kicker, icons, "Up next" chip, Start button |
| `--mx-muted` | `#7b8a83` | `#55655e` | captions on the page canvas, toolbar labels, placeholder |
| `--mx-body` | `#4a5b53` | `#3e4e47` | body text |
| `--mx-amber` | `#b4741a` | `#8a5510` | "Timed" chip |
| `--mx-on-dark-muted` *(new)* | white 60–62% | white 78% | hero breadcrumbs and stat captions |
| `--mx-on-dark-body` *(new)* | white 76% | white 86% | hero paragraph |

The "Up next" chip changed from white-on-light-blue to white-on-dark-blue.

## Before / after contrast ratios

Computed with the WCAG 2.x formula. Translucent colours are blended over their real background,
and the hero is measured against the lightest stop of its gradient (the worst case). Re-run with
`node Front/client/scripts/contrastCheck.mjs` (before) or `… after` after changing a token.

| Text / background | Before | After |
|---|---|---|
| Chapter card · "4 short tests" caption (12px) | 2.86:1 ❌ | 5.94:1 ✅ |
| Chapter card · grade after kicker (11px caps) | 2.86:1 ❌ | 5.94:1 ✅ |
| Chapter card · "Chapter 04" kicker (11px caps) | 4.20:1 ❌ | 5.87:1 ✅ |
| Chapter card · title (17px bold) | 14.44:1 ✅ | 15.91:1 ✅ |
| Chapter card · description (14px) | 5.70:1 ✅ | 7.66:1 ✅ |
| Chapter card · "Read more" (13px) | 5.16:1 ✅ | 5.69:1 ✅ |
| Chapter card · completed caption (green, 12px) | 5.16:1 ✅ | 5.69:1 ✅ |
| Level card · "Level 2" label (10.5px caps) | 2.86:1 ❌ | 5.94:1 ✅ |
| Level card · "Open / Redo" (12px) | 2.86:1 ❌ | 5.94:1 ✅ |
| Level card (later) · description (12.8px) | 2.86:1 ❌ | 5.94:1 ✅ |
| Level card · description (12.8px) | 5.70:1 ✅ | 7.66:1 ✅ |
| Level card · "Up next" chip (10.5px) | 2.72:1 ❌ | 6.74:1 ✅ |
| Level card · "Timed" chip (10.5px) | 3.53:1 ❌ | 5.68:1 ✅ |
| Level card · "Practice" chip (10.5px) | 6.10:1 ✅ | 6.10:1 ✅ |
| Level card · "Done" chip (10.5px) | 5.55:1 ✅ | 5.55:1 ✅ |
| Level card · Start button (12.8px) | 5.31:1 ✅ | 6.74:1 ✅ |
| Level card (up next, white) · "Level 2" label | 3.62:1 ❌ | 6.82:1 ✅ |
| Note under levels (12.5px) | 6.58:1 ✅ | 8.34:1 ✅ |
| Grade header · "N chapters" (13.6px) | 3.41:1 ❌ | 5.81:1 ✅ |
| Toolbar · "Grade" label (11.5px caps) | 3.59:1 ❌ | 6.11:1 ✅ |
| Toolbar · grade tab text (13.6px) | 7.21:1 ✅ | 8.80:1 ✅ |
| Toolbar · tab count badge (11px) | 3.25:1 ❌ | 5.54:1 ✅ |
| Toolbar · search placeholder (14.8px) | 3.41:1 ❌ | 5.81:1 ✅ |
| How it works · "Level 1" label (10.9px caps) | 3.41:1 ❌ | 5.81:1 ✅ |
| How it works · step text (12.5px) | 6.80:1 ✅ | 8.30:1 ✅ |
| Hero · breadcrumbs (13px) | 4.71:1 ✅ | 6.46:1 ✅ |
| Hero · paragraph (16–17px) | 6.20:1 ✅ | 7.42:1 ✅ |
| Hero · stat captions (11.5px caps) | 4.05:1 ❌ | 5.66:1 ✅ |
| Start-here button | 6.53:1 ✅ | 6.53:1 ✅ |

**Before: 15 of 29 pairs failed AA. After: all 29 pass**, and every small-text pair has at least
5.5:1, leaving headroom for dim or low-quality phone screens.

## Small screens and dim screens

![Before and after at 360px, normal and simulated dim screen](img/contrast-compare-360.png)

The cards were rendered at a true 360px viewport (each variant in a 360px iframe, headless Edge).
The page is exactly 360px wide, so nothing overflows sideways. The "dim screen" columns apply
`filter: brightness(.62) contrast(.78)` as a rough stand-in for a low-brightness, low-quality
phone panel. The old captions and chips wash out; the new ones stay readable.

**Still worth doing by hand:** check on one or two real low-end Android phones at low brightness
in daylight. A CSS filter is only an approximation.
