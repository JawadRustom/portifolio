import { services } from './data'
import { Reveal } from './reveal'
import { SectionIntro } from './section-intro'

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-border px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro
            label="Services"
            title="Backend work built for real production needs."
            text="Focused Laravel delivery across APIs, dashboards, permissions, and database-heavy workflows."
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="group relative min-h-full overflow-hidden rounded-md border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-primary/10">
                <div className="absolute inset-x-0 top-0 h-1 bg-accent opacity-0 transition group-hover:opacity-100" />
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    0{index + 1}
                  </span>
                  <span className="grid size-12 place-items-center rounded-md border border-border bg-surface text-accent transition group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mb-4 text-2xl font-semibold leading-tight">{title}</h3>
                <p className="leading-8 text-muted-foreground">{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
