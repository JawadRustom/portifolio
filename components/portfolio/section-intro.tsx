type SectionIntroProps = {
  label: string
  title: string
  text?: string
}

export function SectionIntro({ label, title, text }: SectionIntroProps) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">{label}</p>
      <h2 className="text-4xl font-semibold leading-tight text-foreground md:text-5xl">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-muted-foreground">{text}</p> : null}
    </div>
  )
}
