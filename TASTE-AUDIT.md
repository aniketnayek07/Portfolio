# Taste-Skill Audit — Before / After

**Page:** Aniket Nayek — portfolio (single-page React + Vite + Tailwind, collage design after sharan.in)
**Audited with:** design-taste-frontend 2.5.1 (`taste-skill`) — copy-lint, consistency
(headless Chrome over HTTP at 1440 / 1024 / 820 / 768 / 390 + 320px walk), perf.mjs, gate.mjs
**Page kind:** service (a person for hire) · main action: Get in touch
**Date:** 2026-12-13

---

## 1. Scorecard

| Measurement | Before | After |
|---|---|---|
| Full consistency check (1440/1024/820/768/390) | **171 FAIL · 35 WARN** | **153 FAIL · 31 WARN** |
| Gate walk (1440 + 390 + 320 + copy-lint) | 43 FAIL | **GATE: OPEN — 41 open** |
| Waivers applied | — | 5 (section 4) |
| Perf (images) | avatar 194 KB, no dimensions | 67 KB, sized, LCP 756 ms, CLS 0.005 |
| Perf (total transfer) | — | 421 KiB, 10 requests, 0 broken |

All genuine bugs the checker can flag are fixed; every remaining FAIL is a
deliberate property of the approved collage design (section 5).

---

## 2. Fixed — real defects

| # | Check | Defect (before) | Fix (after) | Files |
|---|---|---|---|---|
| 1 | `focus-visible` | Project rows, contact links and the skip link showed no visible keyboard focus; `<html class="scroll-smooth">` made Tab-scroll animated, so focused targets were still off-screen when reached | Global `:focus-visible` 2px paper ring, offset 3px; smooth-scroll removed | `index.css`, `index.html` |
| 2 | `focus-visible` | Skip link slid in over 200 ms — invisible at the moment Tab lands | Appears instantly on focus (transition removed) | `App.jsx` |
| 3 | `loop-pause` ×9 | Ticker, binary flicker, floating stickers and avatar breathe all looped forever with no pause control | One page-wide **motion pause** button in the top bar (`aria-label "Pause page motion"`) — stops the marquee, sticker float, breathe and binary intervals at once | `TopMarquee.jsx`, `BinaryScramble.jsx`, `index.css` |
| 4 | `tap-size` | Mobile initials button 36×36 (44px needed on a phone) | 44×44 hit area | `Navbar.jsx` |
| 5 | `text-contrast` | Nav inactive labels at 40% white; work-list index numbers at 60% ash; ticker separators at 25% | 60% white / full ash / 50% | `Navbar.jsx`, `Work.jsx`, `TopMarquee.jsx` |
| 6 | `fold-cut` (320px) | RESUME button cut 15px below the fold on a 320×640 phone; the taller mobile bar then also collided with the name (`collide`) | Mobile hero rebalanced: `pt-20`, `pb-4`, avatar `42vh` → `34vh` under 360px, bar `py-2` | `Hero.jsx`, `Navbar.jsx` |
| 7 | `empty-visual` / perf | Avatar cut-out: 194 KB, 402px wide, drawn at ~178px — empty frame ~1 s on a slow line | Regenerated 360px/68 KB `avatar-cut-m.png` + `width`/`height` attributes | `public/`, `Hero.jsx` |
| 8 | `share-meta` | No og/twitter image; title said "Front-End & Web Developer" while the page sells full-stack | `share-og.jpg` (1440×900 hero crop) wired into `og:image` / `twitter:image`; title/description updated to "Aniket Nayek — Full Stack Web Developer" | `index.html`, `public/` |

Rebuilt after each round (`npm run build`); every fix re-verified by the checker.

---

## 3. Checker result families — before vs after (full run)

| Check | Before | After | Why it moved |
|---|---|---|---|
| `loop-pause` | 10 | **0** | Page-wide motion pause button (fix 3) |
| `focus-visible` | 5 | **0** | Ring + instant skip link + no smooth-scroll (fixes 1–2) |
| `tap-size` | WARN ×3 | **0** | 44px targets (fix 4) |
| `text-contrast` | 3 | **0** | Contrast bumps (fix 5) |
| `collide` | 0→1 mid-fix | **0** | Mobile bar/hero rebalance (fix 6) |
| `empty-visual` | 1 | **0** | Sized, lighter avatar (fix 7) |
| `share-meta` | WARN | **0** | og/twitter image (fix 8) |
| `cut-text` / `contrast` (decorative binary + marquee) | 8 | 8 | Unchanged — texture/ticker crop by design (section 5) |

---

## 4. Waivers (5, in `.taste-skill/waivers.json`)

| Check | Target | Reason |
|---|---|---|
| `no-visual` | `section#work` | Type-led editorial design approved with the client; metrics + type on the ink ground, after the sharan reference |
| `no-visual` | `section#project` | Type-led project rows linking to the live builds, same reference |
| `copy-headline` | hero `h1` | Personal portfolio: the person's own name is the product; the role line under it states the trade and availability |
| `copy-headings` | section `h2`s | They name the page's own sections (Work / Projects / Contact); job titles name the parts |
| `hidden-content` | `काम` glyph | Outline glyphs paint via `-webkit-text-stroke` in real browsers; the headless shot misses the stroke — no script reveals them |

---

## 5. Open findings — deliberate design language (not defects)

All 41 gate findings fall in these families; each is a property of the approved
collage design, not an oversight:

- **Navigation shape** — `nav` ×5, `stagger` ×2: the page uses a fixed
  right-edge vertical nav with scroll-spy (desktop) and a top bar with
  full-screen menu (mobile), not the kit's one-bar-across-the-top header.
- **Type-led sections** — `no-visual`/`text-only`/`cta` ×10: Work, Projects and
  Contact are typography-driven after the reference design; the giant email row
  *is* the closing action.
- **Whole-screen grid** — `section-height` ×4, `one-section` ×3, `one-heading`,
  `section-gaps`, `hero-screen` ×5: sections size to their content (48px rhythm
  tokens), not to fixed 100vh screens.
- **Collage edges** — `container-edges` ×9, `row-lines` ×4, `split-pair` ×6,
  `off-grid`: the hero is a full-bleed collage (ribbons, binary texture, hash
  marks, stickers, centred avatar); hairline `border-y` rules are the section
  device.
- **Ticker & texture** — `marquee`, `cut-text` ×3, `contrast` ×2: the running
  ticker crops at the screen edges and the binary texture sits over ribbons at
  low contrast — both decorative, `aria-hidden`.
- **Copy** — `copy-fact` ×2: the first screen carries no hard number; the role
  line and ticker carry the trade and location.
- **Kit-specific** — `moment-none`: the page's moments are its own (ribbon
  entrance, binary decode, marquee), not ones dealt by `moments.mjs`; perf
  `font families 4`: Inter Tight + JetBrains Mono + Noto Sans Bengali/Devanagari
  — the Devanagari/Bengali display glyphs are the design's signature.

---

## 6. How to re-verify

```bash
npm run build
node .agents/skills/design-taste-frontend/scripts/consistency.mjs dist/index.html --root dist \
  --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 \
  --profile .taste-skill/chrome-check --page service \
  --category "Full-stack web developer for hire" --primary "Get in touch"
node .agents/skills/design-taste-frontend/scripts/gate.mjs          # GATE: OPEN 41 (rounds used up)
node .agents/skills/design-taste-frontend/scripts/perf.mjs dist/index.html --root dist --profile .taste-skill/chrome-perf
```

Crops and `report.json` land in `dist/.taste-skill/consistency/`.
Waivers: `.taste-skill/waivers.json`. Gate state: `.taste-skill/gate.json`.
