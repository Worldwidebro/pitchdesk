# ⚡ Pitch Kit

**Interactive Demo & Presentation System**

> Story + Interaction + Live Product + Visual Proof

Pitch Kit combines the best open-source presentation tools into a single, cohesive system for building demo experiences that actually close deals.

## Interactive PitchDesk

Open `/interactive` for a synthetic interactive deck with audience selection, slide navigation and a revenue scenario calculator. See [implementation roadmap](docs/INTERACTIVE-PITCHDESK.md) for tools, skills, integrations and release gates.

## 🎯 What This Is

Most people think: presentation = slides. The real answer is:

```
Presentation = Story + Interaction + Live Product + Visual Proof
```

Pitch Kit implements this as **4 integrated demo modules**:

| Module | Purpose | Tech |
|--------|---------|------|
| 🎤 **Presentations** | Interactive slide decks | Slidev (Markdown → slides) |
| ✨ **Scrollytelling** | Scroll-driven narratives | GSAP + ScrollTrigger |
| 🧪 **Live Sandbox** | Interactive component previews | Next.js + Framer Motion |
| 📊 **Dashboard** | Metrics, funnels, social proof | Animated dashboard UI |

## 🔄 The Pitch Flow

```
Hook (Slidev)
  → Demo (Next.js site)
    → Experience (GSAP scroll)
      → Proof (Dashboard)
        → Close (CTA / offer)
```

## 🛠 Tech Stack

- **Next.js 14** — App framework & SSR
- **Slidev** — Markdown → interactive slides
- **GSAP + ScrollTrigger** — Premium scroll animations
- **Framer Motion** — React animation primitives
- **Tailwind CSS** — Utility-first styling
- **TypeScript** — Type safety

## 🚀 Quick Start

```bash
# Clone and install
git clone https://github.com/your-org/pitch-kit.git
cd pitch-kit
npm install

# Run Next.js app (demo hub on port 3000)
npm run dev

# Run Slidev presentation (on port 3030)
npm run slides
```

## 📁 Project Structure

```
pitch-kit/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                   # Demo hub landing
│   ├── presentations/page.tsx     # Slide deck browser
│   ├── showcase/page.tsx          # GSAP scrollytelling demo
│   ├── sandbox/page.tsx           # Live component sandbox
│   ├── dashboard/page.tsx         # Metrics & proof dashboard
│   ├── layout.tsx                 # Root layout + navigation
│   └── globals.css                # Theme + utilities
├── components/
│   ├── ui/                        # Shared UI (Card, Navigation, SectionHeading)
│   ├── scrollytelling/            # GSAP ScrollSection component
│   ├── slides/                    # Slide-specific components
│   ├── demo/                      # Sandbox demo components
│   └── dashboard/                 # Dashboard-specific components
├── lib/
│   ├── constants.ts               # Demo modules, pitch flow, tech stack
│   ├── types.ts                   # TypeScript interfaces
│   ├── gsap.ts                    # GSAP registration utility
│   └── utils.ts                   # cn(), delay(), stagger()
├── slides/                        # Slidev markdown decks
│   ├── main-deck.md               # Full pitch presentation
│   ├── investor-deck.md           # Investor/fundraising deck
│   └── product-demo.md            # Product feature walkthrough
└── public/                        # Static assets
```

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server (port 3000) |
| `npm run build` | Build Next.js for production |
| `npm run slides` | Start Slidev dev server (port 3030) |
| `npm run slides:build` | Build Slidev as SPA |
| `npm run slides:export` | Export Slidev to PDF |

## 🎨 Design System

- **Theme:** Dark mode with purple/violet accent (`#a78bfa`)
- **Glass morphism:** `.glass` and `.glass-strong` utility classes
- **Glow effects:** `.glow-sm`, `.glow-md`, `.glow-lg`
- **Background patterns:** `.bg-grid`, `.bg-dots`
- **Animations:** `fade-up`, `slide-in-right`, `shimmer`, `float`

## 🧩 Inspired By

This project combines patterns from:

- [Reveal.js](https://github.com/hakimel/reveal.js) — HTML presentations
- [Slidev](https://github.com/slidevjs/slidev) — Markdown → slides
- [Spectacle](https://github.com/FormidableLabs/spectacle) — React presentations
- [Storybook](https://github.com/storybookjs/storybook) — Component demos
- [GSAP](https://github.com/greensock/GSAP) — Premium animations
- [Lenis](https://github.com/studio-freight/lenis) — Smooth scroll
- [Magic UI](https://github.com/magicuidesign/magicui) — Animated components
- [Aceternity UI](https://github.com/aceternity/ui) — Landing animations
- [Remotion](https://github.com/remotion-dev/remotion) — Video from code
- [shadcn/ui](https://github.com/shadcn/ui) — UI components

## 📄 License

MIT

## [[Repository Service Registry]]

This repository is a proposed provider in the Worldwidebro ecosystem. Confirm the service against the implementation and accountable owner before operational routing.

| Attribute | Proposed assignment |
| --- | --- |
| Service domain | Sales |
| Primary consumer | [[WorldwidebroVex]] ([repository](https://github.com/Worldwidebro/WorldwidebroVex)) |
| Responsibility | Investor and client presentation assets |
| Candidate reference | repo-service-277 |
| Verification | Proposed; verify against README/code |

### [[Service Contract]]

- **Inputs:** Authorized leads, customer requests, campaign or service context.
- **Outputs:** Qualified handoffs, customer outcomes and performance records.
- **Ownership:** Resolve the repository and consumer IDs with [[IDCrosslink]], and confirm venture ownership in [[VentureRegistry]].
- **Handoff:** Register the provider-to-consumer relationship in [[connections]] with an interface, authorization and evidence; publish verified topology through [[maps]].
- **Evidence:** Record source, revision, operating status and validated results in [[companybrain]]. Use [[SSOT]] for canonical authority and [[IzaOs]] for approved execution.

[Repository service candidates](https://github.com/Worldwidebro/SSOT/blob/main/registries/repository-service-candidates.json) · [Identity](https://github.com/Worldwidebro/IDCrosslink) · [Connections](https://github.com/Worldwidebro/connections) · [Maps](https://github.com/Worldwidebro/maps) · [CompanyBrain](https://github.com/Worldwidebro/companybrain)

## Permanent venture library

[Browse the readiness index](ventures/README.md) or open `/interactive/staffing` for a synthetic cost comparison. The public calculator has no connection to private drafts or approved prices. The index covers 37 candidates from Worldwidebro/VentureRegistry 01-registries/MASTER-VENTURE-REGISTRY.yaml and six additional owner-context IDs as of 2026-12-30. Neither source proves ownership. Reconcile CON-001 (Ace Construction vs AceBuildsConstruction) and FIN-001 (GenixBank Lite vs GenixBanks) before confirming names. IDCrosslink candidate entries alone do not confirm identity.

Run from the repository root. Use JSON arrays of id/name objects for imports. The master file currently uses JSON syntax.

```sh
node scripts/pitches.mjs sync ../VentureRegistry/01-registries/MASTER-VENTURE-REGISTRY.yaml
node scripts/pitches.mjs draft OPS-001 enterprise
node scripts/pitches.mjs learn OPS-001 /path/to/sanitized-feedback.json
node scripts/pitches.mjs index
node scripts/pitches.mjs check
node --import tsx --test tests/*.test.ts tests/*.test.mjs
```

Sync adds IDs, rejects conflicting names and retains prior work. Review removed ventures manually. Edit a pitch.json brief and regenerate the index. For proof include claim, source and date. Feedback requires date (YYYY-MM-DD), outcome (open/won/lost), objection and lesson. Use only approved anonymized summaries. Never commit customer data, private pricing or internal negotiation notes. Review lessons before reuse. Generated Markdown is an internal draft. Verify all claims and approve each export independently.

[Audience templates](registries/pitch-types.json) · [Feature review queue](registries/pitch-features.json) · [Research bookmarks](registries/pitch-resources.json). Bookmarks are leads for research, not validated integrations.

## Vercel preparation queue

[Open the full project list sorted by next action](ventures/READINESS.md). This dated inventory extends the initial seed above. It is an internal planning view. Proposed briefs are discovery hypotheses. Verify capability, buyer, ownership, evidence and commercial terms before use.

Refresh registries/vercel-projects.json from all team projects, taking the most recent production deployment per project, including failed or pending attempts. Store only the listed metadata fields. Join IDCrosslink by project ID, preserve unresolved rows and review aliases. Update expectedProjects from the independent team count. Run the pitch sync for new matched IDs, then run:

```sh
node scripts/pitches.mjs index
node scripts/readiness.mjs
node scripts/readiness.mjs --check
```

The preparation queue uses the brief and proof records, identity exceptions and deployment state. It does not import commercial readiness percentages or publish private data. Rebuild both reports after edits. A proof record triggers manual review only.
