import Image from 'next/image'
import Link from 'next/link'
import { Mail, Menu } from 'lucide-react'

import { navItems } from './data'

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <Link href="#home" className="flex items-center" aria-label="Jawad Rustom home">
          <Image
            src="/jlogo.webp"
            alt="Jawad Rustom"
            width={1254}
            height={1254}
            priority
            className="h-14 w-20 rounded-md object-contain transition hover:scale-105"
          />
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium uppercase tracking-wide text-muted-foreground lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-accent">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="mailto:Jawad.ru1@gmail.com"
            className="hidden items-center gap-2 rounded-md border border-accent px-5 py-3 text-sm font-semibold uppercase text-accent transition hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            <Mail className="size-4" aria-hidden="true" />
            Hire Me
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-border text-foreground lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  )
}
