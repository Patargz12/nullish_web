import { SectionLabel } from '../ui/SectionLabel'
import { Reveal } from '../ui/Reveal'

const stats = [
  { value: 'Printify', label: 'Manufacturer' },
  { value: 'DTF / DTG', label: 'Print method for durability' },
  { value: 'Worldwide', label: 'Shipping' },
]

export function About() {
  return (
    <section id="about" className="border-t border-edge">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionLabel>about-us</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            <span className="text-accent">&gt; </span>
            generate(&quot;who we are&quot;)
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-10">
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Nullish started the way most good jokes do, by actually living the
              thing we&apos;re joking about. We&apos;re a small print-on-demand
              shop built for the millions of us who now talk to AI more than we
              talk to some coworkers: rewriting emails, debugging homework,
              &ldquo;just asking real quick&rdquo; fifty times a day.
            </p>
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Every design starts as something we&apos;d actually wear
              ourselves. Not a stock template joke, not six-fingered AI clip art
              slapped on a shirt. Just clean, sharp designs for anyone
              who&apos;s ever hit regenerate three times in a row and meant it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-14 grid gap-px overflow-hidden rounded-lg border border-edge bg-edge sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.value} className="bg-surface px-6 py-8">
                <dt className="font-display text-3xl font-semibold text-ink">
                  {stat.value}
                </dt>
                <dd className="mt-2 font-mono text-sm text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
