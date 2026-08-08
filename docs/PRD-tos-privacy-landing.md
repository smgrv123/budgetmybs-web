# PRD: ToS / Privacy Policy / App Landing Site

## Problem Statement

`budgetmybs` (the React Native/Expo app, separate repo) is in App Store release prep. Apple requires a working, publicly-hosted privacy policy URL and a completed App Privacy questionnaire before a build can even be distributed via TestFlight — not just for final release. Right now there is no privacy policy, no terms of service, and no public landing page for the app anywhere. The app also isn't in TestFlight or the App Store yet (Apple Developer Program enrollment is still pending), so anything built can't yet link to a real download destination.

## Solution

Build a small, separate, statically-exported Next.js site (this repo, `budgetmybs-web`) hosted on Vercel at `budgetmybs.sumritgrover.com`, containing three pages: a Privacy Policy and Terms of Service that accurately disclose the app's actual data flows, and a lightweight landing page introducing the app with a "coming soon" placeholder in place of a real App Store link until one exists. The site's visual design (colors, typography, corner radius) mirrors the actual `budgetmybs` mobile app's theme so it reads as the same product rather than a generic template.

## User Stories

1. As the developer, I want a publicly hosted Privacy Policy URL, so that I can satisfy Apple's requirement to enable TestFlight distribution.
2. As the developer, I want a publicly hosted Terms of Service, so that I can limit liability for AI-generated financial advice being informational only.
3. As an Apple App Review reviewer, I want an accurate, complete Privacy Policy describing all third-party data sharing, so that the App Privacy questionnaire doesn't get flagged as a declared-vs-actual mismatch.
4. As a prospective user reading the Privacy Policy, I want to understand exactly what happens to my financial data, so that I can decide whether to trust the app with my budgeting information.
5. As a prospective user, I want to know my transaction data is stored locally on my device by default, so that I feel confident the app isn't uploading my finances to an unknown server.
6. As a user who connects Splitwise, I want to know my expense data is shared with Splitwise's own service, so that I understand where my data goes when I opt into that integration.
7. As a user of the AI chat feature, I want to know my financial context is sent to Google's Gemini API, so that I can decide how much sensitive detail to share in a prompt.
8. As a user on Gemini's free/unpaid tier, I want to know my prompts may be reviewed by humans or used to improve Google's models, so that I don't share information I wouldn't want reviewed.
9. As a user receiving Impulse Buy Cooldown reminders, I want to know these are scheduled entirely on my device, so that I understand no server tracks my purchase-consideration behavior.
10. As a user, I want a clear description of how to delete my data, so that I can leave the app cleanly if I choose.
11. As an EU or California resident, I want the Privacy Policy to include baseline GDPR/CCPA rights language, so that the policy holds up even though the app is distributed worldwide by default.
12. As the developer, I want the Terms of Service to explicitly disclaim that AI-generated advice isn't licensed financial advice, so that I reduce liability exposure and a known App Review friction point.
13. As the developer, I want the Terms of Service to state a minimum age of 18, so that I avoid COPPA/parental-consent obligations entirely.
14. As the developer, I want the Terms of Service governed by Indian law, so that the legal terms match my actual jurisdiction as an individual developer.
15. As a visitor to the landing page, I want a short, factual description of what BudgetMyBS does, so that I understand the app's value before it's available to download.
16. As a visitor to the landing page before public release, I want a clear "coming soon" indicator instead of a broken or misleading download link, so that I'm not confused about availability.
17. As the developer, I want the CTA to be static with no email capture or backend, so that the site stays a pure static export with no added infrastructure or privacy surface area.
18. As a visitor on any page, I want consistent navigation linking Home, Privacy, and Terms, so that I can find the legal pages from anywhere on the site.
19. As the developer, I want the site's visual design to match the actual `budgetmybs` mobile app, so that it doesn't look like an unbranded generic template.
20. As the developer, I want to keep the same URL long-term regardless of where it's hosted, so that I never have to update the hardcoded in-app Settings link (which requires shipping a new build) or resubmit App Store Connect metadata due to a URL change.
21. As the developer, I want the site statically exported, so that it can be hosted cheaply and simply with no server to maintain for a purely informational site.
22. As the developer, I want the Privacy Policy to state plainly that no analytics or crash-reporting SDKs are currently used, so the disclosure stays accurate and doesn't overstate data collection.
23. As the developer, I want a "last updated" date on both legal documents, so changes over time are auditable by users and reviewers.

## Implementation Decisions

- Separate deployable project (this repo, `budgetmybs-web`), independent of the `budgetmybs` React Native app repo. Already scaffolded with Next.js 16 (App Router) and shadcn/ui.
- Static export: `output: 'export'` with `images.unoptimized: true` (no image-optimization server available under static export).
- Hosting: Vercel. Domain: `budgetmybs.sumritgrover.com`, a subdomain of the personal domain `sumritgrover.com`. Chosen to remain stable long-term, since it's referenced both in App Store Connect (editable anytime, no review needed) and hardcoded into the app's Settings screen (requires shipping a new build to change) — if hosting ever moves, DNS should be repointed behind this same subdomain rather than changing the referenced URL.
- Three routes: `/` (landing), `/privacy`, `/terms`, sharing a common site shell (header with nav, footer with legal links) via the root layout.
- Visual design: color, typography, and border-radius tokens are mirrored directly from `budgetmybs`'s own theme constants (`src/constants/theme/colors.ts`, `typography.ts`, `layout.ts`) rather than the shadcn default theme — implemented as CSS custom properties feeding Tailwind v4's `@theme inline` block, with separate light/dark variants. System-font stack (not a custom webfont like Geist), matching what the app itself uses on web.
- No app icon/logo on the site yet — the only icon asset in the mobile repo is still the unmodified Expo default, not real branding. Text wordmark only until real branding exists.
- Landing page CTA: static "coming soon" text/badge only — no interactivity, no email capture, no third-party form service, no KYC/identity verification of any kind (not applicable — the app never moves money or extends credit).
- No site analytics or visitor tracking added in this phase.
- Content-authority source: `budgetmybs`'s `docs/RELEASE_CHECKLIST.md` §3 (Privacy Policy & ToS requirements) and §6 (first-rejection risks) are the source of truth for required disclosures; policy content must not contradict or omit anything listed there.
- Privacy Policy discloses, verified against actual app code (not assumed from checklist prose alone):
  - Local SQLite storage as the primary data store.
  - Splitwise OAuth2/PKCE integration for bidirectional expense sync — optional, user-initiated, revocable — linking Splitwise's privacy policy (`https://www.splitwise.com/privacy`, verified live).
  - Google Gemini API integration for AI-generated financial advice, sending prompt text containing financial context — linking Google's Gemini API terms (`https://ai.google.dev/gemini-api/terms`, verified live), with an explicit note that the free/unpaid tier allows human review and use of inputs to improve Google's products.
  - Impulse Buy Cooldown notifications, confirmed 100% locally scheduled via `expo-notifications` (`src/services/notificationService.ts`) — no push server involved.
  - No analytics or crash-reporting SDK currently present (confirmed via `package.json`).
  - Data deletion via app uninstall (local data) and Splitwise disconnect (revokes third-party access).
- Privacy Policy scoped for worldwide distribution with baseline GDPR/CCPA-style rights language (access, deletion, no sale of data), despite the developer being India-based and the initial target market being India.
- Contact email for privacy inquiries: `sumritgrover25@gmail.com` — independent of the Apple Developer account email; no requirement they match.
- Terms of Service: operator identified as "Sumrit Grover" (Individual Apple Developer enrollment, not an Organization); minimum age 18+; explicit disclaimer that AI-generated advice is informational only, not licensed financial advice; disclaims liability for third-party services (Splitwise, Gemini); standard "as-is"/no-warranty and limitation-of-liability language; termination and changes-to-terms clauses; governed by the laws of India, kept generic (no specific city/court named).
- Root layout metadata includes `metadataBase` set to the production domain, plus a title template so per-page titles append "— BudgetMyBS".
- Unused Create Next App boilerplate (default SVGs, placeholder homepage copy) removed once real pages replace them.

## Testing Decisions

- This is a static content site with no business logic, state, branching, or calculations — every module (theme tokens, site shell, landing page, legal pages) is static render output.
- **No automated tests** for this PRD's scope. Verification is a successful `next build` (confirms the static export compiles across all routes with no errors) plus a manual visual review of each page in a browser, in both light and dark mode.
- No prior test conventions to follow — this is a fresh `create-next-app` scaffold with no existing test suite.
- If dynamic behavior is added later (e.g. the deferred email-capture form), test coverage for that would be scoped in a separate PRD at that time.

## Out of Scope

- Wiring the landing page's CTA to a real TestFlight or App Store link — blocked on Apple Developer Program enrollment approval and an actual public build.
- Email-capture / "notify me" signup form and any backend or third-party form service to support it (noted as a future enhancement, not built now).
- Site analytics or visitor tracking of any kind.
- App screenshots, App Store preview video, or other visual marketing assets — deferred until the app is beta-ready.
- A real app icon/logo asset — current asset is an unmodified Expo default.
- Apple Developer account setup, App Store Connect configuration, App Privacy questionnaire completion, or any other item from `budgetmybs`'s `docs/RELEASE_CHECKLIST.md` beyond hosting the legal documents themselves.
- Android/Google Play equivalent disclosures — product scope is iOS-only for now, per prior decision.
- SEO optimization work for the site.
- Custom CI/CD pipeline for deploys — assumed to use Vercel's standard Git integration.

## Further Notes

- The site's URL (`budgetmybs.sumritgrover.com`) must be treated as permanent once live: it will be entered in App Store Connect's privacy policy URL field and hardcoded into the `budgetmybs` app's Settings screen. Repoint DNS behind the same subdomain if hosting ever changes, rather than changing the referenced URL itself.
- Disclosure content was cross-checked against actual `budgetmybs` source (`src/services/notificationService.ts`, `src/services/gemini.ts`, `package.json`) rather than taken from the release checklist's prose alone, so it reflects current implementation, not just planned behavior.
- Two third-party legal URLs referenced in the Privacy Policy were verified live before inclusion: `https://www.splitwise.com/privacy` and `https://ai.google.dev/gemini-api/terms`.
- No GitHub remote exists for this repo yet, so this PRD is saved as a local Markdown file rather than filed as a GitHub issue. File it as an issue manually once a remote is set up.
