import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'

import { NullishMark } from '../brand/NullishMark'
import { navLinks, site } from '../../config/site'

// The footer lists every section; the header keeps only the primary ones.
const headerLinks = navLinks.filter(
  (link) => link.hash !== 'faq' && link.hash !== 'contact',
)

const legalLinks = [
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
] as const

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
          onClick={() => setOpen(false)}
        >
          {/* -my keeps the 48px mark from forcing the 64px nav taller. */}
          <NullishMark className="-my-2 h-12 w-12" />
          <span className="font-display text-lg font-semibold tracking-tight">
            Nullish
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {headerLinks.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="font-mono text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          {legalLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-mono text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.etsyStore}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-ink transition-colors hover:bg-accent/85"
          >
            Shop on Etsy
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-md p-2 text-muted transition-colors hover:text-ink md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-edge bg-surface px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {headerLinks.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="py-2 font-mono text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            {legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="py-2 font-mono text-sm text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={site.etsyStore}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-md bg-accent px-4 py-2.5 text-center font-mono text-sm font-medium text-ink"
            >
              Shop on Etsy
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
