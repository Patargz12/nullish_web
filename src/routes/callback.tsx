import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { LegalPage, LegalSection } from '../components/layout/LegalPage'
import { uploader } from '../config/site'

/**
 * OAuth redirect target for the TikTok Login Kit. TikTok only accepts an
 * https redirect on a verified URL, so the local uploader cannot catch it on
 * localhost. This page just shows the returned code so the operator can paste
 * it into the uploader. Nothing is stored or sent anywhere.
 */
type CallbackSearch = {
  code?: string
  state?: string
  error?: string
  error_description?: string
}

export const Route = createFileRoute('/callback')({
  validateSearch: (search: Record<string, unknown>): CallbackSearch => ({
    code: typeof search.code === 'string' ? search.code : undefined,
    state: typeof search.state === 'string' ? search.state : undefined,
    error: typeof search.error === 'string' ? search.error : undefined,
    error_description:
      typeof search.error_description === 'string'
        ? search.error_description
        : undefined,
  }),
  component: Callback,
  head: () => ({
    meta: [
      { title: 'Authorization | Nullish' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
})

function Callback() {
  const { code, state, error, error_description } = Route.useSearch()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (!code) return
    await navigator.clipboard.writeText(code)
    setCopied(true)
  }

  if (error) {
    return (
      <LegalPage
        title="Authorization failed"
        intro={`The account was not connected to ${uploader.name}.`}
      >
        <LegalSection heading="Details">
          <p className="font-mono text-sm">{error}</p>
          {error_description ? <p>{error_description}</p> : null}
        </LegalSection>
      </LegalPage>
    )
  }

  if (!code) {
    return (
      <LegalPage
        title="Authorization"
        intro={`This page receives the sign-in result for ${uploader.name}. Start the sign-in from the uploader to use it.`}
      >
        {null}
      </LegalPage>
    )
  }

  return (
    <LegalPage
      title="Account connected"
      intro={`Copy this code and paste it into ${uploader.name} to finish connecting. It expires in a few minutes and works only once.`}
    >
      <LegalSection heading="Authorization code">
        <p className="break-all rounded-md border border-current/20 p-4 font-mono text-sm text-ink">
          {code}
        </p>
        {state ? <p className="font-mono text-xs">state: {state}</p> : null}
        <button
          type="button"
          onClick={copy}
          className="rounded-md border border-current/30 px-4 py-2 text-sm font-medium text-ink hover:opacity-80"
        >
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </LegalSection>
    </LegalPage>
  )
}
