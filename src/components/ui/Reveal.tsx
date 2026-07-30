import { motion } from 'framer-motion'

import type { ReactNode } from 'react'

/**
 * Quiet fade-and-lift on scroll. Per §2.3 the blinking hero cursor is the only
 * loud motion on the page — everything else reveals with this and nothing more.
 *
 * The element type is deliberately constant (always a motion.div, never
 * branched on a hook): SSR emits `opacity: 0` inline, and swapping the rendered
 * element out from under that leaves the stale attribute behind, which pins the
 * content invisible forever. Reduced-motion and no-JS are handled in CSS
 * instead, via the `data-reveal` hook — see styles.css and the <noscript> block
 * in __root.tsx. Both override the inline style with `!important`.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}
