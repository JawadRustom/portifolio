import { skillBars, skillCloud, techStackIcons } from './data'
import { Reveal } from './reveal'
import { SectionIntro } from './section-intro'

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border bg-surface px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionIntro
            label="Skills"
            title="A practical Laravel stack, mapped by workflow."
            text="Icons highlight the tools; capability rows show where the backend depth is strongest."
          />
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="rounded-md border border-border bg-background p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Backend focus</h3>
              <span className="rounded-md bg-accent px-3 py-2 text-xs font-semibold uppercase text-accent-foreground">
                Core
              </span>
            </div>
            {skillBars.map((skill) => (
              <div key={skill.label} className="mb-6 last:mb-0">
                <div className="mb-3 flex items-center justify-between text-sm font-semibold uppercase">
                  <span>{skill.label}</span>
                  <span className="text-accent">{skill.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-border/80">
                  <div
                    className="h-full rounded-full bg-accent shadow-sm shadow-accent/30"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {techStackIcons.map((tech, index) => (
                <div
                  key={tech.name}
                  className="group flex items-center gap-4 rounded-md border border-border bg-background p-4 transition hover:-translate-y-1 hover:border-accent hover:shadow-lg hover:shadow-primary/10"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-md bg-surface">
                    <img
                      src={`https://cdn.simpleicons.org/${tech.slug}/${tech.tone}`}
                      alt=""
                      aria-hidden="true"
                      className="size-6 transition duration-300 group-hover:scale-110"
                    />
                  </span>
                  <div>
                    <p className="font-semibold">{tech.name}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {skillCloud.slice(8, 24).map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition hover:border-accent hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
