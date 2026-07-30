import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'

import { Nav } from '../components/layout/Nav'
import { Footer } from '../components/layout/Footer'
import { site } from '../config/site'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Nullish | Apparel for the AI-native',
      },
      {
        name: 'description',
        content: site.description,
      },
      {
        property: 'og:title',
        content: 'Nullish | Apparel for the AI-native',
      },
      {
        property: 'og:description',
        content: site.description,
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        // TODO: crawlers need an absolute URL and prefer 1200x630. Swap this
        // for `${site.url}/images/og-image.png` once the domain is live.
        property: 'og:image',
        content: '/images/nullish_logo_transparent.png',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        type: 'image/png',
        href: '/images/nullish_logo_only.png',
      },
      {
        rel: 'apple-touch-icon',
        href: '/images/nullish_logo_only.png',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Scroll reveals ship with an inline `opacity: 0` that only JS clears.
            Without JS the page would render blank below the hero. */}
        <noscript>
          <style>
            {'[data-reveal]{opacity:1!important;transform:none!important}'}
          </style>
        </noscript>
      </head>
      <body className="bg-bg font-sans text-ink antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
