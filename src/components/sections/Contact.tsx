import { ArrowUpRight, Mail, MessageSquareCode } from 'lucide-react'

import { SectionLabel } from '../ui/SectionLabel'
import { Reveal } from '../ui/Reveal'
import { site } from '../../config/site'

export function Contact() {
  return (
    <section id="contact" className="border-t border-edge">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-edge bg-surface px-6 py-14 text-center md:px-16 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]"
            />

            <div className="relative">
              <div className="flex justify-center">
                <SectionLabel>contact</SectionLabel>
              </div>

              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-5xl">
                Found a bug? Have an idea?
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Hit us up with design requests, sizing questions, or just to
                tell us which pun made you laugh out loud.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-ink transition-colors hover:bg-accent/85"
                >
                  <Mail size={16} />
                  Email Us
                </a>
                <a
                  href={site.etsyStore}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-edge px-6 py-3 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
                >
                  Etsy Store
                  <ArrowUpRight size={15} />
                </a>
                {site.discord ? (
                  <a
                    href={site.discord}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-edge px-6 py-3 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <MessageSquareCode size={16} />
                    Discord
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
