import { Link } from '@tanstack/react-router'
import { Mail } from 'lucide-react'

import { NullishMark } from '../brand/NullishMark'
import { InstagramIcon, PinterestIcon } from '../brand/SocialIcons'
import { navLinks, site, socials, uploader } from '../../config/site'

// Entries with a null URL drop out, so unused platforms never ship a dead link.
const socialLinks = [
  { name: 'Instagram', url: socials.instagram, Icon: InstagramIcon },
  { name: 'Pinterest', url: socials.pinterest, Icon: PinterestIcon },
].filter((s) => s.url)

export function Footer() {
  return (
    <footer className="border-t border-edge bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-1.5">
              <NullishMark className="-my-2 h-12 w-12" />
              <span className="font-display text-lg font-semibold tracking-tight">
                Nullish
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {site.tagline}
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              <Mail size={15} />
              {site.email}
            </a>

            {socialLinks.length > 0 ? (
              <ul className="mt-6 flex items-center gap-3">
                {socialLinks.map(({ name, url, Icon }) => (
                  <li key={name}>
                    <a
                      href={url as string}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Nullish on ${name}`}
                      title={name}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-edge transition-colors hover:border-accent hover:bg-bg/40"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div>
            <h2 className="font-mono text-sm tracking-wide text-ink">Shop</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.hash}>
                  <Link
                    to="/"
                    hash={link.hash}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.etsyStore}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Etsy Store
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-sm tracking-wide text-ink">Legal</h2>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <Link
                  to="/privacy"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  to="/data-deletion"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  Data Deletion
                </Link>
              </li>
              <li>
                <Link
                  to="/studio"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {uploader.name}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-edge pt-6">
          <p className="font-mono text-xs text-muted">
            © 2026 Nullish. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
