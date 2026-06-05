## Goal

Reposition the site as **VizionMinds Technology Group** — an enterprise group hub that routes visitors to platforms (in development), services (current revenue), and company information. Hide the Minds platform for now.

## Proposed Information Architecture

Top-level navigation (replaces current 7-item nav):

```text
Home  |  Platforms ▾  |  Services  |  Impact  |  Company ▾  |  Contact
```

### Platforms (mega-menu or dedicated index page)
Positioned as **"Platforms in Development / R&D"** — not finished products. Each gets its own sub-page.

- **Analytical Intelligence Platform** — sophisticated analytics (new)
- **Space Intelligence Platform** — existing `/space` content, repositioned
- **Digital Twin Platform** — new
- *(AgriSpace, Medical, Finance prototypes folded in as research initiatives under the relevant platform, or kept on a "Research" sub-page)*

### Services (current page: Products → renamed)
What the group sells today:
- Applied AI & agentic systems consulting
- Capability building & enablement
- Technology R&D engagements

### Impact
Keep existing page; reframe as case studies, research outputs, and group reach (UK / US / Pan-Africa).

### Company (mega-menu)
- About — group overview, entities (Vizionminds LTD UK, Vision Labs LTD Nigeria)
- Leadership — text-only bios (no personal photos per memory)
- Careers (placeholder/optional)
- Press / Newsroom (optional)

### Hidden / removed from public nav
- **Minds** — route remains accessible directly but removed from nav
- **Labs Dashboard** — internal, stays unlinked
- **Space** — folded under Platforms

## Homepage structure (group hub)

```text
1. Hero — "VizionMinds Technology Group" cinematic hero (keep current N.JEY treatment)
2. Group statement — one paragraph: who we are, UK/US/Pan-Africa, product-led + R&D
3. Platforms grid — 3 cards: Analytical / Space Intelligence / Digital Twin
   Each card: name, one-line description, "In development" tag, link to platform page
4. Services strip — 3 services with short copy + link to /services
5. Impact teaser — selected outcomes + link to /impact
6. Group structure — Vizionminds LTD (UK) + Vision Labs LTD (Nigeria) entity cards
7. CTA — Contact / Partner with us
8. Footer — legal entities, rights language
```

## Route changes

| Current | New |
|---|---|
| `/products` | `/services` (rename, repurpose) |
| `/space` | `/platforms/space-intelligence` |
| *(new)* | `/platforms` (index) |
| *(new)* | `/platforms/analytical-intelligence` |
| *(new)* | `/platforms/digital-twin` |
| `/minds` | kept but removed from nav |
| `/about`, `/impact`, `/contact` | unchanged |

Redirects: `/products` → `/services`, `/space` → `/platforms/space-intelligence` (via route aliases).

## Tone & positioning guardrails (already in memory)
- Platforms labeled "In development" / "R&D" — never marketed as shipping products
- Professional, institutional tone; no startup clichés
- Dark cinematic aesthetic preserved
- Footer references both legal entities

## Implementation scope (build phase)

1. Update `Navigation.tsx` nav links + add Platforms / Company dropdowns
2. Update `App.tsx` routes (new platform pages, rename products→services, alias old routes)
3. Rebuild `Index.tsx` homepage sections (keep hero, replace mid-sections with group-hub structure)
4. Create `/platforms` index + 3 platform sub-pages (scaffold with hero, overview, capabilities, status)
5. Rename `Products.tsx` → `Services.tsx`, rewrite copy as services
6. Move `Space.tsx` content into `/platforms/space-intelligence`
7. Remove Minds from nav (keep route)
8. Update footer + sitemap.xml with new URLs

## Open questions before building

- Do you want **AgriSpace / Medical / Finance** kept as separate research prototype pages, folded into platform pages, or removed from public site for now?
- For Platforms sub-pages: should I scaffold with placeholder copy you'll refine, or do you have draft content for Analytical Intelligence and Digital Twin?
- Keep "Space" wording or rename to "Space Intelligence" everywhere?