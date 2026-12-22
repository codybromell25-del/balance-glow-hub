# AGENTS.md

## Technical & architecture rules

- Render visual logos through BrandLogo and seasonal browser icons through SeasonalBrandIcons; use the shared seasonalBrand gate so temporary branding ends consistently.

- Retired promotions must fail closed in the shared sale gate, including preview overrides, and their public offer routes must redirect to regular pricing so expired checkout links cannot remain accessible.

- Microsoft Clarity analytics: the tracking script (project ID `upky6ovmbb`) lives in `index.html`; data is pulled through the `clarity-report` edge function using the `CLARITY_API_TOKEN` secret (Clarity Data Export API, `https://www.clarity.ms/export-data/api/v1/project-live-insights`, `numOfDays` 1–3, up to 3 dimensions: Browser, Device, Country/Region, OS, Source, Medium, Campaign, Channel, URL). Traffic-report builds should combine this with project analytics; never surface the token.

- Membership plans and rollover policy are sourced from `src/lib/membershipPlans.ts` and rendered by the shared MembershipSection, so all purchase surfaces stay consistent; checkout rules remain managed in Momence.
- Upcoming events are sourced from `src/lib/communityEvents.ts`; do not fabricate booking URLs or times, and distinguish pop-up discounts from holiday guest offers.

- Optional analytics and Meta tags are loaded only by the shared TrackingConsent controller; keep advertising and analytics choices separate, retain notice/choice history, and fail closed on unresolved region. GTM stays disabled until its hosted tags are audited to prevent consent bypass and duplicate reporting.
- The Momence thank-you redirect is not verified paid-order evidence: never emit Purchase from page loads or query parameters, and keep Meta excluded from that page until payment reporting and dataset eligibility are verified.
- On-site interaction is measured with Clarity custom events (`window.clarity("event", name)`), but the Data Export API cannot return them; any automated report must therefore draw on export metrics (Traffic, ScrollDepth, DeadClicks, ScriptErrors) or a first-party counter, and say so rather than implying tap counts were pulled automatically.
- Seasonal sale prices come only from the shared sale module in `src/lib` (currently `winterSale.ts`); an offer without its own checkout link must stay hidden from visitors so the displayed price always matches what checkout charges.
