import type { ReactNode } from 'react'

/**
 * Shared shell for /privacy and /terms. Deliberately plain typography (§5) —
 * these are documents, not marketing surfaces.
 */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>

      <p className="mt-6 text-base leading-relaxed text-muted">{intro}</p>

      <div className="mt-4">{children}</div>
    </div>
  )
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
        {children}
      </div>
    </section>
  )
}
