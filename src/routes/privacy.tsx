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

export const Route = createFileRoute('/privacy')({
  component: Privacy,
  head: () => ({
    meta: [
      { title: 'Privacy Policy | Nullish' },
      {
        name: 'description',
        content: `What information Nullish handles for its Etsy shop and for ${uploader.name}, how it is used and stored, and how to ask for it to be deleted.`,
      },
    ],
  }),
})

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated={legalLastUpdated}
      intro={`This policy explains what information Nullish handles, why, where it is kept, and who else is involved: for this website, for orders placed through our Etsy shop, and for ${uploader.name}, the tool we use to publish our own videos to our own social accounts.`}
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
        <p>
          The pipeline runs on the operator&apos;s own computer, not on this
          website. It keeps only the order IDs and logs needed to fulfil and
          support your order, and deletes them within 30 days of a deletion
          request.
        </p>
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
        <p>
          Information handled by {uploader.name} is described separately{' '}
          <a href={`#${uploader.anchor}`} className={legalLinkClass}>
            below
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="How information is used">
        <p>
          Information is used only to fulfil and support orders, to respond to
          messages you send us, and, for {uploader.name}, to publish our own
          videos to our own accounts. We do not use any of it for marketing: we
          do not run a mailing list, we do not send promotional emails, and we
          do not use your information for advertising or profiling. We never
          sell your information.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party services">
        <p>
          Fulfilment involves two third parties. <strong>Etsy</strong> hosts the
          storefront and handles checkout and payment. <strong>Printify</strong>{' '}
          and its print providers produce each item and arrange delivery. Both
          hold information about your order on their own systems, under their
          own policies:{' '}
          <ExternalLink href={policyLinks.etsyPrivacy}>
            Etsy Privacy Policy
          </ExternalLink>{' '}
          and{' '}
          <ExternalLink href={policyLinks.printifyPrivacy}>
            Printify Privacy Policy
          </ExternalLink>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Cookies and analytics">
        <p>
          This site sets no cookies and uses no analytics, advertising or
          tracking tools. There are no third-party scripts, pixels or embeds
          that follow you between sites, so there is nothing to opt out of.
        </p>
        <p>
          Like any website, the company that hosts this site may keep standard
          server logs, such as IP address, browser type and the page requested,
          to keep the site secure and running. We do not use those logs to
          identify or profile visitors.
        </p>
      </LegalSection>

      <LegalSection heading={uploader.name} id={uploader.anchor}>
        <p>
          {uploader.name} is a private publishing tool that Nullish runs on its
          own computer. It uploads short animated explainer videos made by
          Nullish to accounts that Nullish owns. It currently publishes to our
          YouTube channel, and will also publish to our Facebook Page, Instagram
          professional account and TikTok account. It has no public sign-up, and
          this website does not run any part of it. Accounts are connected only
          through each platform&apos;s official OAuth sign-in, so we never see
          or store passwords.{' '}
          <strong>{uploader.name} uses YouTube API Services.</strong>
        </p>
        <p>It handles only this information:</p>
        <LegalList>
          <li>OAuth access and refresh tokens for each connected account;</li>
          <li>the connected account&apos;s ID and display name;</li>
          <li>
            the IDs, titles, descriptions and tags of the videos it uploads;
          </li>
          <li>the basic post status the platform returns after an upload.</li>
        </LegalList>
        <p>
          This information is stored only on the operator&apos;s own computer.
          It is not stored on this website, is never sold or shared with anyone,
          and is not used for advertising or analytics. Tokens are kept until
          access is revoked. Upload records are kept for as long as the video
          stays published. Everything is deleted within 30 days of a deletion
          request or of access being revoked. See our{' '}
          <Link to="/data-deletion" className={legalLinkClass}>
            Data Deletion Instructions
          </Link>
          .
        </p>

        <LegalSubsection heading="YouTube (Google)">
          <p>
            <strong>Data received:</strong> OAuth tokens for the youtube.upload
            permission, the channel ID and name, and the ID and processing
            status of each video uploaded.
          </p>
          <p>
            <strong>Used for:</strong> uploading Nullish videos, with their
            titles, descriptions and tags, to the Nullish YouTube channel, and
            confirming that each upload succeeded. Nothing else.
          </p>
          <p>
            <strong>Stored and kept:</strong> on the operator&apos;s computer
            only. Tokens are kept until access is revoked, and upload records
            for as long as the video stays published. Everything is deleted
            within 30 days of a request or of access being revoked. This data is
            never shared or sold.
          </p>
          <p>
            {`${uploader.name}'s use and transfer of information received from Google APIs will adhere to the Google API Services User Data Policy (`}
            <ExternalLink href={policyLinks.googleApiUserDataPolicy}>
              {policyLinks.googleApiUserDataPolicy}
            </ExternalLink>
            {'), including the Limited Use requirements.'}
          </p>
          <p>
            Google&apos;s handling of your data is covered by the{' '}
            <ExternalLink href={policyLinks.googlePrivacy}>
              Google Privacy Policy
            </ExternalLink>
            . To revoke access, remove {uploader.name} from your Google
            Account&apos;s{' '}
            <ExternalLink href={policyLinks.googlePermissions}>
              third-party connections
            </ExternalLink>{' '}
            ({policyLinks.googlePermissions}).
          </p>
        </LegalSubsection>

        <LegalSubsection heading="Facebook and Instagram (Meta)">
          <p>
            <strong>Data received:</strong> OAuth tokens for the
            pages_manage_posts, pages_read_engagement, instagram_basic and
            instagram_content_publish permissions, the Facebook Page and
            Instagram account IDs and names, and the ID and status of each post
            published.
          </p>
          <p>
            <strong>Used for:</strong> publishing Nullish videos to the Nullish
            Facebook Page and Instagram professional account, and confirming
            that each post succeeded. Nothing else.
          </p>
          <p>
            <strong>Stored and kept:</strong> on the operator&apos;s computer
            only, on the same terms as above. This data is never shared or sold.
          </p>
          <p>
            To revoke access on Facebook, go to Settings &amp; privacy →
            Settings → Apps and websites and remove {uploader.name}. On
            Instagram, go to Settings → Apps and websites. Meta&apos;s handling
            of your data is covered by the{' '}
            <ExternalLink href={policyLinks.metaPrivacy}>
              Meta Privacy Policy
            </ExternalLink>
            .
          </p>
        </LegalSubsection>

        <LegalSubsection heading="TikTok">
          <p>
            <strong>Data received:</strong> OAuth tokens for the
            user.info.basic, video.upload and video.publish permissions, the
            account&apos;s ID and display name, and the ID and status of each
            video published.
          </p>
          <p>
            <strong>Used for:</strong> publishing Nullish videos to the Nullish
            TikTok account and confirming that each post succeeded. Nothing
            else.
          </p>
          <p>
            <strong>Stored and kept:</strong> on the operator&apos;s computer
            only, on the same terms as above. This data is never shared or sold.
          </p>
          <p>
            To revoke access, go to TikTok Settings and privacy → Security &amp;
            permissions → Apps and services permissions and remove{' '}
            {uploader.name}. TikTok&apos;s handling of your data is covered by
            the{' '}
            <ExternalLink href={policyLinks.tiktokPrivacy}>
              TikTok Privacy Policy
            </ExternalLink>
            .
          </p>
        </LegalSubsection>
      </LegalSection>

      <LegalSection heading="Your choices and data requests">
        <p>
          You can ask us at any time for a copy of the information we hold about
          you, to correct it, or to delete it. Email{' '}
          <a href={`mailto:${site.email}`} className={legalLinkClass}>
            {site.email}
          </a>{' '}
          with your request and enough detail for us to find the information,
          such as your Etsy order number or the account name involved. We
          respond to every request within 30 days. Order and payment details
          held by Etsy can also be managed through your Etsy account.
        </p>
        <p>
          For {uploader.name}, see the{' '}
          <Link to="/data-deletion" className={legalLinkClass}>
            Data Deletion Instructions
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <p>
          We will update this policy if what we collect or how we use it
          changes. The &ldquo;Last updated&rdquo; date at the top of this page
          shows when it last changed.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p>
          Questions about this policy or a data request can be sent to{' '}
          <a href={`mailto:${site.email}`} className={legalLinkClass}>
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
