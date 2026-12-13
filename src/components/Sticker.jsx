/**
 * Icon sticker, after sharansuri.in: a solid rounded badge with an icon
 * inside, tilted a few degrees and bobbing on its own float cycle.
 * Pure decoration: pointer-events none, aria-hidden, never interactive.
 *
 * tone: 'paper' (light badge / ink icon), 'ash' (mid badge / ink icon),
 * 'ink' (dark badge / paper icon)
 */
export default function Sticker({
  icon: Icon,
  className = '',
  tone = 'paper',
  size = 64,
  rot = 8,
  delay = 0,
  dur = 6,
}) {
  const tones = {
    paper: 'border-ink/70 bg-paper text-ink',
    ash: 'border-ink/70 bg-ash text-ink',
    ink: 'border-paper/25 bg-ink text-paper',
  }

  return (
    <div
      aria-hidden="true"
      className={`sticker-float pointer-events-none absolute z-10 flex select-none items-center justify-center border ${tones[tone]} ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.3),
        ['--sticker-rot']: `${rot}deg`,
        ['--float-delay']: `${delay}s`,
        ['--float-duration']: `${dur}s`,
      }}
    >
      <Icon style={{ width: size * 0.56, height: size * 0.56 }} strokeWidth={1.4} />
    </div>
  )
}
