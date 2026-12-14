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
              {/* binary */}
              <BinaryScramble className="pointer-events-none absolute left-0 top-[min(54%,calc(100%-18rem))] z-20 hidden select-none font-mono text-[clamp(10px,1.62vw,23px)] leading-[1.55] tracking-[0.32em] text-paper sm:block" />

              {/* floating icon stickers */}
              <Sticker
                icon={Sparkles}
                tone="ink"
                rot={-10}
                className="right-[4%] top-[16%]"
                size={52}
                dur={5.6}
                delay={0.6}
              />
              <Sticker
                icon={Terminal}
                tone="paper"
                rot={8}
                className="bottom-[14%] left-[38%]"
                size={48}
                dur={6.4}
                delay={2.2}
              />

              {/* first-name glyph: Bengali ⇄ Devanagari, quiet fade swap */}
              <motion.div
                variants={fade}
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

              {/* page label */}
              <motion.div
                variants={fade}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute left-[55%] top-[9.5%] z-20 font-cjk text-[clamp(18px,5.8vw,84px)] font-bold tracking-[0.02em] text-paper"
              >
                {profile.glyphs.page}
              </motion.div>

              {/* name */}
              <motion.h1
                variants={fade}
                initial={reduce ? false : 'hidden'}
                animate="show"
                className="absolute left-0 top-[22%] z-30 whitespace-nowrap font-display text-[min(12.3vw,11.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.05em] text-paper"
              >
                {profile.firstName} {profile.lastName}
              </motion.h1>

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
