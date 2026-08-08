# Plan: ToS / Privacy Policy / App Landing Site

> Source PRD: `docs/PRD-tos-privacy-landing.md`

## Architectural decisions

Durable decisions that apply across all phases:

- **Routes**: `/` (landing), `/privacy`, `/terms`. No other routes planned.
- **Schema**: none — pure static content, no database.
- **Key models**: none — no data models; content is authored directly in page components.
- **Auth**: none.
- **Third-party service boundaries**: none integrated server-side in this project. Splitwise and Google Gemini appear only as informational links/text within the Privacy Policy's content — this site does not call either service.
- **Rendering/hosting**: Next.js static export (`output: 'export'`, `images.unoptimized: true`), deployed to Vercel at `https://budgetmybs.sumritgrover.com`. This URL is treated as permanent — it will be hardcoded into the `budgetmybs` app and entered in App Store Connect.
- **Design system**: color, typography, and border-radius CSS custom properties mirrored from `budgetmybs`'s own theme constants (`src/constants/theme/colors.ts`, `typography.ts`, `layout.ts`), not the shadcn default theme. Light and dark variants both defined.
- **Content authority**: `budgetmybs`'s `docs/RELEASE_CHECKLIST.md` §3 and §6 are the source of truth for required legal disclosures; content must not contradict or omit anything listed there.
- **Testing approach**: no automated tests (static content, no logic to test). Verification per phase is a successful `next build` + lint, plus manual visual review in light and dark mode.

---

## Phase 1: Foundation — static export config, shared site shell, mirrored design system

**User stories**: 17, 18, 19, 20, 21

### What to build

The static-export build configuration, the shared page shell (header with nav to Home/Privacy/Terms, footer with legal links), root layout metadata (title template, description, `metadataBase` pointed at the production domain), and the CSS design-token system mirrored from the `budgetmybs` app's real theme (primary color, backgrounds, borders, destructive, typography using the system-font stack, and a rounded-corner radius scale) — covering both light and dark mode. No app icon/logo is used; text wordmark only.

By the end of this phase, every route (even a placeholder home page) should render with consistent branded navigation and the app's real color palette instead of the generic shadcn/Create-Next-App look.

### Acceptance criteria

- [x] `next build` succeeds and produces a static `out/` export with no errors.
- [x] `next.config.ts` has `output: 'export'` and `images.unoptimized: true`.
- [x] Every page renders a shared header (with Home/Privacy/Terms nav) and footer (with Privacy/Terms links).
- [x] Light and dark mode both reflect the `budgetmybs` app's actual color palette (primary `#4F6BED`/`#7B93FF`, matching backgrounds/borders/destructive), not shadcn's default grayscale theme.
- [x] Typography uses the system-font stack (matching the app's web font choice), not Geist or any other custom webfont.
- [x] No unmodified default app icon or logo asset is used anywhere on the site.
- [x] Root layout metadata includes `metadataBase` set to `https://budgetmybs.sumritgrover.com` and a title template ending in "— BudgetMyBS".

---

## Phase 2: Landing page

**User stories**: 15, 16, 17, 19

### What to build

The home route (`/`): a hero section with the BudgetMyBS name/tagline, 2-3 short factual bullets describing what the app actually does (local-first budgeting, optional Splitwise sync, AI-powered insights — sourced from the app's real feature set, not invented marketing copy), and a static "coming soon" indicator in place of a download CTA. No interactivity, no email capture, no QR code, no App Store/TestFlight link — those are explicitly deferred. This phase also removes the Create Next App boilerplate (default page content, unused SVG assets in `public/`) that the real landing page replaces.

### Acceptance criteria

- [x] `/` renders the app name, a one-line tagline, and 2-3 factual feature bullets.
- [x] The CTA area shows a clearly non-interactive "coming soon" state — no link, button-to-nowhere, QR code, or email input.
- [x] No Create Next App default content, default SVGs, or placeholder copy remain anywhere in the project.
- [x] Header/footer nav to Privacy and Terms both work from the landing page.
- [x] `next build` and lint remain clean after this phase's changes.

---

## Phase 3: Privacy Policy page

**User stories**: 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 22, 23

### What to build

The `/privacy` route, containing the full set of disclosures verified against the actual `budgetmybs` codebase: local SQLite storage as the primary data store; the optional, user-initiated, revocable Splitwise OAuth integration for bidirectional expense sync, linking to Splitwise's privacy policy; the Google Gemini API integration used for AI-generated financial advice, linking to Google's Gemini API terms and explicitly noting free/unpaid-tier human review and model-improvement use; Impulse Buy Cooldown notifications as 100% locally scheduled with no push server; an explicit statement that no analytics or crash-reporting SDK is currently in use; the data-deletion process (uninstall + Splitwise disconnect); baseline GDPR/CCPA-style rights language reflecting worldwide distribution; the contact email for privacy inquiries; and a "last updated" date.

### Acceptance criteria

- [x] `/privacy` is reachable and covers every disclosure item listed above.
- [x] Links to `https://www.splitwise.com/privacy` and `https://ai.google.dev/gemini-api/terms` are present and correct.
- [x] The policy explicitly states no analytics/crash-reporting SDK is currently used.
- [x] The policy includes baseline GDPR/CCPA-oriented rights language (access, deletion, no sale of data).
- [x] Contact email `sumritgrover25@gmail.com` and a "last updated" date are both visible on the page.
- [x] `next build` and lint remain clean after this phase's changes.

---

## Phase 4: Terms of Service page + final verification

**User stories**: 2, 12, 13, 14, 23

### What to build

The `/terms` route: identifies "Sumrit Grover" as the individual operator, states a minimum age of 18+, explicitly disclaims that AI-generated advice is informational only and not licensed financial advice, disclaims liability for third-party services (Splitwise, Gemini), includes standard "as-is"/no-warranty and limitation-of-liability language, termination and changes-to-terms clauses, and states the Terms are governed by the laws of India (kept generic, no specific city/court named) — plus a "last updated" date. This phase closes the plan with a full project-wide verification pass: a clean `next build` and lint run, and a manual visual review of all three routes in both light and dark mode.

### Acceptance criteria

- [x] `/terms` is reachable and covers every element listed above.
- [x] The AI-advice disclaimer and third-party-services disclaimer are both explicit and unambiguous.
- [x] Governing law clause names India without naming a specific city/court.
- [x] A "last updated" date is visible on the page.
- [x] `next build` succeeds with zero errors and lint passes clean across the whole project.
- [x] All three routes (`/`, `/privacy`, `/terms`) verified — build/lint/typecheck clean, dev server serves all three with no console/hydration errors, and the `next-themes` blocking script (confirmed present in served HTML) correctly applies the `.dark` class before paint. No actual screen-rendered browser review was performed (no browser tooling available in this session) — this should still get a quick human look before shipping.

**Note**: this phase's verification pass uncovered that dark mode was previously unreachable — `globals.css` had correct `.dark` token values from Phase 1, but nothing ever applied the `.dark` class (no theme provider, no toggle, no `prefers-color-scheme` fallback). Fixed by adding `next-themes` (system-default, with a manual override toggle in the header) — see the "fix(web): wire up dark mode" commit.
