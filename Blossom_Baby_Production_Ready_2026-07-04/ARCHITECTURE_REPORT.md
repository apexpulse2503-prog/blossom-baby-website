# Blossom Baby — Full Website Architecture Audit

Audit date: June 24, 2026  
Scope: read-only review of the React/Vite project after TASK 01  
Code changes made: none  
Report artifact added: `ARCHITECTURE_REPORT.md`

## Executive summary

The project is a polished single-page React application composed of 17 ordered
content sections. It does not currently have a multi-page routing architecture.
Navigation is implemented with hash anchors.

The visual component structure is strong and reusable, but the publishable website
architecture is incomplete:

- Only one route exists: `/`.
- Five advertised internal destinations do not exist.
- The site has no real contact destination.
- All three lead-capture surfaces are non-operational.
- Language selectors change labels only; they do not translate the website.
- Legal, company, and social links are placeholders.
- Technical SEO is limited to basic metadata.
- Several narrow-screen layouts need responsive hardening.

### Severity scale

- **Critical** — prevents a core business, legal, or data-capture function.
- **High** — major broken journey, missing architecture, or publication risk.
- **Medium** — material quality, SEO, accessibility, or responsive weakness.
- **Low** — minor readiness or maintenance issue.

## Existing architecture inventory

### Routes

| Route | Type | Status |
|---|---|---|
| `/` | React/Vite SPA entry | Exists |

No router is installed or initialized. `src/main.tsx` renders `App` directly, and
`src/App.tsx` renders every website section on the same document.

### Current section order

1. `#hero` — Hero
2. `#leia-intro` — WhoIsLeia
3. `#vision` — VisionSection
4. `#problem` — ProblemSection
5. `#ecosystem` — EcosystemSection
6. `#app` — AppShowcase
7. `#leia` — MeetLeiaAI
8. `#story` — LeiaStory
9. `#growth` — GlobalGrowth
10. `#healthcare` — HealthcareNetwork
11. `#community` — CommunitySection
12. `#advertisers` — AdvertisersSection
13. `#investors` — MarketSection
14. `#early-access` — EarlyAccess
15. `#trust` — PartnersSection
16. `#faq` — FAQSection
17. `#contact` — FinalCTA

### Forms and data-capture surfaces

| Surface | Component | Current behavior |
|---|---|---|
| Early access form | `EarlyAccess` | Simulates an 800ms request, then shows success |
| Advertiser form | `AdvertisersSection` | Immediately shows success |
| Newsletter field | `Footer` | Button has no submit behavior |

## Findings

### 1. The website has no multi-page route architecture

- **Problem:** The complete website is delivered as one `/` route. There is no
  React Router configuration, route table, page-level layout, route fallback, or
  page-specific metadata system. This prevents genuine pages for legal, company,
  knowledge, contact, and audience-specific content.
- **Severity:** High
- **Exact file:** `src/main.tsx` lines 1–10; `src/App.tsx` lines 21–47;
  `package.json` dependencies
- **Exact component:** Application bootstrap and `App`
- **Recommended fix:** Introduce a route layer while preserving the existing home
  component order and visual design. Reuse current sections on Home and add routed
  page shells only for destinations that require standalone pages.

### 2. Five primary navigation anchors are broken

- **Problem:** `#pregnancy`, `#baby`, `#mom`, `#family`, and `#knowledge` are
  advertised in the header and/or footer, but no rendered element has any of those
  IDs. The ecosystem data contains conceptual IDs, but they are not applied to DOM
  elements.
- **Severity:** High
- **Exact file:** `src/components/Header.tsx` lines 4–16;
  `src/components/Footer.tsx` lines 4–19;
  `src/components/EcosystemSection.tsx` ecosystem card rendering
- **Exact component:** `Header`, `Footer`, `EcosystemSection`
- **Recommended fix:** Connect the existing navigation destinations to the
  corresponding existing ecosystem cards or sections by applying stable IDs. Add a
  real Knowledge destination or route without changing section design.

### 3. “Contact” is not a contact destination

- **Problem:** `#contact` resolves to `FinalCTA`, which contains promotional copy and
  two outbound journey buttons but no contact form, email address, phone number,
  calendar link, or team-contact method.
- **Severity:** High
- **Exact file:** `src/components/FinalCTA.tsx` lines 5–89;
  `src/components/Header.tsx` line 16;
  `src/components/Footer.tsx` lines 27 and 35
- **Exact component:** `FinalCTA`, referenced by `Header` and `Footer`
- **Recommended fix:** Preserve `FinalCTA`, but create a genuine Contact page or
  contact component and point all “Contact” and “API & Enterprise” links to it.

### 4. Business CTAs collapse into the same non-functional contact target

- **Problem:** Healthcare partnership, demo, investor deck, investor call, API, FAQ
  support, and general contact journeys all point to `#contact`. The destination
  cannot identify intent or collect the information needed for those different
  audiences.
- **Severity:** High
- **Exact file:** `src/components/HealthcareNetwork.tsx` lines 190–206;
  `src/components/MarketSection.tsx` lines 143–164;
  `src/components/FAQSection.tsx` lines 158–163;
  `src/components/Footer.tsx` lines 21–35
- **Exact component:** `HealthcareNetwork`, `MarketSection`, `FAQSection`, `Footer`
- **Recommended fix:** Add intent-specific destinations or preselected contact-form
  states for healthcare, investor, enterprise, and support inquiries.

### 5. Early access submissions are not stored or transmitted

- **Problem:** The form waits locally for 800ms and displays a success message. No
  API, Supabase call, email workflow, analytics event, duplicate check, or error
  handling exists. Users are told to check their email even though no email is sent.
- **Severity:** Critical
- **Exact file:** `src/components/EarlyAccess.tsx` lines 59–70 and 150–265
- **Exact component:** `EarlyAccess`
- **Recommended fix:** Connect submission to an approved backend, return verified
  success/error states, send the promised confirmation email, and record consent and
  acquisition metadata.

### 6. Advertiser lead submissions are not stored or transmitted

- **Problem:** Form submission only sets local `submitted` state to `true`. The
  interface promises a reply within 24 hours although no lead reaches a team or CRM.
- **Severity:** Critical
- **Exact file:** `src/components/AdvertisersSection.tsx` lines 45–53 and 140–224
- **Exact component:** `AdvertisersSection`
- **Recommended fix:** Submit to a secure lead endpoint or CRM, validate required
  business fields, provide failure/retry handling, and issue success only after the
  backend confirms receipt.

### 7. Newsletter subscription control is inert

- **Problem:** The email input and Subscribe button are not wrapped in a form and
  have no state, validation, handler, endpoint, success message, or error message.
- **Severity:** High
- **Exact file:** `src/components/Footer.tsx` lines 102–121
- **Exact component:** `Footer`
- **Recommended fix:** Implement a real newsletter form connected to the selected
  email platform, with consent text, validation, loading, success, and error states.

### 8. Forms have no privacy consent path

- **Problem:** The site collects names, email addresses, country, role, company, and
  budget without a visible privacy notice, consent acknowledgement, or functional
  Privacy Policy link.
- **Severity:** Critical
- **Exact file:** `src/components/EarlyAccess.tsx` lines 183–254;
  `src/components/AdvertisersSection.tsx` lines 161–224;
  `src/components/Footer.tsx` lines 102–121 and 181–183
- **Exact component:** `EarlyAccess`, `AdvertisersSection`, `Footer`
- **Recommended fix:** Add policy-linked consent copy appropriate to each collection
  purpose and store consent version/timestamp with the submission.

### 9. Form controls lack durable labels and submission metadata

- **Problem:** Inputs rely on placeholders instead of associated `<label>` elements.
  Controls also lack `name`, `autocomplete`, and useful accessibility attributes.
  Select fields are not required despite being presented as qualification data.
- **Severity:** Medium
- **Exact file:** `src/components/EarlyAccess.tsx` lines 183–232;
  `src/components/AdvertisersSection.tsx` lines 161–219;
  `src/components/Footer.tsx` lines 108–119
- **Exact component:** `EarlyAccess`, `AdvertisersSection`, `Footer`
- **Recommended fix:** Add visible or screen-reader labels, `name`, `autocomplete`,
  required rules where appropriate, field-level errors, and accessible status
  announcements without changing the form layout.

### 10. Footer company, legal, and social links are placeholders

- **Problem:** Blog, Press, Careers, all six Legal links, all five social links, and
  the bottom Privacy/Terms links use `href="#"`. Clicking them jumps to the top of the
  page and provides no destination.
- **Severity:** High
- **Exact file:** `src/components/Footer.tsx` lines 29–55 and 181–183;
  `src/components/PartnersSection.tsx` line 96
- **Exact component:** `Footer`, `PartnersSection`
- **Recommended fix:** Create or connect the promised destinations. Until external
  social profiles exist, use non-link disabled states rather than false links.

### 11. Required legal pages are missing

- **Problem:** No Privacy Policy, Terms of Service, Cookie Policy, GDPR information,
  Healthcare Disclaimer, or Advertising Policy page/file exists. These are explicitly
  advertised in the footer and are especially important because the product discusses
  health guidance and collects personal data.
- **Severity:** Critical
- **Exact file:** `src/components/Footer.tsx` lines 37–44; entire project route/file
  inventory
- **Exact component:** `Footer` Legal group
- **Recommended fix:** Add reviewed legal pages as stable routes, connect all footer
  links, and version the documents. Include jurisdiction-appropriate cookie consent
  behavior if non-essential tracking is later introduced.

### 12. Promised company and content pages are missing

- **Problem:** Knowledge Center, Blog, Press, Careers, and a genuine Contact page are
  represented in the information architecture but do not exist.
- **Severity:** High
- **Exact file:** `src/components/Header.tsx` line 13;
  `src/components/Footer.tsx` lines 17 and 29–35; project route inventory
- **Exact component:** `Header`, `Footer`
- **Recommended fix:** Add the missing routed pages while retaining the current Home
  sections and shared header/footer.

### 13. Language selection does not translate content

- **Problem:** Selecting UA, RU, PL, DE, or ES changes only the language badge stored
  in local component state. All page content remains English.
- **Severity:** High
- **Exact file:** `src/components/Header.tsx` lines 19–25 and 91–118;
  `src/components/Footer.tsx` lines 47–59 and 153–179
- **Exact component:** `Header`, `Footer`
- **Recommended fix:** Add a shared localization provider and translation resources
  for EN/UA/RU/PL/DE/ES. Drive all visible copy and locale-sensitive metadata from the
  same active locale.

### 14. Header and footer language states are disconnected

- **Problem:** `Header` and `Footer` each own separate `activeLang` state. A language
  selected in one control is not reflected in the other, and the choice is lost on
  refresh.
- **Severity:** Medium
- **Exact file:** `src/components/Header.tsx` lines 21–25;
  `src/components/Footer.tsx` lines 57–59
- **Exact component:** `Header`, `Footer`
- **Recommended fix:** Use one application-level locale state, persist it, and
  initialize it from locale route, saved preference, or browser language.

### 15. International SEO architecture is absent

- **Problem:** The document always declares `<html lang="en">`; no locale routes,
  localized titles/descriptions, `hreflang`, `x-default`, or localized canonical URLs
  exist.
- **Severity:** High
- **Exact file:** `index.html` lines 2 and 7–13; `src/main.tsx`; `Header` and `Footer`
  language controls
- **Exact component:** Document head and localization controls
- **Recommended fix:** Define indexable locale URLs and synchronize `lang`, canonical,
  Open Graph locale, metadata, and `hreflang` for all six supported languages.

### 16. Canonical and social metadata are incomplete

- **Problem:** There is no canonical URL, `og:url`, `og:type`, Twitter title, or
  Twitter description. The Open Graph and Twitter image still use Bolt’s generic
  placeholder instead of Blossom Baby artwork.
- **Severity:** High
- **Exact file:** `index.html` lines 7–13
- **Exact component:** Document `<head>`
- **Recommended fix:** Add production-domain canonical and complete Open Graph/Twitter
  metadata using a branded, correctly sized social image.

### 17. The configured favicon is missing

- **Problem:** `index.html` requests `/vite.svg`, but that file is absent from
  `public/`, producing a 404 in the production preview.
- **Severity:** Medium
- **Exact file:** `index.html` line 5; `public/` file inventory
- **Exact component:** Document `<head>`
- **Recommended fix:** Add a real Blossom Baby favicon package and reference the
  existing files, including SVG/PNG and Apple touch icon variants.

### 18. Crawl-control and discovery files are absent

- **Problem:** No `robots.txt` or `sitemap.xml` exists in `public/`.
- **Severity:** Medium
- **Exact file:** `public/` directory
- **Exact component:** Deployment/SEO surface
- **Recommended fix:** Add production-aware robots and sitemap files containing all
  canonical routes and locale variants.

### 19. No structured data is provided

- **Problem:** The site has no JSON-LD for Organization, WebSite, SoftwareApplication,
  FAQPage, or healthcare-related content. Search engines cannot reliably interpret the
  entity, FAQ content, or application offering.
- **Severity:** Medium
- **Exact file:** `index.html`; `src/components/FAQSection.tsx`
- **Exact component:** Document `<head>`, `FAQSection`
- **Recommended fix:** Add validated JSON-LD based on claims that can be substantiated.
  Keep medical and business statements consistent with visible content.

### 20. Fixed header can obscure anchor destinations

- **Problem:** Navigation uses hash anchors with a fixed header, but sections have no
  `scroll-margin-top` and the document has no `scroll-padding-top`. Section headings can
  land beneath the header.
- **Severity:** Medium
- **Exact file:** `src/components/Header.tsx` lines 37–40;
  `src/index.css` lines 5–9 and section styles
- **Exact component:** `Header` and all anchored sections
- **Recommended fix:** Add a shared anchor offset through `scroll-padding-top` or
  `scroll-margin-top` without changing visual layout.

### 21. Desktop “More” navigation is hover-dependent

- **Problem:** The submenu is shown through CSS group hover. The button has no click
  state, `aria-expanded`, `aria-controls`, or keyboard-managed menu behavior. Keyboard
  and touch-laptop users may not be able to reliably access secondary navigation.
- **Severity:** Medium
- **Exact file:** `src/components/Header.tsx` lines 65–85
- **Exact component:** `Header`
- **Recommended fix:** Add controlled open/close behavior, keyboard support, focus
  handling, and ARIA state while preserving the same visual dropdown.

### 22. Mobile menu controls lack state semantics

- **Problem:** The mobile menu toggle does not expose an accessible name,
  `aria-expanded`, or `aria-controls`. Language buttons also do not close the mobile
  menu after selection.
- **Severity:** Medium
- **Exact file:** `src/components/Header.tsx` lines 132–182
- **Exact component:** `Header`
- **Recommended fix:** Add menu semantics and close behavior without changing the
  mobile menu design.

### 23. Community metrics overlay is not narrow-screen safe

- **Problem:** Four metric blocks are forced into one non-wrapping row with `gap-6`
  and `px-8` inside an absolutely positioned overlay. At narrow widths, content can
  overflow or become compressed/clipped.
- **Severity:** Medium
- **Exact file:** `src/components/CommunitySection.tsx` lines 74–87
- **Exact component:** `CommunitySection`
- **Recommended fix:** Keep the overlay design but use a responsive grid, smaller
  mobile gaps/padding, or horizontal scrolling with clear affordance.

### 24. Advertiser identity fields remain two columns on the smallest screens

- **Problem:** Name and work-email fields use `grid-cols-2` with no mobile breakpoint.
  The controls become unnecessarily narrow on phones.
- **Severity:** Medium
- **Exact file:** `src/components/AdvertisersSection.tsx` lines 161–193
- **Exact component:** `AdvertisersSection`
- **Recommended fix:** Use one column by default and two columns from `sm` upward,
  preserving the desktop layout.

### 25. Footer newsletter row is not responsive

- **Problem:** The newsletter input and button always remain in one flex row. On narrow
  screens, the email field can become too small or force overflow.
- **Severity:** Medium
- **Exact file:** `src/components/Footer.tsx` lines 102–121
- **Exact component:** `Footer`
- **Recommended fix:** Stack controls on the smallest breakpoint and retain the row
  layout from `sm` upward.

### 26. Countdown layout and date are no longer production-ready

- **Problem:** The countdown target is September 1, 2025, which is already in the past
  as of June 24, 2026. It remains at `00` values while the section still says “Global
  Launch Countdown.” Its fixed four-box row also has limited flexibility on very narrow
  screens.
- **Severity:** High
- **Exact file:** `src/components/EarlyAccess.tsx` lines 13–55 and 121–125
- **Exact component:** `Countdown` inside `EarlyAccess`
- **Recommended fix:** Source launch state/date from configuration or backend and
  render an explicit launched/closed state after expiry. Add a narrow-screen grid or
  scaled layout.

### 27. FAQ content promises a contact flow that does not exist

- **Problem:** Investor FAQ copy says users can use an Investor Relations contact form
  or email directly, but neither exists in the project.
- **Severity:** High
- **Exact file:** `src/components/FAQSection.tsx`, “For Investors” FAQ data and
  Contact Our Team CTA
- **Exact component:** `FAQSection`
- **Recommended fix:** Connect this content to a real investor inquiry form and a
  monitored business email, or revise the claim after those channels are defined.

### 28. Copyright year is stale

- **Problem:** Footer displays `© 2025` although the current project date is 2026.
- **Severity:** Low
- **Exact file:** `src/components/Footer.tsx` line 148
- **Exact component:** `Footer`
- **Recommended fix:** Use the current year dynamically or update it during release.

## Broken-link summary

### Missing internal anchors

- `#pregnancy`
- `#baby`
- `#mom`
- `#family`
- `#knowledge`

### Placeholder destinations

- Blog
- Press
- Careers
- Privacy Policy
- Terms of Service
- Cookie Policy
- GDPR Compliance
- Healthcare Disclaimer
- Advertising Policy
- Instagram
- Facebook
- Twitter
- YouTube
- LinkedIn
- Footer Privacy
- Footer Terms
- PartnersSection placeholder CTA

## Missing-page summary

### Required before public data collection

- Privacy Policy
- Terms of Service
- Cookie Policy
- GDPR / data-protection information
- Healthcare / medical disclaimer
- Advertising policy
- Contact

### Required to satisfy the visible information architecture

- Knowledge Center
- Blog
- Press
- Careers

### Recommended business destinations

- Healthcare partnership/application
- Advertiser/media-kit inquiry
- Investor relations/deck request
- Enterprise/API inquiry

## SEO readiness assessment

| Area | Status |
|---|---|
| Title and meta description | Basic coverage exists |
| Open Graph | Partial; placeholder image and missing URL/type |
| Twitter metadata | Partial |
| Canonical URLs | Missing |
| robots.txt | Missing |
| sitemap.xml | Missing |
| Structured data | Missing |
| Route-level metadata | Not applicable yet; no routes |
| International SEO | Missing |
| Branded favicon | Missing |

## Multi-language readiness assessment

The language UI advertises EN, UA, RU, PL, DE, and ES, but the underlying
architecture is not localization-ready yet. Translation catalogs, shared locale
state, localized metadata, locale URLs, `hreflang`, persistence, and document-language
updates are all absent.

## Mobile responsiveness assessment

The project broadly uses responsive Tailwind breakpoints and preserves its major
section order on mobile. The highest-risk narrow-screen areas are:

- Community metrics overlay
- Advertiser two-column identity fields
- Footer newsletter row
- Early Access countdown
- Large CTA groups with long labels

These can be corrected later without changing the visual system or removing content.

## Recommended remediation order

1. Add and connect legal pages.
2. Make all lead and newsletter forms genuinely operational.
3. Repair missing anchors and replace placeholder links.
4. Add a real Contact architecture with intent-specific business paths.
5. Establish shared multilingual routing/state and localized metadata.
6. Complete canonical, social, sitemap, robots, favicon, and structured-data SEO.
7. Harden the identified narrow-screen layouts and navigation semantics.

