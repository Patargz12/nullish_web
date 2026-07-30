import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

import { SectionLabel } from '../ui/SectionLabel'
import { Reveal } from '../ui/Reveal'

/*
 * TODO: every answer below is a placeholder draft. Confirm the real numbers
 * with the fulfilment partner and finalise the returns policy before launch —
 * these are written to be plausible, not authoritative.
 */
const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Everything is printed to order, so there is a short production window before your parcel ships, then standard carrier transit time on top. Exact timings are confirmed on the Etsy listing at checkout, which is always the most current source.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes. International destinations are handled through Etsy, which calculates shipping and any applicable duties at checkout based on your address. Delivery windows vary by country.',
  },
  {
    q: 'What sizes are available?',
    a: 'Tees and sweatshirts both run in a unisex fit across a standard size range. Each listing carries a full measurement chart, worth a look since fits vary between the tee and the heavyweight fleece.',
  },
  {
    q: 'Can I request a custom design?',
    a: 'We read every message. Custom one-off prints are not part of the shop right now, but design suggestions genuinely do shape what gets made next. Send yours over and it goes on the list.',
  },
  {
    q: "What's your return policy?",
    a: 'Because items are printed on demand, returns are handled case by case through Etsy. If something arrives damaged, misprinted, or simply not what the listing described, message us and we will make it right.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="border-t border-edge">
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionLabel>faq</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Frequently asked (by humans, not bots)
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 divide-y divide-edge border-y border-edge">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-accent"
                    >
                      <span className="font-display text-base font-medium md:text-lg">
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    hidden={!isOpen}
                  >
                    <p className="pb-5 text-sm leading-relaxed text-muted md:text-base">
                      {faq.a}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
