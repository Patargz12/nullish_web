/**
 * Single source of truth for every outbound link on the site.
 *
 * TODO: replace all placeholder values below with the real URLs before launch.
 * Nothing else in the codebase hardcodes an external destination.
 */
export const site = {
  name: 'Nullish',
  tagline: 'Apparel for people who read stack traces for fun.',
  description:
    'Print-on-demand apparel for the AI-native generation. Designs for anyone living the prompt-and-pray life.',

  // TODO: real Etsy shop URL
  etsyStore: 'https://www.etsy.com/shop/nullish',
  // Direct listing links. Canonical /listing/<id>/<slug> form only — the
  // tracking params Etsy appends when browsing (pf_from, ref, logging_key)
  // would misattribute this traffic as coming from the shop home page.
  etsyTees:
    'https://www.etsy.com/listing/4529259987/powered-by-overthinking-exe-shirt-funny',
  etsyHoodies:
    'https://www.etsy.com/listing/4545634438/ai-overthinking-sweatshirt-funny-robot',

  email: 'nullish24@gmail.com',

  // Optional community link (§4.5). Set to a URL to render it, leave null to hide.
  discord: null as string | null,
} as const

/**
 * Social profiles rendered in the footer. Set one to `null` to hide it rather
 * than shipping a dead link.
 */
export const socials = {
  instagram: 'https://www.instagram.com/nullish_tech/' as string | null,
  pinterest: 'https://ph.pinterest.com/nullish24' as string | null,
}

/**
 * The publishing tool reviewed by Google, Meta and TikTok. The name must match
 * the one registered with each platform, so it lives here and nowhere else.
 */
export const uploader = {
  name: 'Nullish Content Automation',
  /** Section id on /privacy and /terms, e.g. /privacy#content-automation. */
  anchor: 'content-automation',
} as const

/** Shown at the top of /terms, /privacy and /data-deletion. */
export const legalLastUpdated = '7 December 2026'

/** Third-party policies the legal pages cite. */
export const policyLinks = {
  etsyPrivacy: 'https://www.etsy.com/legal/privacy/',
  printifyPrivacy: 'https://printify.com/privacy-policy/',
  youtubeTerms: 'https://www.youtube.com/t/terms',
  googlePrivacy: 'https://policies.google.com/privacy',
  googlePermissions: 'https://myaccount.google.com/permissions',
  googleApiUserDataPolicy:
    'https://developers.google.com/terms/api-services-user-data-policy',
  metaTerms: 'https://www.facebook.com/terms',
  metaPrivacy: 'https://www.facebook.com/privacy/policy',
  instagramTerms: 'https://help.instagram.com/581066165581870',
  tiktokTerms: 'https://www.tiktok.com/legal/terms-of-service',
  tiktokGuidelines: 'https://www.tiktok.com/community-guidelines',
  tiktokPrivacy: 'https://www.tiktok.com/legal/privacy-policy',
} as const

export const navLinks = [
  { label: 'Products', hash: 'products' },
  { label: 'About', hash: 'about' },
  { label: 'FAQ', hash: 'faq' },
  { label: 'Contact', hash: 'contact' },
] as const
