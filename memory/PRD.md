# Diarch Group — Government Contracts Website

## Original Problem Statement
Build a world-class, enterprise-grade Government Contracts & Infrastructure website for **Diarch Group Government Contracts**, designed to resemble industry leaders such as Larsen & Toubro and Tata Projects. The site must communicate trust, authority, scale and government-grade professionalism through a Light-first Authority theme — **Deep Blue (#0F2A5C) · Premium Gold (#C9A84C) · Ivory White (#F8F5F0)**.

## User Personas
- **Public-sector officers** (CPWD, MoRTH, NHAI, Bihar BCD, BSRDC, BIADA) reviewing the firm's compliance, empanelments and past performance before initiating a partnership discussion or tender pre-qualification.
- **Engineers, consultants and partners** evaluating Diarch's capabilities, execution framework and project portfolio.
- **Press & general public** browsing news, leadership and announcements.

## Core Requirements (8 pages)
1. **Home** — Hero, KPI counters, Services grid, Featured Projects (filtered), Why-Choose-Us, Certifications strip, Geographic Presence map, Testimonials slider, Partnership CTA
2. **Projects** — Full grid with category + year filters, search, project-detail modal
3. **Capabilities** — 8 verticals, 3-pillar engineering framework, 6-stage process timeline
4. **Government Partnerships** — Empanelments, 4-stage procurement model, integrity-pact commitments, formal inquiry form
5. **Certifications** — Gallery of 8 active certifications, organised by category, downloadable compliance pack
6. **About Us** — Mission/Vision/Promise, journey timeline, leadership grid, core values
7. **News & Updates** — Featured + grid of announcements with search and category filters
8. **Contact** — Direct channels, contact form, regional offices, OSM map, FAQ accordion

## Key UI Features (all delivered)
- Sticky Navbar with utility bar, mobile sheet, animated underline
- Mobile bottom bar (lg-hidden)
- WhatsApp floating button (popover with WhatsApp/Call/Email) — positioned above Emergent preview badge
- KPI counters (intersection-observer animated)
- Portfolio filter chips with `layoutId` animated indicator
- Bihar division map (interactive SVG dots)
- Testimonial slider with dot pagination
- Forms (Contact, Partnership) using sonner toasts (mock-only, no backend)
- Framer-motion subtle fade-up animations throughout

## Tech Stack
- React 19 SPA · React Router v7 · Tailwind CSS · Framer Motion · Shadcn/UI primitives · sonner toasts · lucide-react icons
- Fonts: Inter (sans) + Fraunces (serif italic accent)
- HSL space-separated CSS variables → Tailwind tokens

## What's Been Implemented — 2026-02-12
- ✅ Design system (tokens, fonts, shadows, gradients, eyebrow/heading utilities)
- ✅ Layout: `Navbar` (navy-deep blue theme with gold accents), `Footer`, `WhatsAppFAB` (z-[60], bottom-24 lg:bottom-6), `MobileBottomBar`
- ✅ Common: `Logo`, `Counter`, `SectionHeading`, `FadeUp`, `PageHeader` (with breadcrumbs)
- ✅ Mock data: KPI_STATS, SERVICES (8), FEATURED_PROJECTS (8 with `slug` + detailed metadata, gallery, highlights, compliance), PROCESS_STEPS (6), CERTIFICATIONS (8), TESTIMONIALS (3), BIHAR_DIVISIONS (10), NEWS_ITEMS (6), LEADERSHIP (4), FAQS (6), CORE_VALUES (5)
- ✅ Home page: 9 sections wired together
- ✅ All 7 secondary pages built: Projects, Capabilities, Partnerships, Certifications, About, News, Contact
- ✅ **Project detail pages at `/projects/:slug`** with hero, metadata bar, image gallery (thumbnail switcher), highlights list, scope, compliance stack, related-projects, prev/next navigation. Project cards now link instead of opening modal.
- ✅ App.js: BrowserRouter, ScrollToTop, all 9 routes (8 pages + `/projects/:slug`) + 404 fallback to Home, Toaster
- ✅ data-testids on every interactive element and page container
- ✅ Frontend testing agent: 100% pass on functional flows, 0 console errors, responsive verified

## Architecture
```
/app/frontend/src/
├── App.js                       # Router + global layout
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx             # search + filters + modal
│   ├── Capabilities.jsx
│   ├── Partnerships.jsx         # mock inquiry form
│   ├── Certifications.jsx
│   ├── About.jsx                # timeline + leadership
│   ├── News.jsx                 # search + filters
│   └── Contact.jsx              # form + offices + OSM + FAQ
├── components/
│   ├── layout/                  # Navbar, Footer, FABs
│   ├── common/                  # PageHeader, FadeUp, Counter, SectionHeading
│   ├── sections/                # Home page sections
│   ├── brand/Logo.jsx
│   └── ui/                      # shadcn primitives
└── data/mockData.js
```

## Backlog / Roadmap
**P1 (next session, if requested):**
- Wire Contact + Partnership forms to a real FastAPI backend (store in MongoDB, send notification email via Resend/SendGrid)
- Sticky mega-menu with capability previews
- Active Tenders public page (currently #tender anchor only)
- Careers page (currently linking to /contact)

**P2:**
- Light/dark theme toggle (dark tokens already declared in `:root.dark`)
- Multilingual support (English + Hindi)
- Analytics + privacy consent banner
- SEO meta tags per page + OpenGraph images
- CMS-backed news/announcements
- Image lazy-loading optimisation + WebP

## Known Notes
- All forms are **MOCKED** (no backend) — submission shows sonner toast and clears form
- Images sourced from Unsplash/Pexels — replace with client-owned project photography before production
- OpenStreetMap embed for Patna office — replace with Google Maps embed (or self-hosted MapTiler) if branded experience required
- WhatsApp FAB z-index lifted to 60 to clear Emergent preview badge

## Test Coverage
- Frontend testing agent (iteration 1): 100% pass, 0 console errors, all 8 routes verified
- Test report: `/app/test_reports/iteration_1.json`
