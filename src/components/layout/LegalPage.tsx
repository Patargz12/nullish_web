import type { ReactNode } from 'react'

/**
 * Shared shell for /privacy, /terms and /data-deletion. Deliberately plain
 * typography (§5) — these are documents, not marketing surfaces.
 */
export function LegalPage({
  title,
  intro,
  lastUpdated,
  children,
}: {
  title: string
  intro: ReactNode
  lastUpdated?: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h1>

      {lastUpdated ? (
        <p className="mt-4 font-mono text-sm text-muted">
          Last updated: {lastUpdated}
        </p>
      ) : null}

      <p className="mt-6 text-base leading-relaxed text-muted">{intro}</p>

      <div className="mt-4">{children}</div>
    </div>
  )
}

export function LegalSection({
  heading,
  id,
  children,
}: {
  heading: string
  id?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mt-10 scroll-mt-24">
      <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-muted">
        {children}
      </div>
    </section>
  )
}

export function LegalSubsection({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <div className="pt-3">
      <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
        {heading}
      </h3>
      <div className="mt-2 space-y-3">{children}</div>
    </div>
  )
}

/** Inline link style used throughout the legal pages, for `<a>` and `<Link>`. */
export const legalLinkClass =
  'text-accent underline underline-offset-4 hover:text-ink'

export function ExternalLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={legalLinkClass}>
      {children}
    </a>
  )
}

/** Bulleted list matching the legal body text. */
export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1.5 pl-5">{children}</ul>
}
