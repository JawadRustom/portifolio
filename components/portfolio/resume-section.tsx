import { BriefcaseBusiness, CalendarDays, Check, GraduationCap } from 'lucide-react'

import { backendFocus, education, experiences } from './data'
import { Reveal } from './reveal'
import { SectionIntro } from './section-intro'

export function ResumeSection() {
  const BackendIcon = backendFocus.icon

  return (
    <section id="resume" className="border-b border-border px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro
            label="Resume"
            title="Experience and education, separated by what each proves."
            text="Professional work comes first; academic background and database depth sit in a separate credential layer."
          />
        </Reveal>

        <div className="grid gap-4">
          <Reveal className="flex items-end justify-between gap-6 border-b border-border pb-5">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">Experience</p>
              <h3 className="mt-2 text-3xl font-semibold">Production roles and freelance delivery.</h3>
            </div>
            <span className="hidden rounded-md border border-border px-4 py-3 text-sm font-medium text-muted-foreground md:inline-flex">
              {experiences.length} roles
            </span>
          </Reveal>

          <div className="grid gap-5">
            {experiences.map((item, index) => (
              <Reveal key={`${item.role}-${item.company}`} delay={index * 0.05}>
                <article className="group grid gap-6 rounded-md border border-border bg-background p-6 transition hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-primary/10 md:grid-cols-[0.32fr_1fr] md:p-7">
                  <div className="flex flex-col justify-between gap-5">
                    <div>
                      <span className="grid size-12 place-items-center rounded-md border border-border bg-surface text-accent transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                        <BriefcaseBusiness className="size-6" aria-hidden="true" />
                      </span>
                      <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                        0{index + 1}
                      </p>
                    </div>
                    <p className="flex w-fit items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-muted-foreground">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {item.period}
                    </p>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">{item.company}</p>
                    <h4 className="text-2xl font-semibold text-foreground">{item.role}</h4>
                    <ul className="mt-5 grid gap-3 text-muted-foreground md:grid-cols-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 leading-7">
                          <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_0.55fr]">
          <div>
            <Reveal className="mb-6 flex items-end justify-between gap-6 border-b border-border pb-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-accent">Education</p>
                <h3 className="mt-2 text-3xl font-semibold">Academic foundation.</h3>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {education.map((item, index) => (
                <Reveal key={item.degree} delay={index * 0.05}>
                  <article className="h-full rounded-md border border-border bg-card p-7 text-card-foreground transition hover:-translate-y-1 hover:border-accent">
                    <div className="mb-8 flex items-center justify-between">
                      <GraduationCap className="size-8 text-accent" aria-hidden="true" />
                      <span className="text-sm font-semibold text-card-muted">0{index + 1}</span>
                    </div>
                    <h4 className="text-2xl font-semibold">{item.degree}</h4>
                    <p className="mt-4 font-medium text-accent">{item.school}</p>
                    <div className="mt-5 border-t border-card-border pt-5 text-card-muted">
                      <p>{item.period}</p>
                      <p className="mt-2">{item.note}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal className="mb-6 border-b border-border pb-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">Specialization</p>
              <h3 className="mt-2 text-3xl font-semibold">Database & Backend depth.</h3>
            </Reveal>
            <Reveal>
              <article className="rounded-md border border-accent bg-primary p-7 text-primary-foreground transition hover:-translate-y-1">
                <BackendIcon className="mb-8 size-9 text-accent" aria-hidden="true" />
                <h4 className="text-2xl font-semibold">{backendFocus.title}</h4>
                <p className="mt-4 leading-8 text-card-muted">{backendFocus.description}</p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
