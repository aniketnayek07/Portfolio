# Portfolio — Hero

Monochrome editorial hero, built from the *Tony Swan — Web Developer Portfolio*
reference (Dimas Rahmat / Emura): cropped oversized type, Devanagari display
glyphs, a framed portrait, paper-ribbon shapes and a binary texture on black.

**Stack:** React 19 · Vite 8 · Tailwind CSS 4 · Framer Motion

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## The composition

| Layer | Content |
|---|---|
| `अनिकेत` | first name, top-left, bleeds off the left edge |
| Name | `ANIKET NAYEK`, `Inter Tight` 700, cropped by the right edge |
| `कोडर` | "coder", above the name's right end |
| Portrait | thin light frame, overlaps the name's baseline |
| `नायक` | surname, bottom-left, over the portrait |
| Binary | `0/1` column, left margin |
| Ribbons | SVG paper bands, `mix-blend-difference`, full bleed |
| Nav | `Home / Work / Project / Contact`, right edge |

## Palette and type

Taken from the shot's own palette:

```css
--color-ink:   #060606;  /* ground   */
--color-paper: #e8e8e7;  /* type     */
--color-ash:   #a7a9aa;  /* muted    */
--color-umber: #5e4c47;  /* warm earth accents, for later sections */
--color-tan:   #a68877;
--color-clay:  #946b59;
```

`Inter Tight` for display, `Noto Sans Devanagari` for the glyphs, `JetBrains
Mono` for the binary and the nav.

## Sections (single page)

| Anchor | Section |
|---|---|
| `#home` | Hero — collage, portrait, display glyphs |
| `#work` | Work — headline stats, three roles from the résumé |
| `#project` | Projects — EventPulse, Blood Management |
| `#contact` | Contact — email, GitHub, LinkedIn, résumé download, footer |

Sections are separated by a hairline rule plus a step in ground tone
(`#060606` → `#0a0a0a`), and the nav tracks the section in view with a dash.

The résumé served by the Contact section lives at `public/aniket-nayek-resume.pdf`.

Everything the page prints comes from `src/data/profile.js`.

## Make it yours

1. **`src/data/profile.js`** — name, role, the three glyphs, nav labels.
2. **`public/avatar-cut.png`** — the portrait, with its backdrop removed so the
   figure sits straight on the page. `avatar.jpg` is the untouched source and
   doubles as the fallback. The `.avatar-rim` filter adds a light 1px edge so the
   black jacket still reads on black.
3. **`src/index.css`** — the `@theme` block holds every colour and font token.
4. **`src/components/Ribbons.jsx`** — the ribbon geometry.

## Still to build

`#work`, `#project`, `#contact` — the nav points at them.

