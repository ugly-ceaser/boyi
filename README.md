# BOYI website

**BOYI — The Journey of Becoming.** Official website and apprenticeship information platform (PRD v1.0).

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · CSS Modules. No UI framework, no animation library.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` for local configuration. Never commit real values.

## Where things live

| What | Where |
|---|---|
| **All public copy, application status, partners, graduate stories, contact details** | `src/content/site.ts` (single source; CMS-ready) |
| Design tokens (colour, type, spacing, motion) | `src/app/globals.css` |
| Homepage, one component per PRD section | `src/components/sections/*` composed in `src/app/page.tsx` |
| Journey tree (scroll-driven) | `src/components/tree/` |
| Logo (React) | `src/components/brand/Logo.tsx` |
| Logo files (SVG) | `public/brand/` (`boyi-logo.svg` full with roots, `boyi-wordmark.svg`, `boyi-wordmark-reversed.svg`, `boyi-symbol.svg`) |
| Favicon | `src/app/icon.svg` |
| Illustrations | `public/illustrations/` |
| Forms → server actions | `src/components/forms/*` → `src/app/actions/enquiries.ts` → `src/lib/delivery.ts` |
| Analytics hook | `src/lib/analytics.ts` |

## Updating content without a developer

Edit `src/content/site.ts`:

- `application.status`: `"forthcoming" | "open" | "closed"`. Set `applyUrl` when the application system exists. Every Apply button reads this. **Never set `"open"` unless applications are genuinely open.**
- `contact`: verified email, phone, address and socials. Each renders only when set.
- `partners`: formally confirmed partners only (logo files go in `public/partners/`).
- `graduateStories`: genuine graduate stories, published with consent. The section shows an honest "coming soon" message until then.
- `site.showPendingMarkers`: set to `false` once every `PENDING` item is resolved. This hides the "Pending" notes.

## The journey tree (homepage)

One continuous line-art tree grows as the visitor scrolls the homepage: seed (hero) → roots (philosophy, opportunity) → shoot (the farm) → growing stem with leaves (experience, journey) → trunk and branches (becoming, independence) → full canopy (future, stories, partners) → a new seed falls and sprouts (final call to action). Scrolling back up reverses it. Nothing plays on a timer.

- **Desktop (≥ 1200px):** the tree sits on a "plate" to the right of the content and stays in view. Early on it is drawn close up on the seed, then pulls back as the tree grows.
- **Smaller screens:** the same tree is a faint fixed layer behind the text (22% opacity), always at its full framing.
- **Reduced motion / no JavaScript:** the finished tree is shown, still.
- **Files:**
  - `src/components/tree/treeModel.ts`: the drawing (one SVG path per root, branch and leaf), generated from `TREE_SEED` so it is identical on every load. Change the seed to get a different but equally balanced tree. Colours are in `INK`.
  - `src/components/tree/JourneyTree.tsx`: the scroll mapping. `STAGES` says which section brings which growth stage.
  - `src/app/home.module.css`: the two-column homepage layout.
- **Analytics:** `hero_animation_started` fires when growth begins and `hero_animation_completed` when the tree is complete.

## Integrations (status)

| Integration | Status | What's needed |
|---|---|---|
| Enquiry email delivery | Built, **not connected** | `RESEND_API_KEY`, `ENQUIRY_EMAIL_TO`, `ENQUIRY_EMAIL_FROM`. Until set, forms validate on the server and then tell the visitor plainly that the inbox isn't connected. Nothing is silently discarded. To use another provider, change only `src/lib/delivery.ts`. |
| Application system | **None yet** | A URL for `application.applyUrl`, plus confirmed eligibility criteria and questions. |
| Analytics | Event hook only | Choose a provider and confirm consent requirements. Events (PRD 14) are pushed to `window.dataLayer` if present and dispatched as a `boyi:analytics` DOM event. No personal data is included. |
| CMS | Not needed yet | `src/content/site.ts` is shaped to be swapped for a CMS fetch. |
| Spam protection | Honeypot + minimum fill time | Add Cloudflare Turnstile or rate limiting at the host if spam appears. |

## Illustrations

Section illustrations are from [Storyset](https://storyset.com) ("cuate" style), recoloured to the BOYI palette with their background scenery removed. Storyset's free licence requires attribution, which is in the footer.

Illustrations communicate the philosophy. **The Dane Soilless Farms section deliberately shows photo slots instead of illustrations** (PRD 8.5: real farm photography establishes credibility).

## Outstanding items for BOYI (search `PENDING` in the code)

1. Application status, dates and the application system URL. Eligibility requirements.
2. Programme length, schedule, location, and any costs or stipends.
3. Verified facts about Dane Soilless Farms, plus real photographs or footage.
4. Verified contact details and social profiles. The inbox address for enquiries.
5. Review of the cultural-context wording on `/about` (Igbo apprenticeship inspiration).
6. Privacy policy (legal review) and, if needed, terms and conditions.
7. Production domain (`NEXT_PUBLIC_SITE_URL`).
8. Analytics provider and consent approach.
9. Logo sign-off. The wordmark in `public/brand/` was created for this build.
