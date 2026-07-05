# DesignQure Website — Project Context

## Overview
DesignQure is a website design agency. This repo is the marketing/lead-gen
website for the agency itself. Primary audience: US, UK, and Canada clients
(English-speaking generally). The site sells three core services — website
redesign, startup websites, Shopify/e-commerce websites — and funnels
visitors toward a "Free Website Diagnosis" contact form.

Visual direction: **bold brutalist / editorial**, with light
claymorphism-style depth (hard offset shadows, thick borders, slight
rotations) on service pages. It must read as premium, raw, sharp, and
intentional — never a generic SaaS template. Avoid soft gradients,
stock-photo-style imagery, generic rounded "SaaS cards," or corporate
polish creeping back in.

## Tech Stack
- **Build tool:** Vite 6 (`vite.config.ts`), dev server on port 3000
- **Framework:** React 19 + TypeScript, client-side only (no SSR/SSG)
- **Routing:** `react-router-dom` v7, `createBrowserRouter` in `src/App.tsx`
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` plugin + `@theme` block
  in `src/index.css` (no separate `tailwind.config.js` — v4 CSS-first config)
- **Animation:** `motion` package, always imported as `motion/react`
- **Icons:** `lucide-react`
- **Fonts:** Google Fonts import in `index.css` — Archivo Black (display),
  Inter (sans/body), Space Mono (mono/labels)
- **Forms:** Netlify Forms (`data-netlify="true"`, hidden detection form in
  `index.html`, real form posts via `fetch` to `/`)
- **No backend** beyond Netlify form handling.

## Folder Structure
```
index.html                 Static shell: meta tags, hidden Netlify form, root div
src/
  App.tsx                  Router definition (/ and /services/:slug)
  main.tsx                 React root mount
  index.css                Tailwind import, @theme tokens, global CSS rules
  pages/
    Home.tsx                One-page homepage (hero + all sections, hash-anchored)
    ServicePage.tsx          Generic template rendered for all /services/:slug routes
  data/
    servicePages.ts          All copy/content/SEO data for the 3 service pages + serviceLinks
    portfolioProjects.ts      Portfolio project list (title, image, link, status, etc.)
  components/
    layout/
      Layout.tsx              Root layout: Navbar + <Outlet/> + Footer + scroll-reset logic
      Navbar.tsx               Header nav, services dropdown, mobile menu
      Footer.tsx               Footer nav + service links
    sections/                 Homepage sections (Work, Process, About, Contact, Testimonials,
                               ContactFaq, WebsiteDiagnosis) — composed in Home.tsx
    seo/
      Seo.tsx                  Per-page <title>/description/canonical/OG tags + JSON-LD injector
    ui/
      Motion.tsx               Reveal (scroll-in fade/slide) + Parallax wrappers
      split-text.tsx           TextSplit — per-character hover-distort effect for hero words
      gooey-text-morphing.tsx  Animated rotating tagline in hero
  lib/
    utils.ts                  cn() class-merge helper (clsx + tailwind-merge)
    scroll.ts                 forceScrollTop() + scrollToSection() shared scroll helpers
public/
  sitemap.xml, robots.txt, favicon.svg, portfolio/*  Static assets served as-is
```

## Key Routes
- `/` — Home (`src/pages/Home.tsx`): hero, marquee, services overview,
  WebsiteDiagnosisSection, WorkSection (`#work`), ProcessSection (`#process`),
  AboutSection (`#about`), ContactSection, ContactFaqSection (`#contact`,
  includes the real lead form + FAQ rail).
- `/services/website-redesign`
- `/services/startup-websites`
- `/services/shopify-ecommerce-websites`
  All three render the same `ServicePage.tsx` template, driven entirely by
  data in `src/data/servicePages.ts` keyed by slug. Unknown slugs redirect to
  `/` (`<Navigate to="/" replace />`).
- Any other path hits a catch-all route that redirects to `/`.

## Key Components
- **`Layout.tsx`** — wraps every route. Contains `RouteScrollReset`, which
  forcibly resets scroll to top on `/services/*` route changes (multiple
  `setTimeout` retries at 0/80/240/520ms to fight layout-shift races).
- **`Navbar.tsx`** — fixed header. Desktop "Services" dropdown opens on
  hover/focus and closes on Escape; mobile uses a collapsible accordion
  inside the slide-down mobile menu. Hash links (`#home`, `#work`, etc.) use
  a custom `handleScroll` that does `preventDefault` + `scrollIntoView`, and
  navigates to `/` first if not already on the homepage.
- **`Footer.tsx`** — mirrors the same hash-scroll logic plus renders
  `serviceLinks` from `servicePages.ts`.
- **`ServicePage.tsx`** — single template for all service routes; contains
  `Seo`, `HeroVisual`, `SectionHeader`, `CardGrid`, `ProcessSteps`,
  `PortfolioPreview`, `RelatedServices`, `ServiceFAQ`, `FinalCTA` — all driven
  by the `ServicePageData` shape per slug.
- **`Seo.tsx`** — imperatively sets `document.title`, the `description` meta
  tag, and `<link rel="canonical">` via `useEffect`, and renders a JSON-LD
  `<script>` tag as a React child (ends up in `<body>`, not `<head>` — that's
  fine for crawlers/JSON-LD validators but is a deviation from the canonical
  `<head>`-only convention).
- **`servicePages.ts`** — single source of truth for all service-page copy,
  SEO titles/descriptions, FAQ content, and the `serviceLinks` array used in
  both header and footer. Editing copy/SEO almost always means editing here,
  not in component files.
- **`ContactFaqSection.tsx`** — contains the real contact form (posts to `/`
  via `fetch` with Netlify's `application/x-www-form-urlencoded` encoding)
  and the FAQ horizontal scroll rail. All FAQ Q&A is static JSX in the DOM
  (not JS-gated/lazy-rendered) intentionally for SEO crawlability.

## Design System Summary
Defined in `src/index.css` under `@theme`:
- Colors: `--color-ink #1A1A1A`, `--color-paper #F3F1EA`, `--color-lime
  #C9FF00`, `--color-blue #245BFF`, `--color-orange #FF4B1F`, `--color-muted
  #DAD8CF`. These are the entire palette — no other brand colors should be
  introduced without updating this token block.
- Fonts: `--font-display` = Archivo Black (uppercase headings/big type),
  `--font-sans` = Inter (body copy), `--font-mono` = Space Mono (labels,
  eyebrows, buttons, UI chrome text — almost always uppercase + tracked).
- Recurring visual motifs: 2px black borders, hard offset box-shadows
  (`shadow-[Npx_Npx_0px_#050505]`), slight rotation on cards
  (`rotate-[Xdeg]`) that straightens on hover, background dot/line grid
  (`.hero-grid` class), marquee ticker strips between sections.
- These motifs are the brand — don't replace hard shadows with soft/blurred
  ones, don't round the sharp corners, don't add gradients.

## Typography / Heading Rules
- All large headings use `font-display` (Archivo Black) and are uppercase.
- `.font-display` in `index.css` forces `word-break: normal; overflow-wrap:
  normal; hyphens: none;` — this is the mechanism that prevents headings from
  breaking mid-letter. Do not override this on display headings.
- `.dq-heading-safe` (applied to most large `<h1>`/`<h2>`s) sets
  `text-wrap: balance` — this is the orphan-prevention mechanism (avoids a
  single word/letter stranded on its own line). Apply this class to any new
  large heading.
- Headings use `clamp()` for responsive font sizing (e.g.
  `text-[clamp(40px,11vw,72px)]`) combined with tight `leading-[0.85–0.95]`
  and negative `tracking` — this combination is deliberate for the brutalist
  oversized-type look. When adjusting heading sizes, keep the clamp pattern
  rather than switching to fixed breakpoint sizes.
- Some headings have manual `<br/>` line breaks tuned for specific viewport
  widths (e.g. Home hero, ContactFaqSection "TELL US / WHAT / YOU'RE /
  BUILDING.") — these are intentional line-break choices, not arbitrary.
- `SafeHeadingText` in `ServicePage.tsx` specifically wraps "E-Commerce" in
  `whitespace-nowrap` so it never breaks across the hyphen mid-word — a
  targeted fix for one recurring word in service H1s.

## Mobile Responsiveness Rules
- `overflow-x: hidden` is set globally on both `html` and `body` in
  `index.css`, plus `overflow-x-hidden`/`overflow-hidden` utility classes
  sprinkled on `Layout`, `Home` sections, and `ServicePage` root — horizontal
  overflow is actively guarded against in multiple layers. Any new full-bleed
  element (negative margins, absolute-positioned decorative shapes,
  marquees) must stay inside these guards.
- Marquee strips use `max-w-[100vw]` + `overflow-hidden` wrappers.
- Breakpoints follow Tailwind defaults (`md:` ≈768px, `lg:` ≈1024px); most
  components have distinct mobile/`md:`/`lg:` values for padding, font size,
  and animation distance rather than relying on one fluid scale alone.
- `Reveal` (in `Motion.tsx`) reduces animation travel distance on mobile
  (`isMobile` detected via `matchMedia('(max-width: 767px), (pointer:
  coarse)')`) and caps stagger delay at 0.08s — keeps mobile animations snappy
  and prevents layout jank from large translate offsets.

## Animation Rules
- Two custom hooks gate all animation: `useReducedMotion()` (motion library)
  and a local `isMobile` media-query check — both are checked in `Motion.tsx`,
  `split-text.tsx`, `ContactSection.tsx`, and others. New animated components
  should follow the same pattern: reduce/disable distance and duration on
  mobile, and fully disable/shorten under `prefers-reduced-motion: reduce`.
- Global CSS reduced-motion override in `index.css` forces near-zero
  animation/transition durations site-wide as a safety net.
- **Reveal** (`Motion.tsx`) sets `initial={{ opacity: 1, ... }}` — opacity
  starts at 1, only position animates. This is deliberate: it ensures text
  content is visible even if JS/motion fails to run, satisfying the
  "important content must not depend on JS to appear" requirement. Don't
  change `Reveal`'s initial opacity to 0.
- **Exception to watch:** some hand-written `motion.h2` elements (e.g. in
  `WorkSection.tsx`'s "READY TO BREAK THINGS?" CTA, and the title in
  `ContactSection.tsx` is animate-only/no opacity issue) use
  `initial={{ opacity: 0, ... }}` directly instead of using `Reveal` — meaning
  that *specific* heading's visibility is JS/animation-dependent. Content is
  still in the DOM (crawlable), but visually requires JS to appear. If asked
  to fix this, prefer switching to `Reveal` or matching its `opacity: 1`
  pattern rather than introducing a new animation system.
- Marquees use pure CSS `@keyframes` (not JS-driven), with reduced-motion
  media queries slowing them down rather than stopping them.

## SEO Rules
- `index.html` carries the default/homepage `<title>`, meta description,
  canonical, OG, and Twitter card tags statically (correct for first paint
  and for any crawler that doesn't execute JS).
- `Seo.tsx` overrides `document.title`, the description meta tag, and the
  canonical link **client-side via `useEffect`** on `ServicePage` (and could
  be used elsewhere) — this only takes effect after JS runs. Don't rely on
  `Seo` for content that must be visible pre-hydration; the static
  `index.html` tags are what crawlers see on first byte for the homepage.
- JSON-LD schema (`Service` + `FAQPage`) is generated per service page in
  `buildSchema()` inside `ServicePage.tsx` and rendered through `Seo`'s
  `schema` prop as a `<script type="application/ld+json">` — note it's
  rendered in the component tree (ends up in `<body>`), not appended to
  `<head>`.
- `serviceType`, `areaServed: ['United States','United Kingdom','Canada']`,
  and FAQ items in the schema are sourced directly from `servicePages.ts` —
  keep schema content and visible page copy in sync if either is edited.
- `public/sitemap.xml` and `public/robots.txt` are static files, manually
  maintained. Any new route added to `App.tsx` must be manually added to
  `sitemap.xml` too — there's no automatic generation.
- All FAQ content across the site (`ContactFaqSection.tsx` and each service
  page's FAQ) is static JSX, always present in the DOM — intentional for SEO
  crawlability; don't convert these to lazy-mounted/JS-gated accordions.

## Things Not to Break
- The 3 canonical service routes/slugs (`website-redesign`,
  `startup-websites`, `shopify-ecommerce-websites`) — used in routing,
  `servicePages.ts` keys, `serviceLinks`, footer, header dropdown, and
  `sitemap.xml`. Renaming a slug means updating all of these plus the
  sitemap and any external links.
- Hash-based in-page navigation (`#home`, `#work`, `#process`, `#about`,
  `#contact`) — used by Navbar, Footer, and CTA buttons across the site, and
  relies on matching `id="..."` attributes existing on sections in
  `Home.tsx`. Don't rename a section's `id` without updating every link that
  targets it.
- The Netlify form contract: form `name="contact"`, hidden honeypot field
  `bot-field`, and the static hidden form in `index.html` that mirrors all
  field `name`s in the real form in `ContactFaqSection.tsx`/`ContactSection`
  area — Netlify's bot detection relies on the hidden form matching field
  names exactly. Adding/removing a form field requires updating both forms.
- `Seo`'s JSON-LD and meta overrides — don't remove without checking what
  `index.html`'s static tags would fall back to for that route.
- `.font-display` and `.dq-heading-safe` global CSS rules — multiple headings
  across Home and ServicePage depend on these for anti-clipping/anti-orphan
  behavior.
- `overflow-x: hidden` guards at `html`/`body`/section level — removing any
  one of these on a page with full-bleed decorative elements can reintroduce
  horizontal scroll.
- The `@theme` color/font tokens in `index.css` — these are referenced via
  Tailwind utility classes (`bg-ink`, `text-lime`, `font-display`, etc.)
  throughout the codebase; renaming a token breaks every usage silently
  (Tailwind v4 just won't generate the utility).

## How to Safely Make Minor Design Changes
1. **Copy/SEO changes on service pages** → edit `src/data/servicePages.ts`
   only. Don't touch `ServicePage.tsx` unless the *structure* needs to change.
2. **Portfolio content** → edit `src/data/portfolioProjects.ts`; images live
   in `public/portfolio/`.
3. **Color/font tweaks** → edit the `@theme` block in `src/index.css` once;
   it propagates everywhere via Tailwind utilities. Don't hardcode new hex
   values inline in components.
4. **New heading** → use `font-display`, uppercase, add `dq-heading-safe`,
   and use a `clamp()` size consistent with nearby headings at the same
   visual weight. Test at narrow widths (320–375px) for clipping/orphans.
5. **New animated element** → wrap with `Reveal`/`Parallax` from
   `Motion.tsx` rather than writing a new `motion.div` from scratch, so
   reduced-motion and mobile-distance handling come for free.
6. **New nav/footer link or service** → update `serviceLinks` in
   `servicePages.ts`, the route in `App.tsx`, the page entry in
   `servicePages`, and `public/sitemap.xml` together.
7. Always check the change at mobile width first (this codebase clearly
   treats mobile as a first-class target, not an afterthought).

## Recommended QA Checklist After Every Change
- [ ] No horizontal scroll/overflow at 320px, 375px, 768px, 1024px, 1440px
- [ ] Large headings don't clip, don't break mid-word, and have no
      single-letter/word orphan lines at narrow widths
- [ ] Header "Services" dropdown still opens via hover, keyboard (Tab +
      Enter/Escape), and mobile tap accordion
- [ ] All CTA buttons/links ("Start a Project", "Get Free Diagnosis",
      "View Our Work") still scroll to or land on the correct target
      (`#contact`, `#work`, etc.) from both `/` and a `/services/*` page
- [ ] Service links (header, footer, related-services, homepage cards)
      navigate to the new page scrolled to the top, not mid-page
- [ ] Contact form still submits successfully (check Netlify form
      dashboard/network tab) and shows success/error state correctly
- [ ] `prefers-reduced-motion: reduce` (OS-level toggle or devtools
      emulation) meaningfully reduces/removes animation site-wide
- [ ] View page source (or disable JS) on `/` and each `/services/:slug` —
      headings, FAQ text, and portfolio descriptions must still be present
      in the raw HTML/DOM
- [ ] `sitemap.xml`, `robots.txt`, and canonical/meta tags still match the
      live route structure if any route changed
- [ ] No new gradients, soft-rounded "SaaS card" shapes, or stock-style
      visuals introduced — spot-check against the existing hard-shadow,
      sharp-border, rotated-card visual language
- [ ] `npm run lint` (tsc --noEmit) passes with no new type errors
- [ ] `npm run build` completes without errors

## Fragile / Notable Spots (read before editing)
- **Scroll-reset behavior lives in `src/lib/scroll.ts`** (`forceScrollTop`,
  `scrollToSection`) and is shared by `Navbar`, `Footer`, `ServicePage`, and
  `ContactFaqSection`. `Layout.tsx`'s `RouteScrollReset` keeps its own
  variant because it needs effect cleanup on route change — don't merge them
  blindly.
- **Some hero/CTA headings animate from `opacity: 0`** outside the shared
  `Reveal` component (see Animation Rules exception above) — visually
  JS-dependent even though the text is DOM-present.
- **`TextSplit` renders each character twice** (top/bottom halves for the
  hover effect). The clean text for crawlers/screen readers comes from an
  `sr-only` copy, and the animated glyphs are `aria-hidden` — keep both if
  editing that component.
- **JSON-LD schema renders into `<body>`** (via `Seo.tsx`'s component
  return), not appended to `<head>` — works for most crawlers/validators but
  is non-standard placement; be aware if debugging structured data.
- **No automatic sitemap generation** — `public/sitemap.xml` must be
  hand-updated whenever routes change; it's easy for this to silently drift
  out of sync with `App.tsx`.
- **Service-page meta/OG/schema only update after JS runs** (client-side
  `Seo.tsx`). Google renders JS so it indexes fine, but social-share
  scrapers see the static homepage tags from `index.html`. Prerendering the
  four routes at build time is the known follow-up if this ever matters.
