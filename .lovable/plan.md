## Replicate Visionary Eye Care's Branches Page for Soteria

Port the entire Branches experience from "Visionary Eye Care" into this project, keeping the same structure, components and interactions, but in **Soteria's clinical-blue brand voice** (no M&H/eyewear copy on this page — Soteria is a clinic).

### What gets ported

1. **`src/pages/Branches.tsx`** — rewrite to mirror Visionary's flow:
   - Branch cards grid (1 / 2 / 3 columns responsive)
   - Click a card → highlights that branch on the map below
   - Eye icon on hover → opens a detail dialog with full info + actions
   - Map under the grid centred on the highlighted (or default head-office) branch
   - Expansion CTA at the bottom

2. **New components** under `src/components/branches/`:
   - `BranchCard.tsx` — replaces the existing horizontal card with the new **square (4:3) gradient tile** (centered name + address, head-office / flagship badges, hover Eye button, MapPin at bottom, active-ring state).
   - `BranchDetailDialog.tsx` — modal with address, phone, email, hours, features, and 3 CTAs (Call, Get Directions, Book Appointment / Shop Eyewear).
   - `BranchMap.tsx` — OpenStreetMap iframe with floating branch label; falls back to a "select a branch" empty state.
   - `BranchExpansionCTA.tsx` — keep file name, but rebuild as the gradient-hero card with "Can't Find a Nearby Location?" heading and a Contact button (replaces current implementation).
   - Delete `BranchMapPlaceholder.tsx` (replaced by `BranchMap.tsx`).

### Soteria-brand adaptations (no raw M&H copy)

| Where | Visionary text | Soteria text |
|---|---|---|
| SEO title | M&H Eyewear Branches in Nigeria | Soteria Eye Clinic Branches in Nigeria |
| Sub-headline | Find an M&H Eyewear location… | Find a Soteria Eye Clinic location across Lagos, Delta and Uyo |
| Flagship badge | Flagship | Flagship Clinic (only when `is_mh_location` is true — kept since the data column exists) |
| Detail dialog "Shop Eyewear" CTA | as-is | **Book Appointment** (Soteria prioritises clinical services; the M&H-flagship variant simply links to `/eyewear` partner page) |
| Expansion CTA Contact button | unstyled link | links to `/contact` |

Visual tokens stay identical (uses existing `--primary`, `--accent`, `gradient-hero`, `gradient-subtle` which are already defined in `index.css`) — Soteria's clinical-blue primary will automatically theme the badges, ring, map label and CTA.

### Wiring details

- Use the existing `useBranches` hook from `@/hooks/useBranches` (Visionary uses `@/modules/branches/hooks/useBranches`; the Soteria hook returns the same `Branch` shape from the shared Supabase backend, so no schema work is needed).
- `Branch` type imported from `@/hooks/useBranches` (current pattern).
- The "Get Directions" button will open Google Maps with `https://www.google.com/maps/search/?api=1&query=…address…` (small UX improvement vs Visionary's no-op button).
- The Detail dialog's secondary CTA links to `/booking` for clinical branches and `/eyewear` for M&H flagships.

### Out of scope

- No DB migration (the `branches` table already has every field used: `is_head_office`, `is_mh_location`, `region`, `phone`, `email`, `hours_*`, `features`, `latitude`, `longitude`).
- No changes to `useBranches`, navigation, or admin branches.
- No copy changes outside the Branches page.
