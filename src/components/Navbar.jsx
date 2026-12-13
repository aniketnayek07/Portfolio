import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]
const initials = `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const sections = profile.nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* desktop — vertical nav on the right edge, below the ticker */}
      <nav className="fixed right-[3.2%] top-[52px] z-50 hidden flex-col items-end gap-2.5 mix-blend-difference md:flex">
        {profile.nav.map((item) => {
          const isActive = active === item.href.slice(1)
          return (
            <a
              key={item.label}
              href={item.href}
              aria-current={isActive ? 'true' : undefined}
              className={`group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                isActive ? 'text-paper' : 'text-paper/60 hover:text-paper'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px bg-paper transition-all duration-300 ${
                  isActive ? 'w-4 opacity-100' : 'w-0 opacity-0'
                }`}
              />
              {item.label}
            </a>
          )
        })}
      </nav>

      {/* mobile — top bar */}
      <div
        className={`fixed inset-x-0 z-50 flex items-center justify-between px-5 py-2 transition-all duration-300 md:hidden ${
          scrolled
            ? 'top-0 border-b border-paper/10 bg-ink/90 backdrop-blur-md'
            : 'top-9 bg-transparent'
        }`}
      >
        <a
          href="#home"
          aria-label={`${profile.firstName} ${profile.lastName} — home`}
          className="grid h-11 w-11 place-items-center rounded-full border border-paper/35 font-mono text-[10px] tracking-[0.06em] text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
        >
          {initials}
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="relative grid h-11 w-11 place-items-center"
        >
          <span className="sr-only">Menu</span>
          <span
            className={`absolute h-px w-7 bg-paper transition-transform duration-300 ${
              open ? 'rotate-45' : '-translate-y-1'
            }`}
          />
          <span
            className={`absolute h-px w-7 bg-paper transition-transform duration-300 ${
              open ? '-rotate-45' : 'translate-y-1'
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-40 bg-ink md:hidden"
          >
            <nav className="flex h-full flex-col justify-center px-6">
              {profile.nav.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.5, ease: EASE }}
                  className="flex items-baseline gap-4 border-b border-paper/10 py-5"
                >
                  <span className="font-mono text-[9px] tracking-[0.2em] text-ash">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[28px] font-semibold uppercase tracking-tight text-paper">
                    {item.label}
                  </span>
                  <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
                    {item.en}
                  </span>
                </motion.a>
              ))}

              <a
                href={`mailto:${profile.email}`}
                className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70"
              >
                {profile.email}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
