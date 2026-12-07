import { Link, createFileRoute } from '@tanstack/react-router'

import {
  ExternalLink,
  LegalList,
  LegalPage,
  LegalSection,
  legalLinkClass,
} from '../components/layout/LegalPage'
import { legalLastUpdated, policyLinks, site, uploader } from '../config/site'

const deletionSubject = 'Delete my data'

export const Route = createFileRoute('/data-deletion')({
  component: DataDeletion,
  head: () => ({
    meta: [
      { title: 'Data Deletion Instructions | Nullish' },
      {
        name: 'description',
        content: `How to have the data held by ${uploader.name} deleted, and how to revoke its access on YouTube, Facebook, Instagram and TikTok.`,
      },
    ],
  }),
})

function DataDeletion() {
  return (
    <LegalPage
      title="Data Deletion Instructions"
      lastUpdated={legalLastUpdated}
      intro={`${uploader.name} is the private tool Nullish uses to publish its own videos to its own accounts: YouTube today, with Facebook, Instagram and TikTok to follow. This page explains what it holds and how to have that data deleted.`}
    >
      <LegalSection heading="What data is held">
        <p>
          {uploader.name} stores the following, only on the operator&apos;s own
          computer:
        </p>
        <LegalList>
          <li>OAuth access and refresh tokens for each connected account;</li>
          <li>the connected account&apos;s ID and display name;</li>
          <li>
            the IDs, titles, descriptions and tags of the videos it uploads;
          </li>
          <li>the basic post status the platform returns after an upload.</li>
        </LegalList>
        <p>
          It is never stored on this website, sold, or shared. The{' '}
          <Link to="/privacy" hash={uploader.anchor} className={legalLinkClass}>
            Privacy Policy
          </Link>{' '}
          has the full details.
        </p>
      </LegalSection>

      <LegalSection heading="How to request deletion">
        <p>
          Email{' '}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(deletionSubject)}`}
            className={legalLinkClass}
          >
            {site.email}
          </a>{' '}
          with the subject &ldquo;{deletionSubject}&rdquo;. Include the name of
          the account or channel the request is about, and the platform it is on
          (YouTube, Facebook, Instagram or TikTok).
        </p>
      </LegalSection>

      <LegalSection heading="Revoke access directly">
        <p>
          You can also remove {uploader.name}&apos;s access yourself at any
          time. Revoking access stops it from using the account immediately, and
          the related data is then deleted within 30 days.
        </p>
        <LegalList>
          <li>
            <strong>Google / YouTube:</strong> remove {uploader.name} from your
            Google Account&apos;s{' '}
            <ExternalLink href={policyLinks.googlePermissions}>
              third-party connections
            </ExternalLink>{' '}
            ({policyLinks.googlePermissions}).
          </li>
          <li>
            <strong>Facebook:</strong> Settings &amp; privacy → Settings → Apps
            and websites, then remove {uploader.name}.
          </li>
          <li>
            <strong>Instagram:</strong> Settings → Apps and websites, then
            remove {uploader.name}.
          </li>
          <li>
            <strong>TikTok:</strong> Settings and privacy → Security &amp;
            permissions → Apps and services permissions, then remove{' '}
            {uploader.name}.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection heading="What happens next">
        <p>
          All data {uploader.name} holds for the account is deleted within 30
          days of your request, or of access being revoked. When you email a
          request, we confirm by email once the deletion is complete.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
