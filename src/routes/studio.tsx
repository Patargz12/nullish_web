import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'

import { SectionLabel } from '../components/ui/SectionLabel'
import { Reveal } from '../components/ui/Reveal'
import { socials, uploader } from '../config/site'

const pageSubtitle = 'How our videos are made and published'

const steps = [
  {
    n: '01',
    title: 'Idea',
    body: 'Each video starts with one question or topic, usually a "what if" or a "could this stop that".',
  },
  {
    n: '02',
    title: 'Script',
    body: 'We write a short script for a vertical video that runs 30 to 45 seconds.',
  },
  {
    n: '03',
    title: 'Voice',
    body: 'An AI voice from ElevenLabs reads the script aloud.',
  },
  {
    n: '04',
    title: 'Animation',
    body: 'Code draws every visual: stick figures, 3D cartoons, maps and graphs. There is no filming and no stock footage.',
  },
  {
    n: '05',
    title: 'Polish',
    body: 'The title is spoken and shown from the first second. Captions appear word by word in time with the voice, and scenes flow into each other without jump cuts. Automatic checks confirm all of this before a video is finished.',
  },
  {
    n: '06',
    title: 'Publish',
    body: `The finished video goes to our own YouTube channel through ${uploader.name}. Facebook, Instagram and TikTok will follow.`,
  },
]

const platforms = [
  {
    name: 'YouTube',
    summary:
      'Uses YouTube API Services with the youtube.upload permission, only to upload our videos to our own channel.',
  },
  {
    name: 'Facebook & Instagram',
    summary:
      'Will use the Meta Graph API to publish our videos to our own Facebook Page and Instagram professional account.',
  },
  {
    name: 'TikTok',
    summary:
      'Will use the TikTok Content Posting API to upload and publish our videos to our own TikTok account.',
  },
]

export const Route = createFileRoute('/studio')({
  component: Studio,
  head: () => ({
    meta: [
      { title: `${pageSubtitle} | ${uploader.name}` },
      {
        name: 'description',
        content: `How Nullish makes its short animated explainer videos, from idea and script to AI voice and code-drawn animation, and how ${uploader.name}, our internal tool, publishes them to our own YouTube channel through the official API.`,
      },
    ],
  }),
})

function Studio() {
  return (
    <>
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionLabel>studio</SectionLabel>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {uploader.name}
          </h1>
          <p className="mt-4 font-display text-xl text-ink md:text-2xl">
            {pageSubtitle}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
            Alongside the shop, Nullish makes short animated explainer videos
            that each answer one question in under a minute. {uploader.name} is
            the small private tool we built to publish them. It runs on our own
            computer, posts only to accounts Nullish owns, and is not a public
            service: there is no sign-up, and nobody outside Nullish uses it.
          </p>
        </div>
      </section>

      <section className="border-t border-edge">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <SectionLabel>pipeline</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              From idea to post
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-edge bg-edge md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.n} className="bg-surface px-6 py-8">
                  <p className="font-mono text-sm text-accent">{step.n}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 max-w-3xl text-base leading-relaxed text-muted">
              Accounts are connected only through each platform&apos;s official
              sign-in (OAuth), so {uploader.name} never sees or stores a
              password. It does not read, collect or interact with anyone
              else&apos;s accounts or content.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-edge">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal>
            <SectionLabel>data-and-permissions</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Data &amp; permissions
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">
              {uploader.name} keeps only access tokens, the connected
              account&apos;s ID and name, and the details of the videos it
              uploads. All of it stays on our own computer and is never sold,
              shared, or used for advertising.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-edge bg-edge md:grid-cols-3">
              {platforms.map((p) => (
                <div key={p.name} className="bg-surface px-6 py-8">
                  <dt className="font-display text-xl font-semibold text-ink">
                    {p.name}
                  </dt>
                  <dd className="mt-3 text-base leading-relaxed text-muted">
                    {p.summary}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/privacy"
                hash={uploader.anchor}
                className="inline-flex items-center justify-center rounded-md border border-edge px-6 py-3 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                hash={uploader.anchor}
                className="inline-flex items-center justify-center rounded-md border border-edge px-6 py-3 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
              >
                Terms of Service
              </Link>
              <Link
                to="/data-deletion"
                className="inline-flex items-center justify-center rounded-md border border-edge px-6 py-3 font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
              >
                Data Deletion
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {socials.instagram ? (
        <section className="border-t border-edge">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <SectionLabel>follow-along</SectionLabel>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                Watch the videos
              </h2>
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-ink transition-colors hover:bg-accent/85"
              >
                Nullish on Instagram
                <ArrowUpRight size={15} />
              </a>
            </Reveal>
          </div>
        </section>
      ) : null}
    </>
  )
}
