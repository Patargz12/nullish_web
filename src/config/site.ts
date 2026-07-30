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

export const navLinks = [
  { label: 'Products', hash: 'products' },
  { label: 'About', hash: 'about' },
  { label: 'FAQ', hash: 'faq' },
  { label: 'Contact', hash: 'contact' },
] as const
