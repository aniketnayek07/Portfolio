import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Quiet swap between display glyphs: a true crossfade — the old word dissolves
 * out while the next fades in, no blank frame, no typing, no caret. Width is
 * held by the longest word so nothing shifts. Stops while the page motion
 * pause is on; reduced motion shows the first word statically.
 */
export default function GlyphSwap({ words, interval = 3400, className = '' }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)

  const longest = useMemo(
    () => words.reduce((a, b) => (b.length > a.length ? b : a), ''),
    [words],
  )

  useEffect(() => {
    if (reduce || words.length < 2) return undefined
    const id = setInterval(() => {
      if (document.documentElement.classList.contains('motion-paused')) return
      setIndex((i) => (i + 1) % words.length)
    }, interval)
    return () => clearInterval(id)
  }, [reduce, words, interval])

  if (reduce) {
    return <span className={className} aria-hidden="true">{words[0]}</span>
  }

  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      {/* invisible sizer holds the widest word, so the line never jumps */}
      <span className="invisible block whitespace-nowrap">{longest}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          initial={{ opacity: 0, y: '0.1em' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-0.08em' }}
          transition={{ duration: 0.42, ease: EASE }}
          className="absolute inset-0 block whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
