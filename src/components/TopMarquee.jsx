import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

const ITEMS = [
  'Full Stack',
  'Web Developer',
  'React',
  'Node',
  'Python',
  'Freelancer',
  'Open to Work',
  'New Delhi, India',
]
const TRIPLED = Array.from({ length: 3 }).flatMap(() => ITEMS)

function Row({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TRIPLED.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex items-center whitespace-nowrap pr-5 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/70"
        >
          {item}
          <span className="pl-5 text-paper/50">·</span>
        </span>
      ))}
    </div>
  )
}

/**
 * One control for every decorative loop on the page: the ticker, the floating
 * stickers, the avatar breathe and the binary flicker. Everything moving past
 * 5 s answers it.
 */
export default function TopMarquee() {
  const [paused, setPaused] = useState(false)

  const toggle = () => {
    setPaused((value) => {
      const next = !value
      document.documentElement.classList.toggle('motion-paused', next)
      window.dispatchEvent(new CustomEvent('pagemotion', { detail: { paused: next } }))
      return next
    })
  }

  return (
    <div className="marquee-wrap intro-marquee relative z-40 h-9 border-b border-paper/15 bg-ink">
      <div className="h-full overflow-hidden">
        <div
          className="marquee-track flex h-full w-max items-center"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
        >
          <Row />
          <Row hidden />
        </div>
      </div>

      {/* pause every decorative loop: ticker, stickers, breathe, binary */}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        aria-label={paused ? 'Play page motion' : 'Pause page motion'}
        title={paused ? 'Play page motion' : 'Pause page motion'}
        className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-ash transition-colors duration-200 hover:text-paper"
      >
        {paused ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M7 4.5v15l13-7.5-13-7.5Z" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M6 4h4v16H6V4Zm8 0h4v16h-4V4Z" />
          </svg>
        )}
      </button>
    </div>
  )
}
