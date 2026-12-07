import { Link, createFileRoute } from '@tanstack/react-router'

import {
  ExternalLink,
  LegalList,
  LegalPage,
  LegalSection,
  LegalSubsection,
  legalLinkClass,
} from '../components/layout/LegalPage'
import { legalLastUpdated, policyLinks, site, uploader } from '../config/site'

export const Route = createFileRoute('/terms')({
  component: Terms,
  head: () => ({
    meta: [
      { title: 'Terms of Service | Nullish' },
      {
        name: 'description',
        content: `The terms that apply to the Nullish website, Nullish products bought on Etsy, and ${uploader.name}, our internal tool for publishing Nullish videos to our own social accounts.`,
      },
    ],
  }),
})

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated={legalLastUpdated}
      intro={`These terms apply when you use this website, buy a Nullish product, or interact with ${uploader.name}, the tool Nullish uses to publish its own videos. By using any of them, you agree to these terms. If you do not agree, please do not use them.`}
    >
      <LegalSection heading="About these terms">
        <p>
          &ldquo;Nullish&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
          &ldquo;our&rdquo; refer to the Nullish apparel shop and its operator.
          &ldquo;You&rdquo; means anyone who visits this site, buys a Nullish
          product, or connects an account to {uploader.name}. Our{' '}
          <Link to="/privacy" className={legalLinkClass}>
            Privacy Policy
          </Link>{' '}
          explains how we handle information and forms part of these terms.
        </p>
      </LegalSection>

      <LegalSection heading="Orders and acceptance">
        <p>
          Nullish products are sold through our Etsy shop. This site is a
          storefront only and does not take orders or payments. Every purchase
          is completed on Etsy, and Etsy&apos;s own buyer terms also apply to
          that transaction.
        </p>
        <p>
          An order is accepted once Etsy confirms it. If a listing shows an
          obvious pricing error, or an item turns out to be unavailable after
          you order it, we may cancel the order. Any payment you made for a
          cancelled order is refunded in full through Etsy.
        </p>
      </LegalSection>

      <LegalSection heading="Shipping and returns">
        <p>
          Every item is printed on demand after you order it, so there is a
          short production window before it ships, followed by the
          carrier&apos;s transit time. The current production and delivery
          estimates are shown on the Etsy listing at checkout, and that listing
          is always the most up-to-date source. International shipping costs and
          any duties are calculated by Etsy at checkout based on your address.
        </p>
        <p>
          Because each item is made to order, returns and exchanges are handled
          case by case through Etsy. If your item arrives damaged, misprinted,
          or not as described on the listing, message us through Etsy or by
          email and we will arrange a replacement or a refund.
        </p>
      </LegalSection>

      <LegalSection heading="Intellectual property">
        <p>
          The Nullish name, the Nullish mark, this website, and the artwork
          printed on our products are original work owned by Nullish. Buying a
          product lets you wear, use, gift or resell that physical item. It does
          not give you any right to copy, reproduce, print, or sell our designs
          or brand on anything else.
        </p>
        <p>
          If you believe something we sell or publish infringes your rights,
          email us at{' '}
          <a href={`mailto:${site.email}`} className={legalLinkClass}>
            {site.email}
          </a>{' '}
          with details of the work and where it appears. We will look into it
          and respond promptly.
        </p>
      </LegalSection>

      <LegalSection heading="Acceptable use of this site">
        <p>
          You may browse this site and share links to it. You must not use it
          for anything unlawful, try to gain unauthorised access to it or the
          systems behind it, interfere with how it works, overload it with
          automated requests, or scrape or copy its content in bulk. We may
          block access for anyone who misuses the site.
        </p>
      </LegalSection>

      <LegalSection heading={uploader.name} id={uploader.anchor}>
        <LegalSubsection heading={`What ${uploader.name} is`}>
          <p>
            {uploader.name} is a private publishing tool that Nullish runs on
            its own computer. It uploads short animated explainer videos made by
            Nullish to accounts that Nullish owns. It currently publishes to our
            YouTube channel, and will also publish to our Facebook Page,
            Instagram professional account and TikTok account. It is not a
            hosted service, it has no public sign-up, and it is used only with
            Nullish-owned accounts. This website does not run any part of it.
            You can read more about it on our{' '}
            <Link to="/studio" className={legalLinkClass}>
              studio page
            </Link>
            .
          </p>
        </LegalSubsection>

        <LegalSubsection heading="Connecting accounts">
          <p>
            Accounts are connected only through each platform&apos;s official
            OAuth sign-in: Google for YouTube, Facebook Login for Facebook and
            Instagram, and Login Kit for TikTok. The account holder signs in
            directly with the platform and approves the requested permissions
            there. {uploader.name} never sees, asks for, or stores passwords.
          </p>
        </LegalSubsection>

        <LegalSubsection heading="Content">
          <p>
            Everything published through {uploader.name} must be owned by
            Nullish or properly licensed, including all footage, animation,
            music, sound effects and voice. Content must also comply with the
            rules of the platform it is published to.
          </p>
        </LegalSubsection>

        <LegalSubsection heading="Prohibited use">
          <p>{uploader.name} must not be used to:</p>
          <LegalList>
            <li>post spam, or repetitive or misleading content;</li>
            <li>
              create artificial engagement, such as fake views, likes, follows
              or comments;
            </li>
            <li>scrape or collect data about other users or accounts;</li>
            <li>
              get around a platform&apos;s rate limits, upload limits,
              restrictions or technical protections;
            </li>
            <li>
              publish to any account that Nullish does not own or control.
            </li>
          </LegalList>
        </LegalSubsection>

        <LegalSubsection heading="Platform terms">
          <p>
            {`By using ${uploader.name}, you agree to be bound by the YouTube Terms of Service (`}
            <ExternalLink href={policyLinks.youtubeTerms}>
              {policyLinks.youtubeTerms}
            </ExternalLink>
            {').'}
          </p>
          <p>
            Use of {uploader.name} with other platforms must also follow their
            terms:
          </p>
          <LegalList>
            <li>
              <ExternalLink href={policyLinks.metaTerms}>
                Meta Terms
              </ExternalLink>{' '}
              (Facebook)
            </li>
            <li>
              <ExternalLink href={policyLinks.instagramTerms}>
                Instagram Terms of Use
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={policyLinks.tiktokTerms}>
                TikTok Terms of Service
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={policyLinks.tiktokGuidelines}>
                TikTok Community Guidelines
              </ExternalLink>
            </li>
          </LegalList>
        </LegalSubsection>

        <LegalSubsection heading="Disconnecting">
          <p>
            Access can be removed at any time from the platform itself. For
            Google, remove it in your Google Account&apos;s{' '}
            <ExternalLink href={policyLinks.googlePermissions}>
              third-party connections
            </ExternalLink>
            . For Facebook, go to Settings &amp; privacy → Settings → Apps and
            websites. For Instagram, go to Settings → Apps and websites. For
            TikTok, go to Settings and privacy → Security &amp; permissions →
            Apps and services permissions. You can also email{' '}
            <a href={`mailto:${site.email}`} className={legalLinkClass}>
              {site.email}
            </a>{' '}
            to have access removed and the related data deleted. See our{' '}
            <Link to="/privacy" className={legalLinkClass}>
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link to="/data-deletion" className={legalLinkClass}>
              Data Deletion Instructions
            </Link>{' '}
            for details.
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection heading="Disclaimer">
        <p>
          This website, its content and {uploader.name} are provided &ldquo;as
          is&rdquo; and &ldquo;as available&rdquo;. To the fullest extent
          permitted by law, we make no warranties of any kind, whether express
          or implied, including warranties of merchantability, fitness for a
          particular purpose, and non-infringement. We do not guarantee that the
          site will always be available, uninterrupted or free of errors.
        </p>
        <p>
          Nothing in this section affects the legal rights you have as a
          consumer when you buy a product, including the right to receive goods
          that match their description and are free from defects.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          To the fullest extent permitted by law, Nullish is not liable for any
          indirect, incidental, special, consequential or punitive loss, or for
          any loss of profits, revenue, data or goodwill, arising from your use
          of this website, our products or {uploader.name}.
        </p>
        <p>
          Our total liability for any claim relating to a product is limited to
          the amount you paid for that product. Nothing in these terms limits or
          excludes liability that cannot be limited or excluded by law, such as
          liability for fraud, or for death or personal injury caused by
          negligence.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p>
          These terms are governed by the laws of the Republic of the
          Philippines. Any dispute arising from them is subject to the
          jurisdiction of the courts of the Philippines. If you are a consumer,
          this does not take away any mandatory protections given to you by the
          laws of the country where you live.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We may update these terms from time to time, for example when we
          change how the shop or {uploader.name} works, or when the law requires
          it. The &ldquo;Last updated&rdquo; date at the top of this page shows
          when they last changed. The version published here when you place an
          order or use the site is the one that applies. Using the site after a
          change means you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about these terms can be sent to{' '}
          <a href={`mailto:${site.email}`} className={legalLinkClass}>
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
