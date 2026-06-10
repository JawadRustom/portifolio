import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'

import { contacts } from './data'
import { Reveal } from './reveal'

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border pt-24">
      <div className="absolute left-0 top-0 h-full w-px bg-border lg:left-20" />
      <div className="absolute right-0 top-0 hidden h-full w-px bg-border lg:right-20 lg:block" />
      <div className="absolute inset-x-0 top-24 h-px bg-border" />

      <div className="relative mx-auto grid min-h-[calc(100vh-96px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[0.58fr_0.42fr] lg:px-8">
        <Reveal>
          <div className="group mb-8 inline-flex items-center gap-3 rounded-full border border-border bg-background px-3 py-2 pr-5 text-sm font-semibold uppercase tracking-wide text-accent shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground hover:shadow-lg hover:shadow-accent/20">
            <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-foreground transition duration-500 group-hover:rotate-180 group-hover:bg-primary">
              <Sparkles className="size-4 transition duration-500 group-hover:animate-spin" aria-hidden="true" />
            </span>
            Backend Developer
          </div>

          <p className="mb-4 text-xl font-medium text-muted-foreground">Hello, I'm</p>
          <h1 className="text-6xl font-semibold uppercase leading-none tracking-normal text-foreground md:text-8xl xl:text-9xl">
            Jawad
            <span className="block text-accent">Rustom</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-muted-foreground">
            Backend Developer with <span className="text-primary font-semibold">3+ years</span> of experience building
            scalable Laravel applications, RESTful APIs, authentication systems, Filament admin panels, database design,
            and real-time features using Laravel Reverb.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center gap-3 rounded-md bg-accent px-7 py-4 text-sm font-semibold uppercase text-accent-foreground shadow-sm shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-secondary hover:text-secondary-foreground"
            >
              View Projects
              <ArrowUpRight className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href="/jawad_rustom_cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-md border border-border bg-background px-7 py-4 text-sm font-semibold uppercase text-foreground transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              Download CV
              <Download className="size-5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {contacts.map(({ label, value, href, icon: Icon }) => (
              <Link key={label} href={href} className="group border-l border-border pl-4">
                <Icon className="mb-3 size-5 text-accent" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                <p className="mt-1 break-words text-sm font-medium text-primary transition group-hover:text-accent">
                  {value}
                </p>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[460px]">
          <div className="absolute -left-5 -top-5 h-full w-full rounded-md border border-accent/70" />
          <div className="group relative overflow-hidden rounded-md border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/profile.jpeg"
              alt="Jawad Rustom"
              width={900}
              height={900}
              priority
              className="aspect-[4/5] w-full object-cover object-center transition duration-500 group-hover:scale-[1.03] group-hover:grayscale"
            />
            <div className="absolute inset-x-4 bottom-4 overflow-hidden rounded-md border border-white/10 bg-primary/90 text-primary-foreground shadow-xl backdrop-blur">
              <div className="grid grid-cols-[1fr_auto] items-center gap-4 p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">Available For Work</p>
                  <p className="mt-1 text-lg font-semibold leading-snug">Laravel APIs, dashboards, backend systems.</p>
                </div>
                {/* <span className="rounded-md bg-accent px-3 py-2 text-xs font-semibold uppercase text-accent-foreground">
                  2026
                </span> */}
              </div>
              <div className="grid grid-cols-3 border-t border-white/10 text-center text-xs uppercase tracking-wide text-card-muted">
                <span className="px-3 py-3">APIs</span>
                <span className="border-x border-white/10 px-3 py-3">RBAC</span>
                <span className="px-3 py-3">MySQL</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-5 bottom-8 grid size-16 place-items-center rounded-full border border-accent bg-background text-center text-xs font-semibold uppercase leading-5 text-accent shadow-lg">
            3+ Years
          </div>
        </Reveal>
      </div>

      <Link
        href="#services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent transition hover:translate-y-1 lg:flex"
      >
        Scroll
        <ArrowDown className="size-4" aria-hidden="true" />
      </Link>
    </section>
  )
}
