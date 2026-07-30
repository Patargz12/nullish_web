import { createFileRoute } from '@tanstack/react-router'

import { LegalPage, LegalSection } from '../components/layout/LegalPage'
import { site } from '../config/site'

export const Route = createFileRoute('/terms')({
  component: Terms,
  head: () => ({
    meta: [{ title: 'Terms of Service | Nullish' }],
  }),
})

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="This page is intended to set out the terms that apply when you browse this site or buy a Nullish product. The sections below outline the topics these terms need to cover."
    >
      <LegalSection heading="Orders and acceptance">
        <p>
          Purchases are completed on Etsy, and the marketplace&apos;s own buyer
          terms govern the transaction. This section should state when an order
          is treated as accepted, how pricing and availability errors are
          handled, and under what circumstances an order may be cancelled.
        </p>
      </LegalSection>

      <LegalSection heading="Shipping and returns">
        <p>
          Items are printed on demand, which affects both how quickly an order
          ships and how returns are handled. This section should set out
          production and delivery expectations, the returns and exchange
          process, and how damaged or misprinted items are resolved. No specific
          timeframe is stated here because none has been finalised.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          The Nullish name, the brand mark, and the artwork printed on the
          products are original work owned by Nullish. This section should
          describe what buyers may and may not do with that artwork, and how to
          report suspected infringement.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use of this site">
        <p>
          This section should describe what constitutes acceptable use of the
          site and what happens if it is misused.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          This section should set out the limits of liability that apply.
          Enforceable wording varies significantly by jurisdiction, so it must
          be drafted or reviewed by a qualified professional rather than adapted
          from a template.
        </p>
      </LegalSection>

      <LegalSection heading="Changes and contact">
        <p>
          This section should explain how changes to these terms are
          communicated. Questions can be sent to{' '}
          <a
            href={`mailto:${site.email}`}
            className="text-accent underline underline-offset-4 hover:text-ink"
          >
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
