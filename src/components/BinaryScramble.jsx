import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const ROWS = [
  '1 0 1 1 0 1 0 1',
  '1 1 0 0 0 1 0',
  '1 0 1 1 0 0',
  '0 0 1 1 0 1 0',
  '1 0 1 0',
  '0 1 0 1 1',
  '1 0 1',
  '1',
]

const TICK = 85 // ms per flicker frame while decoding
const START = 1200 // delay before the first digit settles
const STEP = 32 // cascade step per digit
const LIVE_EVERY = 1400 // ms between live glitches once decoded
const LIVE_FOR = 260 // how long a glitched digit stays flipped

/**
 * Binary column: decodes on load, then keeps ticking — one random digit flips
 * for a beat every couple of seconds so the hero never sits still.
 */
export default function BinaryScramble({
  className = '',
  rows: source = ROWS,
  glitchEvery = LIVE_EVERY,
}) {
  const reduce = useReducedMotion()
  const [frame, setFrame] = useState(0)
  const [glitch, setGlitch] = useState(-1)

  const { rows, schedule, end, total } = useMemo(() => {
    let order = 0
    const rows = source.map((row) => row.split(''))
    const schedule = rows.map((row) =>
      row.map((char) => {
        if (char === ' ') return 0
        const at = START + order * STEP
        order += 1
        return at
      }),
    )
    return { rows, schedule, end: START + order * STEP + 450, total: order }
  }, [source])

  // decode
  useEffect(() => {
    if (reduce) return undefined

    const paused = () => document.documentElement.classList.contains('motion-paused')
    const ticker = setInterval(() => {
      if (!paused()) setFrame((value) => value + 1)
    }, TICK)
    const stop = setTimeout(() => clearInterval(ticker), end + 100)

    return () => {
      clearInterval(ticker)
      clearTimeout(stop)
    }
  }, [reduce, end])

  // live ticking after the decode
  useEffect(() => {
    if (reduce) return undefined

    let clear
    const id = setInterval(() => {
      if (document.documentElement.classList.contains('motion-paused')) return
      setGlitch(Math.floor(Math.random() * total))
      clear = setTimeout(() => setGlitch(-1), LIVE_FOR)
    }, glitchEvery)

    return () => {
      clearInterval(id)
      clearTimeout(clear)
    }
  }, [reduce, total, glitchEvery])

  const elapsed = frame * TICK
  let digit = -1

  return (
    <div className={className} aria-hidden="true">
      {rows.map((row, r) => (
        <p key={r} className="whitespace-pre">
          {row.map((char, c) => {
            if (char === ' ') return ' '
            digit += 1
            const settled = reduce || elapsed >= schedule[r][c]
            const flipped = digit === glitch
            const show = flipped ? (char === '1' ? '0' : '1') : settled ? char : Math.random() < 0.5 ? '0' : '1'
            return (
              <span key={c} className={flipped ? 'text-paper' : undefined}>
                {show}
              </span>
            )
          })}
        </p>
      ))}
    </div>
  )
}
