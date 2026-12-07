import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { SectionLabel } from '../ui/SectionLabel'
import { Reveal } from '../ui/Reveal'
import { uploader } from '../../config/site'

/**
 * Homepage description of the publishing tool. Google's API review requires the
 * homepage itself to describe the app, so keep this on `/`.
 */
export function UploaderNote() {
  return (
    <section id="videos" className="border-t border-edge">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Reveal>
          <div className="rounded-lg border border-edge bg-surface px-6 py-8 md:flex md:items-center md:justify-between md:gap-10 md:px-10">
            <div className="max-w-3xl">
              <SectionLabel>our-videos</SectionLabel>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {uploader.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Nullish also makes short animated explainer videos, each one
                answering a single question in under a minute. Our private
                publishing tool, {uploader.name}, posts them to our own YouTube
                channel through the official API, with Facebook, Instagram and
                TikTok to follow.
              </p>
            </div>
            <Link
              to="/studio"
              className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-md border border-edge px-5 py-2.5 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink md:mt-0"
            >
              How it works
              <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
