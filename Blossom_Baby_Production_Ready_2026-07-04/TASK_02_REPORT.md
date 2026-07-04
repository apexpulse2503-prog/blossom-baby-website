# TASK 02 — Blossom Baby Website Foundation Rebuild

Completion date: June 24, 2026

## Preservation result

The approved homepage remains composed of the same 17 components in the same order:

1. Hero
2. Who Is Leia
3. Vision
4. Problem
5. Ecosystem
6. App Showcase
7. Leia AI
8. Leia Story
9. Global Growth
10. Healthcare
11. Community
12. Advertisers
13. Market
14. Early Access
15. Partners
16. FAQ
17. Final CTA

The existing images, Leia assets, section classes, color system, typography, spacing,
cards, illustrations, icons, backgrounds, animations, and homepage layout hierarchy
were preserved.

Only destination URLs were updated where a previously broken or placeholder journey
needed to point to the new architecture.

## 1. Route map

### Public routes

| Route | Page |
|---|---|
| `/` | Home |
| `/healthcare` | Healthcare |
| `/community` | Community |
| `/advertisers` | Advertisers |
| `/investors` | Investors |
| `/knowledge` | Knowledge Center |
| `/contact` | Contact |

### Legal routes

| Route | Page |
|---|---|
| `/privacy` | Privacy Policy placeholder |
| `/terms` | Terms of Service placeholder |
| `/cookies` | Cookie Policy placeholder |
| `/gdpr` | GDPR Compliance placeholder |
| `/healthcare-disclaimer` | Healthcare Disclaimer placeholder |
| `/advertising-policy` | Advertising Policy placeholder |

### Company placeholders

| Route | Page |
|---|---|
| `/blog` | Blog placeholder |
| `/press` | Press placeholder |
| `/careers` | Careers placeholder |

### Fallback

| Route | Page |
|---|---|
| `*` | 404 Page Not Found |

No route guards were added because all requested destinations are public. The route
tree is ready for protected areas later if dashboards or authenticated products are
introduced.

## 2. Folder structure

```text
src/
├── components/
│   ├── page/
│   │   ├── PageCTA.tsx
│   │   ├── PageHero.tsx
│   │   └── PageSection.tsx
│   └── [existing homepage components]
├── layouts/
│   └── PublicLayout.tsx
├── legal/
│   └── legalDocuments.ts
├── localization/
│   └── README.md
├── pages/
│   ├── AdvertisersPage.tsx
│   ├── CommunityPage.tsx
│   ├── ContactPage.tsx
│   ├── HealthcarePage.tsx
│   ├── HomePage.tsx
│   ├── InvestorsPage.tsx
│   ├── KnowledgePage.tsx
│   ├── LegalPage.tsx
│   ├── NotFoundPage.tsx
│   └── PlaceholderPage.tsx
├── routes/
│   ├── AppRoutes.tsx
│   ├── navigation.ts
│   ├── paths.ts
│   └── ScrollManager.tsx
├── seo/
│   └── README.md
├── App.tsx
└── main.tsx
```

## 3. Created pages

### Healthcare

- Healthcare Hero
- Benefits
- Clinic Network
- Provider Program
- Healthcare Partnership CTA

### Community

- Community Hero
- Family Community
- Parent Stories
- Benefits
- Community CTA

### Advertisers

- Advertiser Hero
- Audience
- Advertising Formats
- Reach Statistics
- Media Kit CTA

### Investors

- Investor Hero
- Vision
- Market Size
- Growth Metrics
- Investor Relations CTA

### Knowledge Center

- Knowledge Hero
- Pregnancy
- Baby
- Mom
- Family
- Leia Articles
- Featured Content

### Contact

- Contact Hero
- General Contact
- Healthcare Contact
- Advertising Contact
- Investor Contact
- Press Contact
- Contact Form architecture placeholder

No real email addresses were invented. The contact form is an explicit frontend
architecture placeholder and does not claim successful delivery.

### Legal and company placeholders

- Six legal document routes with structured content sections ready for counsel
- Blog
- Press
- Careers
- 404

## 4. Navigation map

### Header

| Menu item | Destination |
|---|---|
| Home | `/` |
| Pregnancy | `/knowledge#pregnancy` |
| Baby | `/knowledge#baby` |
| Mom | `/knowledge#mom` |
| Family | `/knowledge#family` |
| Leia | `/#leia` |
| Healthcare | `/healthcare` |
| Community | `/community` |
| Knowledge | `/knowledge` |
| Advertisers | `/advertisers` |
| Investors | `/investors` |
| Contact | `/contact` |
| Join Early Access | `/#early-access` |

The same destination map powers desktop, tablet/mobile menu, and future navigation
maintenance.

### Footer

- Platform links connect to Knowledge sections, Healthcare, and Community.
- Leia links connect to Leia, Knowledge, and Early Access destinations.
- Business links connect to Advertisers, Investors, Healthcare, and topic-aware
  Contact destinations.
- Company links connect to Home sections and active Blog, Press, Careers, and Contact
  routes.
- Legal links connect to all six legal routes.
- Instagram, TikTok, YouTube, Facebook, and LinkedIn retain the existing icon-button
  presentation as disabled “coming soon” placeholders until final URLs exist.

### Contact topics

The Contact route supports topic-aware entry through query parameters:

- `/contact?topic=general`
- `/contact?topic=healthcare`
- `/contact?topic=advertising`
- `/contact?topic=investors`
- `/contact?topic=press`

## Architecture implementation

- Installed `react-router-dom`.
- Added `BrowserRouter`.
- Added shared `PublicLayout`.
- Added centralized route constants and navigation data.
- Added hash-aware scroll management.
- Added route fallback and client-side 404.
- Removed false `href="#"` destinations from navigational architecture.
- Preserved the language controls without beginning localization.
- Reserved explicit `localization/` and `seo/` foundations without implementing
  either phase.

## Verification

- `npm run typecheck` — passed
- `npm run lint` — passed
- `npm run build` — passed
- 18 route declarations — confirmed
- Direct entry to every requested route — confirmed
- Client-side 404 render — confirmed
- Placeholder `href="#"` links — 0
- Desktop Home render — checked against the approved TASK 01 composition
- Desktop routed page render — checked
- Mobile routed page render — checked

## 5. Remaining tasks for Phase 2 Localization

Localization was intentionally not started. Phase 2 should include:

1. Choose locale URL strategy, recommended:
   - `/en/...`
   - `/uk/...`
   - `/ru/...`
   - `/pl/...`
   - `/de/...`
   - `/es/...`
2. Add one shared locale provider.
3. Replace independent Header/Footer language state.
4. Create translation dictionaries for every page and existing homepage component.
5. Localize form labels, options, validation, legal navigation, and 404 content.
6. Persist user language preference.
7. Add locale-aware route helpers.
8. Update document `lang` dynamically.
9. Add translated legal documents after legal review.
10. Coordinate the later SEO phase for localized metadata, canonical URLs, and
    `hreflang`.

## Intentionally deferred

- Localization implementation
- SEO implementation
- Backend form delivery
- Newsletter integration
- Real social profile URLs
- Final legal wording
- Authentication and protected routes

