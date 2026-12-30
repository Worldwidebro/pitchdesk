# Interactive PitchDesk roadmap — 2026-12-30

Reuse Next.js, Slidev, GSAP, Framer Motion and the existing deck generator. The new /interactive route is a synthetic local demonstration, not an investor portal. Run npm ci, npm run build, npm run lint and npx tsx --test tests/pitchdesk-model.test.ts before merge.

## Target architecture
Three levels: interactive slides; intelligent decks (personalization, Q&A, analytics); application decks (authenticated evidence, live approved data, calculators, product demos). Keep Slidev PDF export; evaluate PptxGenJS for PPTX and Playwright for PDF/browser testing. Add builder, viewer, investor portal and admin incrementally within existing app routes. Engines: presentation, storytelling, personalization, financial modeling, analytics, export. Reuse shared components and existing slides; six audience templates: investor, sales, partner, lender, grant, acquisition.

## Tool and plugin registry (candidates, not verified integrations)
Hosted: Storydoc, Genially, Supademo, Gamma, Figma, Pitch, Prezi, Canva, Lovable, Storyflow (MCP availability unverified).
Open source: reveal.js, Slidev, Spectacle, Marp, PptxGenJS, Motion, React Flow, Three.js, Recharts, Apache ECharts, Excalidraw, Remotion, Playwright, PostHog. Prefer existing dependencies; evaluate licenses and security before adding.
Connectors: Figma design; Lovable prototype; Google Slides export; GitHub versioning; Vercel hosting; Supabase authentication/storage; Notion approved evidence; Jotform inquiries; Cal.com booking; ClickUp production; Offhand handoffs. Vercel AI SDK for grounded Q&A. No external connector enabled by this change.

## Proposed cross-repository contracts
Worldwidebrotools: tool registry; WorldwidebroSoftware: templates; Connections: adapter/API/MCP/webhook contracts; IDCrosslink: canonical venture/repository/deck/audience IDs; SSOT and VentureRegistry: approved facts; Maps: approved topology; WorldwidebroGrowth and Funnel: conversion; WorldwidebroCRM: consented lead events; TaskEngine: generation jobs; ScheduleOS: approved refresh; WorldwidebroAgents: production agents; VEX: portfolio management; PartnerPortal and ClientPortal: isolated views; Worldwideshield: access controls. All are proposed, not operationally verified. Resolve IDs rather than inventing them.

## 24 skill requirements
Research: market research, competitor intelligence, investor research, pitch storytelling.
Design: slide design, brand consistency, image generation, motion design.
Finance: financial modeling, revenue projections, valuation modeling, scenario analysis.
Development: interactive presentations, data visualization, product demonstrations, responsive development.
Distribution: presentation publishing, audience personalization, engagement analytics, CRM integration.
Governance: fact verification, financial validation, accessibility testing, confidentiality review.

## Release gates
- [ ] Validate build, lint, model tests, mobile navigation and keyboard accessibility.
- [ ] Add versioned deck schema with source, date, approval, audience and canonical IDs.
- [ ] Implement private storage, tenant isolation and authorization tests before using real data.
- [ ] Add evidence-backed Q&A, export parity, consented analytics and idempotent CRM handoff.
- [ ] Verify adapter contracts and synthetic end-to-end workflow.
- [ ] Obtain approval before public publishing of business data, outbound messaging, booking, tracking or schedules.
