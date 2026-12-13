import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile'
import Sticker from './Sticker'

export default function Contact() {
  const { email, location, links } = profile.contact

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-20 border-t border-paper/10 bg-ink py-12 sm:py-16 lg:py-20"
    >
      {/* floating icon stickers */}
      <Sticker
        icon={Mail}
        tone="paper"
        rot={-8}
        className="-z-10 right-[5%] top-36 hidden lg:flex"
        size={64}
        dur={6.2}
        delay={1.2}
      />
      <Sticker
        icon={Send}
        tone="ash"
        rot={9}
        className="-z-10 bottom-24 left-[3%] hidden lg:flex"
        size={48}
        dur={6.8}
        delay={3.1}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* section head */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-ash">
              <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              04 — Contact
            </p>
            <h2 className="mt-4 font-display text-[clamp(44px,9.6vw,138px)] font-bold uppercase leading-[0.8] tracking-[-0.05em] text-paper">
              Contact <span className="text-outline font-cjk tracking-normal">संपर्क</span>
            </h2>
          </div>

          <p className="max-w-[23rem] pb-1 font-mono text-[10px] uppercase leading-[2.1] tracking-[0.16em] text-ash">
            Open to roles, freelance work and collaborations — the inbox is checked daily.
          </p>
        </div>

        {/* email */}
        <a
          href={`mailto:${email}`}
          className="group mt-10 flex flex-wrap items-center justify-between gap-6 border-y border-paper/10 py-7"
        >
          <span className="min-w-0 break-all font-display text-[clamp(18px,4vw,52px)] font-bold leading-[1.05] tracking-[-0.035em] text-paper">
            {email}
          </span>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-paper/25 text-paper transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </a>

        {/* links */}
        <ul className="border-b border-paper/10">
          {links.map((link, index) => (
            <li key={link.label} className="border-b border-paper/10 last:border-b-0">
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(link.download ? { download: '' } : {})}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 sm:gap-8"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                  0{index + 1}
                </span>

                <span className="min-w-0">
                  <span className="block font-display text-[clamp(20px,2.6vw,32px)] font-bold uppercase leading-none tracking-[-0.025em] text-paper transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                    {link.label}
                  </span>
                  <span className="mt-2 block truncate font-mono text-[9px] uppercase tracking-[0.18em] text-ash">
                    {link.handle}
                  </span>
                </span>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-ash transition-colors duration-300 group-hover:text-paper" />
              </a>
            </li>
          ))}
        </ul>

        {/* footer line */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
          <span>© 2026 Aniket Nayek</span>
          <span>{location}</span>
        </div>
      </div>
    </section>
  )
}
