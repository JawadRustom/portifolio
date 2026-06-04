import Image from 'next/image'
import Link from 'next/link'

import { footerLinks } from './data'
import { Reveal } from './reveal'

export function ContactFooter() {
  return (
    <footer id="contact" className="px-5 py-16 lg:px-8">
      <Reveal className="mx-auto grid max-w-7xl gap-10 rounded-md border border-border bg-card p-8 text-card-foreground md:grid-cols-[1fr_0.8fr]">
        <div>
          <Link
            href="#home"
            className="mb-8 inline-flex transition hover:-translate-y-0.5"
            aria-label="Jawad Rustom home"
          >
            <Image src="/jlogo.webp" alt="Jawad Rustom" width={1254} height={1254} className="size-20 object-contain" />
          </Link>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">Contact</p>
          <h2 className="text-4xl font-semibold leading-tight md:text-5xl">Let's build a reliable backend system.</h2>
          <p className="mt-5 max-w-2xl leading-8 text-card-muted">
            Available for Laravel backend development, APIs, Filament dashboards, database-driven features, and
            freelance project work.
          </p>
        </div>

        <div className="grid gap-4">
          {footerLinks.map((item) => {
            const Icon = item.icon

            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-4 rounded-md border border-card-border p-4 text-card-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-card-foreground"
              >
                <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="font-medium">{item.text}</span>
              </Link>
            )
          })}
        </div>
      </Reveal>
    </footer>
  )
}
