import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts a stat up from zero the first time it scrolls into view.
 * "10K+" grows as 0K+ … 10K+, "98%" as 0% … 98%, and so on.
 * The final value stays in the DOM for screen readers; the animation is
 * aria-hidden. Reduced motion shows the final value at once.
 */
export default function CountUp({ value, duration = 1.7, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12% 0px -12% 0px' })
  const reduce = useReducedMotion()

  const match = /^(\d+)(.*)$/.exec(String(value))
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!match) return undefined
    if (reduce) {
      setCurrent(target)
      return undefined
    }
    if (!inView) return undefined

    let raf
    const start = performance.now()
    const easeOut = (t) => 1 - Math.pow(1 - t, 3)
    const step = (now) => {
      const progress = Math.min(1, (now - start) / (duration * 1000))
      setCurrent(Math.round(easeOut(progress) * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target, duration])

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">
        {current}
        {suffix}
      </span>
    </span>
  )
}
