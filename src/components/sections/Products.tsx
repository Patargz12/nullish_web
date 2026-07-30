import { ArrowUpRight } from 'lucide-react'

import { SectionLabel } from '../ui/SectionLabel'
import { Reveal } from '../ui/Reveal'
import { site } from '../../config/site'

const products = [
  {
    type: 'tee',
    name: 'T-Shirts',
    copy: 'Soft, breathable, built for long prompt-writing sessions and long summers alike. Unisex fit.',
    cta: 'View Tees',
    href: site.etsyTees,
    image: '/images/t_shirt.png',
    alt: 'Black Nullish t-shirt printed with a robot holding a mug, captioned "Powered by syntax overthinking.exe"',
  },
  {
    type: 'sweatshirt',
    name: 'Sweatshirts',
    copy: 'Heavyweight fleece for late-night "one more prompt" sessions and early winter mornings. DTF-printed so the design outlasts your last three AI subscription trials.',
    cta: 'View Sweatshirts',
    href: site.etsyHoodies,
    image: '/images/sweatshirt.png',
    alt: 'Black Nullish sweatshirt printed with a seated robot, captioned "AI overthinking so you don\'t have to"',
  },
]

export function Products() {
  return (
    <section id="products" className="border-t border-edge">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionLabel>products</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Available now
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {products.map((product, i) => (
            <Reveal key={product.type} delay={i * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-edge bg-surface transition-colors hover:border-accent/40">
                {/* Terminal-window chrome (§2.4) — monochrome, not macOS traffic lights. */}
                <div className="flex items-center gap-1.5 border-b border-edge px-4 py-3">
                  <span className="h-2 w-2 rounded-full bg-edge" />
                  <span className="h-2 w-2 rounded-full bg-edge" />
                  <span className="h-2 w-2 rounded-full bg-edge" />
                  <span className="ml-2 font-mono text-xs text-muted">
                    type:{' '}
                    <span className="text-string">
                      &quot;{product.type}&quot;
                    </span>
                  </span>
                </div>

                {/* Square to match the source shots — any other ratio crops the
                    printed design, which is the whole point of the photo. */}
                <div className="aspect-square overflow-hidden border-b border-edge bg-bg/40">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {product.name}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {product.copy}
                  </p>

                  <a
                    href={product.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-md border border-edge px-4 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {product.cta}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
