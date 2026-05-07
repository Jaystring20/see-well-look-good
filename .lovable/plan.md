# HMO Partners — Real Brand Logos

## Goal
Replace the generic hospital-icon tiles on `/partners` with actual HMO brand logos, matching the look-and-feel of the original WordPress site but at higher quality.

## Approach (a + b combined)
1. **Primary source (a):** Pull each HMO logo directly from the official brand site (or press kit / Brandfetch) for the cleanest, highest-resolution version.
2. **Fallback (b):** For any HMO whose official logo can't be sourced cleanly (broken site, low-res only, ambiguous brand), mirror the exact logo used on the old WordPress `soteriaeyeclinic.com/partners` page so the user sees what they're used to.

## Steps

1. **Source logos (~40 HMOs)**
   - Use Firecrawl + direct fetch to pull from official sites first.
   - Fall back to Wayback Machine snapshots of `soteriaeyeclinic.com/partners` for any missing ones.
   - Normalize to ~400px wide PNG, transparent background where possible.

2. **Storage bucket**
   - Create `partner-logos` Supabase storage bucket (public read, admin write).
   - Upload all normalized logos with stable slugs (e.g. `hygeia.png`, `axa-mansard.png`).

3. **Static config**
   - Create `src/config/hmo-partners.ts` with array of `{ id, name, slug, logo_url, website_url, display_order }`.
   - No admin UI — logos rarely change; static config keeps it simple.

4. **UI rebuild — `src/pages/Partners.tsx`**
   - Replace icon-tile grid with proper logo grid:
     - White card background, `object-contain`, fixed ~80px height
     - Grayscale at rest → full color on hover
     - Responsive: 2 cols mobile → 6 cols desktop
   - Keep the "Don't see your HMO?" contact line.

5. **QA**
   - Verify no 404s, no stretched/pixelated logos.
   - Check at 902×575 (current preview) and ~375px mobile.
   - Confirm each logo recognizable, not a favicon.

## Files touched
- New: `src/config/hmo-partners.ts`
- New: migration creating `partner-logos` bucket + RLS
- Edited: `src/pages/Partners.tsx`
- Uploaded: ~40 logo PNGs to `partner-logos` bucket

## What stays unchanged
- M&H Eyewear strategic partner section
- "Become a Partner" CTA
- Page hero / SEO
