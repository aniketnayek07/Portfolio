import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'
import Ribbons from './Ribbons'
import BinaryScramble from './BinaryScramble'
import ContactModal from './ContactModal'
import Sticker from './Sticker'
import GlyphSwap from './GlyphSwap'
import { Sparkles, Terminal } from 'lucide-react'
const EASE = [0.16, 1, 0.3, 1]

const HASHES = [
  { left: '34%', top: '1.8%', dur: 9 },
  { left: '41.5%', top: '8.2%', dur: 7.5 },
  { left: '49%', top: '14.5%', dur: 11 },
]

const MOBILE_ROWS = [
  '1 0 1 1 0 1',
  '1 1 0 0 0 1',
  '1 0 1 1 0 0',
  '0 0 1 1 0 1',
  '1 0 1 0 1',
  '0 1 0 1 1',
  '1 0 1',
  '0 1 0',
  '1 0',
  '1',
]
const MOBILE_BINARY = Array.from({ length: 2 }).flatMap(() => MOBILE_ROWS)

const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE } },
}

const fadeSoft = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.3, ease: EASE } },
}

const dropIn = {
  hidden: { opacity: 0, y: -34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const riseIn = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const nameParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
}

const reveal = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <section
        id="home"
        className="relative isolate min-h-[calc(100svh-36px)] overflow-hidden bg-ink"
      >
        <Ribbons />

        {/* ---------------- mobile ---------------- */}
        <div className="relative z-30 mx-auto flex min-h-[calc(100svh-36px)] w-full max-w-[560px] flex-col px-5 pb-4 pt-20 lg:hidden">
          {/* binary texture behind the lower half, under the buttons */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 bottom-0 top-[44%] select-none overflow-hidden opacity-45"
          >
            <BinaryScramble
              rows={MOBILE_BINARY}
              glitchEvery={480}
              className="font-mono text-[11px] leading-[2.1] tracking-[0.3em] text-paper"
            />
          </div>

          {/* floating icon stickers in the background */}
          <Sticker
            icon={Sparkles}
            tone="ink"
            rot={-10}
            className="right-2 top-[34%]"
            size={44}
            dur={5.8}
            delay={0.6}
          />
          <Sticker
            icon={Terminal}
            tone="paper"
            rot={8}
            className="bottom-[26%] left-2"
            size={40}
            dur={6.6}
            delay={2.2}
          />

          <motion.h1
            variants={fade}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="font-display text-[clamp(64px,22vw,132px)] font-bold uppercase leading-[0.84] tracking-[-0.045em] text-paper"
          >
            <span className="block">{profile.firstName}</span>
            <span className="block">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            variants={fade}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="mt-5 mix-blend-difference font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-paper"
          >
            {profile.role}
            <br />
            {profile.tagline}
          </motion.p>

          {/* avatar fills the middle, over the binary texture */}
          <motion.div
            variants={fade}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="relative z-10 flex flex-1 items-center justify-center py-2"
          >
            <img
              src="/avatar-cut-m.png"
              alt={`${profile.firstName} ${profile.lastName}`}
              width="360"
              height="470"
              onError={(event) => {
                event.currentTarget.src = '/avatar.jpg'
              }}
              className="avatar-rim breathe h-full w-auto max-h-[42vh] max-[360px]:max-h-[34vh] object-contain"
            />
          </motion.div>

          <motion.div
            variants={fade}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="relative mt-auto flex flex-col gap-2.5"
          >
              <a
                href="/aniket-nayek-resume.pdf"
                download=""
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-paper/40 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper"
              >
                Resume
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" />
                </svg>
              </a>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-paper px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink"
              >
                Get in touch
                <span aria-hidden="true">↗</span>
              </button>
            </motion.div>
        </div>

        {/* ---------------- desktop ---------------- */}
        <div className="absolute inset-0 hidden px-5 pt-[44px] sm:px-8 lg:block lg:px-12">
          <div className="mx-auto h-full w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <div className="relative h-full w-full">
              {/* ghost initial behind the binary, cropped by the edge */}
              <motion.div
                variants={fadeSoft}
                initial={reduce ? false : 'hidden'}
                animate="show"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[1%] top-[44%] z-10 select-none font-display text-[26vw] font-bold leading-none tracking-[-0.05em] text-paper"
              >
                A
              </motion.div>

              {/* duotone halftone arc, the right-hand ornament */}
              <motion.div
                variants={fadeSoft}
                initial={reduce ? false : 'hidden'}
                animate="show"
                transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-[7%] top-[28%] z-10 w-[30vw] opacity-90"
              >
                <svg viewBox="0 0 100 100" className="h-auto w-full">
                  <defs>
                    <pattern id="halftone" width="5.4" height="5.4" patternUnits="userSpaceOnUse">
                      <circle cx="2.7" cy="2.7" r="1.25" fill="#e8e8e7" />
                    </pattern>
                  </defs>
                  <circle cx="76" cy="50" r="40" fill="url(#halftone)" opacity="0.42" />
                  <circle cx="76" cy="50" r="27" fill="none" stroke="#e8e8e7" strokeWidth="0.5" opacity="0.7" />
                  <line x1="30" y1="76" x2="100" y2="24" stroke="#e8e8e7" strokeWidth="0.5" opacity="0.65" />
                  <line x1="34" y1="92" x2="100" y2="52" stroke="#e8e8e7" strokeWidth="0.5" opacity="0.5" />
                </svg>
              </motion.div>

              {/* binary */}
              <BinaryScramble className="pointer-events-none absolute left-0 top-[min(52%,calc(100%-20rem))] z-20 hidden select-none mix-blend-difference font-mono text-[clamp(11px,1.85vw,26px)] font-medium leading-[1.55] tracking-[0.32em] text-paper sm:block" />

              {/* floating icon stickers */}
              <Sticker
                icon={Sparkles}
                tone="ink"
                rot={-10}
                className="right-[3%] top-[13%]"
                size={52}
                dur={5.6}
                delay={0.6}
              />
              <Sticker
                icon={Terminal}
                tone="paper"
                rot={8}
                className="bottom-[5%] left-[6%]"
                size={48}
                dur={6.4}
                delay={2.2}
              />

              {/* first-name glyph: Bengali ⇄ Devanagari, quiet fade swap */}
              <motion.div
                variants={dropIn}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute left-0 top-[3.4%] z-20 font-cjk text-[6.4vw] font-black leading-[1.06] tracking-[-0.01em] text-paper"
              >
                <GlyphSwap words={[profile.glyphs.city, profile.glyphs.cityAlt]} />
              </motion.div>

              {/* hash marks */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 hidden font-mono text-[clamp(16px,2.6vw,38px)] text-paper sm:block"
              >
                {HASHES.map((hash, index) => (
                  <span
                    key={hash.top}
                    className="float-slow absolute"
                    style={{
                      left: hash.left,
                      top: hash.top,
                      animationDelay: `${index * 1.4}s`,
                      animationDuration: `${hash.dur}s`,
                    }}
                  >
                    #
                  </span>
                ))}
              </div>

              {/* page label, overlapping the name's top edge */}
              <motion.div
                variants={riseIn}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute left-[55%] top-[16%] z-20 font-cjk text-[clamp(18px,5.8vw,84px)] font-bold tracking-[0.02em] text-paper"
              >
                {profile.glyphs.page}
              </motion.div>

              {/* name, revealed word by word on one line */}
              <motion.h1
                initial={reduce ? false : 'hidden'}
                animate="show"
                variants={nameParent}
                className="absolute left-0 top-[22%] z-30 whitespace-nowrap font-display text-[min(12.3vw,11.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.05em] text-paper"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <motion.span variants={reveal} className="inline-block">
                    {profile.firstName}
                  </motion.span>
                  <motion.span variants={reveal} className="inline-block">
                    &nbsp;{profile.lastName}
                  </motion.span>
                </span>
              </motion.h1>

              {/* framed portrait, centred over the lower band */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 90, scale: 0.96 }}
                animate={reduce ? {} : { opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 85, damping: 16, delay: 0.55 }}
                className="absolute left-[40%] top-[46%] z-10 w-[24vw]"
              >
                <div className="bg-paper p-[clamp(6px,0.7vw,12px)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
                  <div className="border border-ink/15">
                    <img
                      src="/avatar-cut.png"
                      alt={`${profile.firstName} ${profile.lastName}`}
                      onError={(event) => {
                        event.currentTarget.src = '/avatar.jpg'
                      }}
                      className="breathe block h-[clamp(260px,44vh,460px)] w-full object-cover object-[50%_0%]"
                    />
                  </div>
                </div>
              </motion.div>

              {/* greeting stamp over the frame's bottom corner */}
              <motion.div
                initial={reduce ? false : { opacity: 0, scale: 1.3, rotate: -5 }}
                animate={reduce ? {} : { opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.85 }}
                className="pointer-events-none absolute -bottom-[2%] left-[27%] z-40 font-cjk text-[11vw] font-black leading-[0.95] tracking-[-0.01em] text-paper"
              >
                {profile.glyphs.hello}
              </motion.div>

              {/* role */}
              <motion.p
                variants={fade}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute left-0 top-[calc(22%+min(10.35vw,9.75rem)+1.25rem)] z-30 mix-blend-difference font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-paper"
              >
                {profile.role} · {profile.tagline}
              </motion.p>

              {/* actions */}
              <motion.div
                variants={fade}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute right-0 top-[calc(22%+min(10.35vw,9.75rem)+2.25rem)] z-40 flex flex-wrap items-center justify-end gap-[clamp(8px,0.6vw,11px)] rounded-full border border-paper/15 bg-ink/80 p-[clamp(6px,0.45vw,9px)] shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
              >
                <a
                  href="/aniket-nayek-resume.pdf"
                  download=""
                  className="inline-flex items-center gap-[clamp(7px,0.55vw,10px)] rounded-full border border-paper/45 px-[clamp(16px,1.95vw,28px)] py-[clamp(11px,1.2vw,15px)] font-mono text-[clamp(10px,0.9vw,12.5px)] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:border-paper hover:bg-paper/10"
                >
                  Resume
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-[clamp(12px,1.15vw,16px)] w-[clamp(12px,1.15vw,16px)]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 19h14" />
                  </svg>
                </a>

                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex items-center gap-[clamp(7px,0.55vw,10px)] rounded-full bg-paper px-[clamp(16px,1.95vw,28px)] py-[clamp(11px,1.2vw,15px)] font-mono text-[clamp(10px,0.9vw,12.5px)] uppercase tracking-[0.16em] text-ink transition-opacity duration-300 hover:opacity-85"
                >
                  Get in touch
                  <span aria-hidden="true" className="text-[clamp(11px,1vw,14px)]">↗</span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}
