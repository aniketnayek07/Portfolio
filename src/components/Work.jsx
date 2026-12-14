import { Briefcase, Code2 } from 'lucide-react'
import { profile } from '../data/profile'
import Sticker from './Sticker'
import CountUp from './CountUp'

export default function Work() {
  return (
    <section
      id="work"
      className="relative isolate scroll-mt-20 border-t border-paper/10 bg-ink py-12 sm:py-16 lg:py-20"
    >
      {/* floating icon stickers */}
      <Sticker
        icon={Briefcase}
        tone="paper"
        rot={8}
        className="-z-10 right-[4%] top-16 flex opacity-30 lg:right-[5%] lg:top-36 lg:opacity-100"
        size={64}
        dur={6}
      />
      <Sticker
        icon={Code2}
        tone="ink"
        rot={-8}
        className="-z-10 bottom-24 left-[2%] flex opacity-30 lg:left-[3%] lg:opacity-100"
        size={48}
        dur={7}
        delay={1.6}
      />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* section head */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-ash">
              <Briefcase className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              02 — Experience
            </p>
            <h2 className="mt-4 font-display text-[clamp(44px,9.6vw,138px)] font-bold uppercase leading-[0.8] tracking-[-0.05em] text-paper">
              Work <span className="text-outline font-cjk tracking-normal">काम</span>
            </h2>
          </div>

          <p className="max-w-[23rem] pb-1 font-mono text-[10px] uppercase leading-[2.1] tracking-[0.16em] text-ash">
            Incident queues, Python modules and campus bootcamps — the roles behind the numbers.
          </p>
        </div>

        {/* metrics */}
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-y border-paper/10 py-7 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-[clamp(32px,3.6vw,52px)] font-bold leading-none tracking-[-0.03em] text-paper">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>

        {/* experience */}
        <ul className="mt-8 border-t border-paper/10">
          {profile.experience.map((job, index) => (
            <li key={`${job.company}-${job.title}`} className="group border-b border-paper/10">
              <div className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-[120px_1fr_auto] sm:gap-8">
                <span className="font-mono text-[9px] uppercase leading-[1.9] tracking-[0.18em] text-ash">
                  {job.period}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(24px,2.9vw,38px)] font-bold leading-none tracking-[-0.025em] text-paper">
                    {job.title}
                  </h3>
                  <p className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-ash">
                    {job.company} · {job.location}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[14px] leading-[1.75] text-paper/65"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.62em] h-[3px] w-[3px] shrink-0 rounded-full bg-paper/40"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="hidden font-mono text-[10px] tracking-[0.2em] text-ash sm:block">
                  0{index + 1}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
