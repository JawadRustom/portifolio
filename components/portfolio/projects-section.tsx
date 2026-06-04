import { ArrowUpRight, Check, FolderGit2 } from 'lucide-react'

import { otherProjects, projects } from './data'
import { Reveal } from './reveal'
import { SectionIntro } from './section-intro'

export function ProjectsSection() {
  const [featuredProject, ...secondaryProjects] = projects

  return (
    <section id="projects" className="border-b border-border bg-surface px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro
            label="Portfolio"
            title="Selected backend projects."
            text="A focused look at API-heavy Laravel work, admin workflows, real-time features, and platform modules."
          />
        </Reveal>

        {featuredProject ? (
          <Reveal>
            <article className="group grid overflow-hidden rounded-md border border-border bg-card text-card-foreground transition hover:-translate-y-1 hover:border-accent lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex min-h-[360px] flex-col justify-between border-b border-card-border p-7 lg:border-b-0 lg:border-r">
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span className="rounded-full border border-card-border px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent">
                      Featured
                    </span>
                    <ArrowUpRight
                      className="size-6 text-accent transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
                    {featuredProject.category}
                  </p>
                  <h3 className="text-4xl font-semibold leading-tight md:text-5xl">{featuredProject.name}</h3>
                </div>
                <p className="mt-10 max-w-md text-card-muted">
                  Backend delivery with admin tooling, API boundaries, and production-focused Laravel implementation.
                </p>
              </div>

              <div className="grid content-between gap-8 p-7">
                <ul className="grid gap-4">
                  {featuredProject.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 rounded-md border border-card-border p-4 leading-7 text-card-muted"
                    >
                      <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-3 border-t border-card-border pt-6 text-center text-xs font-semibold uppercase tracking-wide text-card-muted">
                  <span>Laravel</span>
                  <span className="border-x border-card-border">APIs</span>
                  <span>Admin</span>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.05}>
              <article className="group flex h-full flex-col rounded-md border border-border bg-background p-6 transition hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-primary/10">
                <div className="mb-8 flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-md border border-border bg-surface text-sm font-semibold text-muted-foreground transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    0{index + 2}
                  </span>
                  <FolderGit2 className="size-6 text-accent" aria-hidden="true" />
                </div>

                <div className="flex-1">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-accent">{project.category}</p>
                  <h3 className="text-2xl font-semibold leading-tight">{project.name}</h3>
                </div>

                <ul className="mt-6 space-y-3 text-muted-foreground">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-7">
                      <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 rounded-md border border-border bg-background p-6">
          <div className="grid gap-6 lg:grid-cols-[0.35fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-accent">Project archive</p>
              <h3 className="mt-2 text-2xl font-semibold">Other shipped work</h3>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {otherProjects.map((project) => (
                <span
                  key={project}
                  className="rounded-full border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition hover:border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  {project}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
