# Source Remaining HMO Logos via Firecrawl

## Goal
Replace the 24 text-only HMO partner entries in `src/config/hmo-partners.ts` with real brand logos wherever a clean asset can be sourced.

## Remaining text-only partners (24)
Mediplan, Capitol Hill, Swift Health, Century Medic Aid, Nonsuch HMO, First Guarantee HMO, UNIC Insurance, ProHealth HMO, Wellness Healthcare, Serene Healthcare, Twins Medium Clinic, United Healthcare, Sterling Health, Regenix, Rothauge, Life Action Plus, Oceanic Health, DOT HMO, HCI Healthcare, Hyssop Health, Gorah Medicare, Greenfield Health, Fountain Healthcare, Roding Healthcare.

## Approach

1. **Resolve official domains** for each partner via Firecrawl `search` (Nigeria-scoped queries like `"<name> HMO Nigeria"`). Prefer `.com.ng` / `.com` corporate sites. Fall back to a Wayback snapshot of the old `soteriaeyeclinic.com/partners` page for any name we can't find.

2. **Extract logo URL** per partner using Firecrawl `scrape` with the `branding` format (returns `branding.logo` / `images.logo`). If branding fails, scrape the homepage HTML and pick the header `<img>` matching `logo`.

3. **Download & normalize**
   - Save each asset to `src/assets/hmo-logos/<slug>.<ext>`.
   - Keep original format if PNG/SVG/WEBP with transparency; otherwise convert to PNG.
   - Skip anything that comes back as a favicon (<64px), placeholder, or 404 — leave that partner as text-only.

4. **Update `src/config/hmo-partners.ts`**
   - Add `import` + `{ logo, website }` for every successfully sourced partner.
   - Keep the `HmoPartner` interface and ordering intact.
   - Any partner we couldn't source stays text-only (the existing UI already handles that gracefully).

5. **QA**
   - Verify build has no missing-asset imports.
   - Visit `/partners`, confirm new logos render at the correct size (max-h-14, object-contain, grayscale → color on hover) at 902×575 and ~375px.
   - Confirm no broken images, no stretched logos, no oversized SVGs.

## Files touched
- New asset files under `src/assets/hmo-logos/` (up to 24, however many we successfully source)
- Edited: `src/config/hmo-partners.ts`

## Unchanged
- `src/pages/Partners.tsx` (UI already supports both logo and text-only modes)
- M&H Eyewear strategic partner section
- Any partner whose logo can't be cleanly sourced (stays text-only)

## Notes
- Uses the existing Firecrawl connection.
- No DB / migration changes — logos remain bundled assets via Vite imports for cache-busting and offline support.
