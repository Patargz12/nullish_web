import { createFileRoute } from '@tanstack/react-router'

import { LegalPage, LegalSection } from '../components/layout/LegalPage'
import { site } from '../config/site'

export const Route = createFileRoute('/privacy')({
  component: Privacy,
  head: () => ({
    meta: [{ title: 'Privacy Policy | Nullish' }],
  }),
})

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This page is intended to describe what information Nullish handles, why it is handled, and who else is involved in fulfilling an order. The sections below outline the topics this policy needs to cover."
    >
      <LegalSection heading="Automation and platform APIs">
        <p>
          Part of this shop runs on an automated pipeline that connects to Etsy,
          Printify, and Pinterest through their official, publicly documented
          APIs. When an order is placed, the details needed to produce and
          deliver it (the item, the size, and the delivery address) are passed
          to Printify so the item can be printed and dispatched. Pinterest is
          used only to publish our own product images and listing links as pins;
          no customer, order, or payment information is ever sent there. The
          pipeline moves only the data a given task actually requires.
        </p>
        <p>
          We use those API endpoints strictly as each platform intends: within
          the published developer terms, the documented endpoints, and the rate
          limits and data-handling rules each one sets. We do not scrape any of
          these sites, do not call private or undocumented endpoints, and do not
          retain or repurpose information drawn from them for anything beyond
          fulfilling and supporting your order and publishing our own listings.
          Access credentials are held by Nullish and are not shared onward.
        </p>
        <p>
          We treat this access as a privilege each platform extends to us, and
          we intend to keep it in good standing. Every call the pipeline makes
          is one we would be comfortable having Etsy, Printify, or Pinterest
          look at directly: no attempt to work around a restriction, no volume
          beyond what genuine shop activity calls for, and nothing that degrades
          the service for anyone else using it. Where our automation and a
          platform's rules could ever be read as being in tension, their rules
          take precedence. Data held on their systems remains governed by their
          own privacy policies.
        </p>
        {/*
          TODO: before publishing, confirm and state plainly what the pipeline
          itself stores outside Etsy/Printify (order IDs, logs, error traces),
          where it runs, and how long any of it is kept. That is the one part of
          this section a reader cannot verify from the platforms' own policies.
        */}
      </LegalSection>
      <LegalSection heading="Information we collect">
        <p>
          Orders are placed and paid for on Etsy rather than on this site, so
          order and payment details are collected and held by Etsy under their
          own policies. This site itself is a storefront and does not run its
          own checkout.
        </p>
        <p>
          Information may also reach us directly when you choose to send it, for
          example by emailing us with a question or a design suggestion.
        </p>
      </LegalSection>

      <LegalSection heading="How information is used">
        <p>
          Information is used to fulfil and support orders and to respond to
          messages you send us. This section should also state whether any
          information is used for marketing, and how to opt out if so.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party services">
        <p>
          Fulfilment involves two third parties. <strong>Etsy</strong> hosts the
          storefront and handles checkout and payment. <strong>Printify</strong>{' '}
          and its print providers produce each item and arrange delivery. Both
          hold information about your order on their own systems, under their
          own policies:{' '}
          <a
            href="https://www.etsy.com/legal/privacy/"
            target="_blank"
            rel="noreferrer"
            className="text-accent underline underline-offset-4 hover:text-ink"
          >
            Etsy Privacy Policy
          </a>{' '}
          and{' '}
          <a
            href="https://printify.com/privacy-policy/"
            target="_blank"
            rel="noreferrer"
            className="text-accent underline underline-offset-4 hover:text-ink"
          >
            Printify Privacy Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Cookies and analytics">
        <p>
          This section should state which cookies or analytics tools this site
          sets, what they are used for, and how visitors can decline them.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices and data requests">
        <p>
          This section should describe how to request access to, correction of,
          or deletion of information, and how long requests take to process.
          Applicable rights vary by region and need review by a qualified
          professional.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about this policy or a data request can be sent to{' '}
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
