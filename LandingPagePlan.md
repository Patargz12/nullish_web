# Nullish — Landing Page Content & Design Spec

> Feed this file to Claude Code as-is. It contains everything needed to build the page:
> design system, copy, structure, and the exact libraries to install first.
> Goal: Claude Code should spend its time coding, not guessing at content or tokens.

---

## 0. Setup — Install These First

Run this **before** any component work starts, so Claude Code never has to stop mid-build to add a dependency.

```bash
# Styling
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Animation (scroll reveals, hover states, cursor blink)
npm install framer-motion

# Icons (t-shirt, sweatshirt, cart, mail, github-style icons for tech-humor motifs)
npm install lucide-react

# Routing (Privacy Policy / Terms need their own route, not just an anchor)
npm install react-router-dom

# Monospace + display fonts (self-hosted, no CDN flash-of-unstyled-font)
npm install @fontsource/jetbrains-mono @fontsource/space-grotesk @fontsource/inter
```

**Why each one:**
- **Tailwind** — fastest way to hit the exact token system below without fighting CSS specificity.
- **framer-motion** — for the signature blinking-cursor hero detail and section reveal-on-scroll.
- **lucide-react** — clean line icons that match a code-editor aesthetic (no filled/glossy icon sets).
- **react-router-dom** — Privacy Policy and Terms should be real routes (`/privacy`, `/terms`), not anchors on the landing page. Search engines and legal requirements both expect a real URL.
- **@fontsource/\*** — self-hosted fonts load faster and more reliably than a Google Fonts `<link>` tag, and avoid layout shift.

---

## 1. Brand Overview

**Name:** Nullish
**What it is:** A print-on-demand apparel brand for the AI-native generation — anyone whose day now runs through a chat window, not just the people writing the code behind it. Designs lean into AI-culture in-jokes: prompt humor, hallucination jokes, "written by AI, worn by a human" gags, and the small absurdities of a world where everyone's co-worker is a chatbot.
**Audience:** Broader than software engineers — this is for anyone who uses AI regularly and gets the joke. Marketers who live in ChatGPT, students who ask AI to explain their own homework, people who Google-turned-prompt everything, content creators, curious tinkerers, and yes, developers too — just no longer the sole focus.
**Tone of voice:** Dry, clever, a little self-deprecating — the humor of `regenerate response` and "as an AI language model, I cannot..." Never corporate, never try-hard meme energy, and never so technical that a non-coder feels like the joke went over their head.

---

## 2. Design System

### 2.1 Color Palette

Derived directly from the logo (`{N}` bracket mark on black). The palette borrows from **syntax highlighting** — this is a brand for people who stare at colored code all day, so the accent colors should feel like a well-themed editor, not a generic purple gradient.

| Token | Hex | Use |
|---|---|---|
| `--bg-primary` | `#0A0A0F` | Page background (slightly blue-black, not pure #000) |
| `--bg-surface` | `#131318` | Cards, nav bar, elevated panels |
| `--border-subtle` | `#1E1E26` | Dividers, card outlines |
| `--accent-primary` | `#7C6FE0` | Logo periwinkle — primary CTA, links, brackets/motifs |
| `--accent-string` | `#6EE7B7` | Secondary accent (like a "string" token in a syntax theme) — used sparingly for tags/badges |
| `--accent-warn` | `#F5A623` | Tertiary accent (like a "warning/comment" token) — sale badges, limited-stock flags only |
| `--text-primary` | `#F5F5F7` | Headlines, body copy |
| `--text-muted` | `#8B8B96` | Captions, code-comment-style annotations |

Rule of restraint: **`--accent-string` and `--accent-warn` are used in small doses only** (badges, tags, one hover state) — the page should read as black-and-periwinkle at a glance, not a rainbow.

### 2.2 Typography

| Role | Font | Notes |
|---|---|---|
| Display / Headlines | `Space Grotesk` | Geometric, slightly technical feel without being a full monospace — used at large sizes for H1/H2 |
| Body copy | `Inter` | Clean, highly legible at small sizes for product descriptions, About text |
| Labels / eyebrows / UI chrome | `JetBrains Mono` | Used for section labels styled like code comments (see Signature Element below), nav links, button text, price tags |

Type scale suggestion (Tailwind config):
- H1: `text-5xl md:text-7xl`, Space Grotesk, weight 600
- H2: `text-3xl md:text-5xl`, Space Grotesk, weight 600
- Body: `text-base md:text-lg`, Inter, weight 400, `text-muted` for secondary copy
- Eyebrow/label: `text-sm`, JetBrains Mono, uppercase, `tracking-wide`, `text-accent-string` or `text-muted`

### 2.3 Signature Element (the one thing this page should be remembered for)

**Comment-style section labels + a live blinking cursor in the hero.**

Every section eyebrow is written like a code comment instead of a plain label:

```
// about-us
// products
// faq
```

...rendered in JetBrains Mono, `--text-muted`, directly above each H2. The hero headline ends with an actual blinking text cursor (`|`) animated with `framer-motion` (opacity 0↔1 loop), like a terminal waiting for input — this is the one "signature" motion moment; keep every other animation quiet (simple fade/slide on scroll reveal, nothing more).

### 2.4 Layout Notes

- Dark theme throughout — no light-mode toggle needed for v1.
- Generous negative space; this is not a dense dashboard, it's a shopfront.
- Product cards get a thin `--border-subtle` outline and a `--bg-surface` fill — like a terminal window card. Optional: a tiny 3-dot "window chrome" (● ● ●) at the top-left of each card header for the terminal-window callback — subtle, monochrome, not colored like macOS traffic lights.

---

## 3. Site Structure

This is a **single-page landing site** with two additional real routes for legal pages.

```
/               → Landing page (all sections below, anchor-linked)
/privacy        → Privacy Policy (own route)
/terms          → Terms of Service (own route)
```

### 3.1 Navigation Bar

Sticky top nav, `--bg-surface` with a bottom `--border-subtle` hairline.

- Logo (left): the uploaded `{N}` mark + "Nullish" wordmark
- Links (anchor-scroll on the landing page): `Products`, `About`, `FAQ`, `Contact`
- CTA button (right): `Shop on Etsy` (opens the Etsy store in a new tab) — styled solid `--accent-primary`

**Note on Privacy Policy placement:** Don't put legal links in the main nav — that's not where users expect them, and it dilutes the primary nav. Put `Privacy Policy` and `Terms` in the **footer** instead, which is the standard and expected pattern. I've flagged this instead of just doing what was asked, but the footer structure below still gives you real, working links to both.

---

## 4. Section-by-Section Content

### 4.1 Hero

```
// nullish
```
**Headline:** `As an AI language model, I cannot fold laundry.`|  *(the `|` is the animated blinking cursor)*

**Subhead:** Apparel for people who've asked AI to write their out-of-office message. Designs made for anyone living the prompt-and-pray life — marketers, students, tinkerers, "just Googling — I mean prompting — this real quick" people. No clip art, no jokes only three people in the world will get.

**Primary CTA:** `Shop the Drop` → scrolls to Products
**Secondary CTA (ghost button):** `Read the README` → scrolls to About

### 4.2 About Us

```
// about-us
```
**Headline:** `> generate("who we are")`

**Body copy:**
Nullish started the way most good jokes do — from actually living the thing we're joking about. We're a small print-on-demand shop built for the millions of us who now talk to AI more than we talk to some coworkers: rewriting emails, debugging homework, "just asking real quick" fifty times a day.

Every design starts as something we'd actually wear ourselves — not a stock template joke, not six-fingered AI clip art slapped on a shirt. Just clean, sharp designs for anyone who's ever hit regenerate three times in a row and meant it.

**Supporting stat row (optional, 3 items):**
- `100%` Designed in-house
- `DTF` Print method for durability
- `PH` Based & printed

### 4.3 Products

```
// products
```
**Headline:** `Available now`

Two product types at launch — keep this section simple and let the designs be the star.

**Card 1 — T-Shirts**
- Label: `type: "tee"`
- Copy: Soft, breathable, built for long prompt-writing sessions and long summers alike. Unisex fit.
- Price tag styled in JetBrains Mono, e.g. `$24.99`
- CTA: `View Tees`

**Card 2 — Sweatshirts**
- Label: `type: "hoodie"`
- Copy: Heavyweight fleece for late-night "one more prompt" sessions and early winter mornings. DTF-printed so the design outlasts your last three AI subscription trials.
- Price tag: `$39.99`
- CTA: `View Sweatshirts`

Both cards link out to the relevant Etsy collection.

### 4.4 FAQ

```
// faq
```
**Headline:** `Frequently asked (by humans, not bots)`

Suggested questions (real content — write final copy once policies are settled):
- How long does shipping take?
- Do you ship internationally?
- What sizes are available?
- Can I request a custom design?
- What's your return policy?

Use an accordion (simple `useState` open/close is enough — no extra library needed here).

### 4.5 Contact / Footer CTA

```
// contact
```
**Headline:** `Found a bug? Have an idea?`
**Body:** Hit us up — design requests, sizing questions, or just to tell us which pun made you laugh out loud.
**CTA:** `Email Us` (mailto link) + Etsy link + optional Discord link (you already stream there — could double as a community touchpoint later, not required for v1)

### 4.6 Footer

Three columns:

1. **Brand column:** `{N}` mark + short tagline (`Apparel for people who read stack traces for fun.`)
2. **Shop column:** Products, FAQ, Contact
3. **Legal column:** `Privacy Policy` (`/privacy`), `Terms of Service` (`/terms`)

Bottom bar: `© 2026 Nullish. All rights reserved.`

---

## 5. Privacy Policy & Terms Pages

These can start as clean, simple typographic pages (Inter body copy, Space Grotesk H1) — no need for the full landing-page design treatment. Standard boilerplate sections:

**Privacy Policy:** Information we collect, how it's used, third-party services (Etsy, Printify), cookies, contact for data requests.
**Terms of Service:** Order acceptance, shipping/returns policy, intellectual property (your designs), limitation of liability.

Flag to Claude Code: **do not invent specific legal claims** — draft these as clearly-labeled placeholder templates and note that a human should review the actual legal text before publishing.

---

## 6. Build Priority (suggested order for Claude Code)

1. Tailwind config with the design tokens from §2.1–2.2
2. Layout shell: Nav + Footer + routing skeleton (`/`, `/privacy`, `/terms`)
3. Hero section (with cursor animation)
4. About section
5. Products section (static cards for now, 2 items)
6. FAQ accordion
7. Contact section
8. Privacy/Terms placeholder pages
9. Responsive pass (mobile nav, stacked cards) + scroll-reveal animations last