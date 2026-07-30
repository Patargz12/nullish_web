import { Link } from '@tanstack/react-router'
import { motion, useReducedMotion } from 'framer-motion'

import { SectionLabel } from '../ui/SectionLabel'

/**
 * The one loud motion moment on the page (§2.3): a terminal caret blinking at
 * the end of the headline, hard on/off rather than a soft sine fade.
 */
function BlinkingCursor() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.span
      aria-hidden
      className="inline-block"
      animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 1.06,
              times: [0, 0.5, 0.5, 1],
              repeat: Infinity,
              ease: 'linear',
            }
      }
    >
      <span className="ml-[0.12em] inline-block h-[0.78em] w-[0.11em] translate-y-[0.04em] bg-accent align-baseline" />
    </motion.span>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft periwinkle bloom behind the headline — the only gradient on the page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-144 w-208 -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-36 md:pb-28">
        <SectionLabel>nullish</SectionLabel>

        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-7xl">
          As an AI language model, I cannot fold laundry.
          <BlinkingCursor />
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          Apparel for people who&apos;ve asked AI to write their out-of-office
          message. Designs made for anyone living the prompt-and-pray life:
          marketers, students, tinkerers, and &ldquo;just Googling, I mean
          prompting, this real quick&rdquo; people. No clip art, no jokes only
          three people in the world will get.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            hash="products"
            className="rounded-md bg-accent px-6 py-3 text-center font-mono text-sm font-medium text-ink transition-colors hover:bg-accent/85"
          >
            Shop the Drop
          </Link>
          <Link
            to="/"
            hash="about"
            className="rounded-md border border-edge px-6 py-3 text-center font-mono text-sm font-medium text-muted transition-colors hover:border-accent hover:text-ink"
          >
            Read the README
          </Link>
        </div>
      </div>
    </section>
  )
}
