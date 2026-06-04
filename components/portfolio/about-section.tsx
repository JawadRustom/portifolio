import { ArrowUpRight, Check, Languages, MapPinned, Radio, UserCheck } from 'lucide-react'

import { aboutHighlights, stats } from './data'
import { Reveal } from './reveal'

const highlightIcons = [Languages, Languages, MapPinned, UserCheck]

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border bg-primary px-5 py-20 text-primary-foreground lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">About Me</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
              Backend systems with clean boundaries and operational clarity.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-9 text-card-muted lg:ml-auto">
            I build scalable web applications using PHP and Laravel. My work focuses on RESTful APIs, authentication
            systems, Filament admin panels, database design, queues, notifications, file uploads, localization, and
            real-time features using Laravel Reverb.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="group rounded-md border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-accent/70 hover:bg-white/[0.07]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <p className="text-5xl font-semibold text-accent">{stat.value}</p>
                  <span className="text-sm font-semibold text-card-muted">0{index + 1}</span>
                </div>
                <p className="text-sm font-semibold uppercase tracking-wide text-card-muted transition group-hover:text-primary-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="grid gap-5">
            <div className="rounded-md border border-white/10 bg-white/[0.04] p-6 md:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                {aboutHighlights.map((item, index) => {
                  const Icon = highlightIcons[index] ?? Radio

                  return (
                    <div
                      key={item}
                      className="group flex items-center gap-4 rounded-md border border-white/10 bg-primary/30 p-4 transition hover:border-accent/70 hover:bg-white/[0.07]"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-medium text-card-muted transition group-hover:text-primary-foreground">
                        {item}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-[1fr_0.8fr]">
              <div className="rounded-md border border-white/10 bg-white/[0.04] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Working style</h3>
                  <ArrowUpRight className="size-5 text-accent" aria-hidden="true" />
                </div>
                <div className="grid gap-3">
                  {[
                    'API-first delivery',
                    'Database-aware decisions',
                    'Admin workflow polish',
                    'Long-term maintainability',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-card-muted">
                      <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-md border border-accent/60 bg-accent p-6 text-accent-foreground">
                <p className="text-sm font-semibold uppercase tracking-wide opacity-80">Focus</p>
                <p className="mt-4 text-2xl font-semibold leading-tight">
                  Reliable backend features that stay easy to extend.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
