import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const PRESS_MS = 320

/**
 * Anchor that answers a touch the way the desktop rows answer a cursor:
 * pressing sets data-pressed (the full hover choreography, driven by
 * group-data-[pressed=true] variants), waits one beat so the motion can be
 * seen, then follows the link. Mouse and keyboard keep native behaviour.
 */
export default function PressableLink({
  href,
  target,
  rel,
  download,
  className = '',
  children,
  ...props
}) {
  const reduce = useReducedMotion()
  const [pressed, setPressed] = useState(false)
  const pointerType = useRef('mouse')
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const follow = useCallback(() => {
    if (download !== undefined) {
      const a = document.createElement('a')
      a.href = href
      a.download = ''
      document.body.appendChild(a)
      a.click()
      a.remove()
    } else if (target === '_blank') {
      window.open(href, '_blank', 'noopener')
    } else {
      window.location.href = href
    }
  }, [href, target, download])

  const handlePointerDown = (event) => {
    pointerType.current = event.pointerType || 'mouse'
    if (pointerType.current === 'touch') setPressed(true)
  }

  const handlePointerEnd = () => {
    if (pointerType.current === 'touch') setPressed(false)
  }

  const handleClick = (event) => {
    // keyboard activation (detail 0) and modified clicks navigate natively
    if (event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (pointerType.current !== 'touch' || reduce) return
    event.preventDefault()
    setPressed(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setPressed(false)
      follow()
    }, PRESS_MS)
  }

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      download={download}
      {...props}
      data-pressed={pressed || undefined}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
      onClick={handleClick}
      className={className}
    >
      {children}
    </motion.a>
  )
}
