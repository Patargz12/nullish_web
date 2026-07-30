/**
 * Comment-style section eyebrow — the page's signature typographic tic (§2.3).
 * The `//` lives here so no section has to repeat it.
 */
export function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-sm tracking-wide text-string">
      <span className="text-muted">// </span>
      {children}
    </p>
  )
}
