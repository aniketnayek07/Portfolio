/**
 * Paper ribbons, full bleed and fixed. The lower bands are kept faint so the
 * bottom of the hero stays quiet.
 */
const BANDS = [
  // top-left wedge, crossing the first-name glyph
  { points: '0,260 0,110 460,0 580,0', opacity: 0.75, delay: 1.25 },
  // thin rules above the main band — kept quiet where they cross कोडर and the nav
  { points: '0,240 1440,126 1440,135 0,249', opacity: 0.28, delay: 1.31 },
  { points: '0,266 1440,152 1440,157 0,271', opacity: 0.18, delay: 1.36 },
  // main upper band
  { points: '0,470 1440,332 1440,420 0,558', opacity: 0.8, delay: 1.41 },
  // long rule through the middle
  { points: '0,610 1440,472 1440,477 0,615', opacity: 0.28, delay: 1.46 },
  // lower band
  { points: '0,697 1440,495 1440,575 0,777', opacity: 0.26, delay: 1.51 },
]

export default function Ribbons() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-[25] h-full w-full mix-blend-difference"
    >
      {BANDS.map((band) => (
        <polygon
          key={band.points}
          points={band.points}
          fill="#e8e8e7"
          opacity={band.opacity}
          className="ribbon"
          style={{ animationDelay: `${band.delay}s` }}
        />
      ))}
    </svg>
  )
}
