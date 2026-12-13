import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

async function copyText(text) {
  // preferred path
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the legacy path (permissions, insecure context, iframe)
  }

  // legacy fallback
  try {
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.top = '-9999px'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    field.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    document.body.removeChild(field)
    return ok
  } catch {
    return false
  }
}

export default function ContactModal({ open, onClose }) {
  const { email } = profile.contact
  const [localPart, domain] = email.split('@')
  const [copyState, setCopyState] = useState('idle')
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setCopyState('idle')
  }, [open])

  const copyAddress = async () => {
    const ok = await copyText(email)
    setCopyState(ok ? 'copied' : 'failed')
    setTimeout(() => setCopyState('idle'), 2200)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-5 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          {/* blurred backdrop */}
          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/55 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="relative w-full max-w-[420px] rounded-[26px] bg-paper p-7 text-ink shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)] sm:p-9"
          >
            <p
              id="contact-modal-title"
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55"
            >
              Direct line
            </p>

            <p className="mt-4 font-display text-[clamp(24px,6vw,34px)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
              <span className="block">{localPart}</span>
              <span className="block break-all">@{domain}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={copyAddress}
                autoFocus
                aria-live="polite"
                className="rounded-full bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-opacity duration-300 hover:opacity-80"
              >
                {copyState === 'copied'
                  ? 'Copied ✓'
                  : copyState === 'failed'
                    ? 'Press Ctrl+C'
                    : 'Copy address'}
              </button>

              <a
                href={`mailto:${email}`}
                className="rounded-full border border-ink/25 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-ink/5"
              >
                Open mail app
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70 underline underline-offset-4 transition-colors hover:text-ink"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
