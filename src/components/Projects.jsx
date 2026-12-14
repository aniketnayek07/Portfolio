import { ArrowUpRight, FolderGit2, GitBranch } from 'lucide-react'
import { profile } from '../data/profile'
import Sticker from './Sticker'
import PressableLink from './PressableLink'

export default function Projects() {
  return (
    <section
      id="project"
      className="relative isolate scroll-mt-20 border-t border-paper/10 bg-[#0a0a0a] py-12 sm:py-16 lg:py-20"
    >
      {/* floating icon stickers */}
      <Sticker
        icon={FolderGit2}
        tone="ash"
        rot={-10}
        className="-z-10 right-[4%] top-16 flex opacity-30 lg:right-[5%] lg:top-36 lg:opacity-100"
        size={64}
        dur={6.6}
        delay={0.8}
      />
      <Sticker
        icon={GitBranch}
        tone="paper"
        rot={7}
        className="-z-10 bottom-24 left-[2%] flex opacity-30 lg:left-[3%] lg:opacity-100"
        size={48}
        dur={7.4}
        delay={2.4}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-ash">
              <FolderGit2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              03 — Selected builds
            </p>
            <h2 className="mt-4 font-display text-[clamp(44px,9.6vw,138px)] font-bold uppercase leading-[0.8] tracking-[-0.05em] text-paper">
              Projects
            </h2>
          </div>

          <p className="max-w-[23rem] pb-1 font-mono text-[10px] uppercase leading-[2.1] tracking-[0.16em] text-ash">
            A library build and an event platform — both live and open to look through.
          </p>
        </div>

        <ul className="mt-10 border-t border-paper/10">
          {profile.projects.map((project, index) => (
            <li key={project.name} className="border-b border-paper/10">
              <PressableLink
                href={project.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                whileTap={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="row-press group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-7 outline-offset-4 transition-transform duration-150 active:translate-x-1 data-[pressed]:translate-x-1 sm:gap-8"
              >
                <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-ash sm:mt-2">
                  0{index + 1}
                </span>

                <span className="min-w-0">
                  <span className="row-title block font-display text-[clamp(30px,4.6vw,64px)] font-bold uppercase leading-[0.92] tracking-[-0.04em] text-paper transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-active:translate-x-1.5">
                    {project.name}
                  </span>
                  <span className="mt-3 block font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
                    {project.stack}
                  </span>
                  <span className="mt-3 block max-w-[56ch] text-[13.5px] leading-[1.75] text-paper/55">
                    {project.summary}
                  </span>
                </span>

                <span className="flex items-center gap-5">
                  <span
                    aria-hidden="true"
                    className="row-year hidden select-none font-display text-[clamp(34px,5.4vw,74px)] font-bold leading-none tracking-[-0.04em] text-paper/10 transition-colors duration-300 group-hover:text-paper/25 group-active:text-paper/25 sm:block"
                  >
                    {project.year}
                  </span>
                  <span className="row-circle grid h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/20 text-paper transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink group-active:border-paper group-active:bg-paper group-active:text-ink">
                    <ArrowUpRight className="row-arrow h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-active:-translate-y-0.5 group-active:translate-x-0.5" />
                  </span>
                </span>
              </PressableLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
