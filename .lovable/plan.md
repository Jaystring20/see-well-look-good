## Context

After comparing both projects, the booking *flow itself* is already identical between Visionary Eye Care and Soteria — same 4 steps + confirmation, same services list, same time slots, same data model and email/Meta-pixel hooks. Nothing is missing from Soteria functionally.

The real opportunity (and what will deliver the "looks much better" outcome) is a **UI/UX redesign of Soteria's booking page** in the clinical-blue brand, keeping all current logic intact.

## Steps preserved (no logic changes)

1. Select Branch → 2. Choose Service → 3. Pick Date & Time → 4. Review & Confirm → 5. Confirmation
- Auth-required gate, role-based "verification required" gate, and email/Meta-pixel side effects all stay exactly as today.

## UI/UX upgrade — Soteria brand

### 1. Two-column layout on desktop, stacked on mobile
- **Left column (sticky):** Brand hero panel. Clinical-blue gradient (`--primary` → deeper shade), "Book Your Eye Exam" headline, supporting copy, trust strip ("15+ years • 7 branches • 40+ HMO partners"), small "Need help?" call-now block linking to the Soteria phone number.
- **Right column:** the actual step card.

### 2. Refined progress indicator
- Replace the round numbered chips with a slim **segmented progress bar** with step labels underneath ("Branch · Service · Date & Time · Review"). Active step in clinical blue, completed steps with a subtle check, upcoming muted. Animated fill on transition.

### 3. Step 1 — Branches as richer cards
- Two-column grid on `sm+`. Each card shows: branch name, head-office badge, address, city/state, opening-hours hint, distance placeholder, and a hover/selected ring in primary blue with a soft shadow. Selected state uses a checkmark in the top-right corner.

### 4. Step 2 — Services as icon tiles
- Drop the redundant Select dropdown (cards already cover it). Render services as a 2-column tile grid with a service-appropriate Phosphor icon (Eye, Stethoscope, Baby, Drop, Activity, UserCircle), title, duration pill, and a one-line description. Selected tile gets the primary-blue ring + check.

### 5. Step 3 — Calendar + time slots side-by-side
- On `md+`, calendar on the left, time slots on the right in a clean grid with morning/afternoon section labels. Disabled past dates and Sundays remain. Selected time uses primary-blue filled button; available slots use outlined buttons with hover lift.

### 6. Step 4 — Polished review summary
- Replace flat `bg-secondary/30` blocks with two cards: "Appointment Details" and "Patient Information", each with an icon header. Notes textarea gets a character counter. Primary CTA "Confirm Booking" becomes full-width on mobile.

### 7. Step 5 — Celebratory confirmation
- Larger success state: animated check-circle in a clinical-blue halo, appointment summary card, prominent "Add to Calendar" download (.ics) link, and two CTAs ("View My Appointments" and "Back to Home"). Email-sent reassurance line stays.

### 8. Sticky mobile action bar
- On viewports < `md`, the Back / Continue buttons stick to the bottom of the screen above the bottom nav (`safe-area-bottom`), so the primary action is always reachable on long step content (especially the calendar + time slots).

### 9. Auth & verification gates — brand polish
- "Sign In Required" and "Account Verification Required" panels get the same brand hero treatment (clinical-blue gradient, refined typography), keeping the current redirect link `/login?redirect=/booking`.

## Design tokens used

All styling via existing semantic tokens — `--primary`, `--primary-foreground`, `--accent`, `--muted`, `--card`, `--border`, plus shadows already in `index.css`. No raw hex/HSL in components. If a clinical-blue gradient token doesn't exist, add `--gradient-clinical` to `index.css` and reference it.

## Out of scope

- No DB migrations, no edge-function changes, no new hooks.
- No changes to Visionary or to other Soteria pages.
- Calendar slot availability stays static (same `TIME_SLOTS`); real slot lookup is a separate future task.

## Files to touch

- `src/pages/Booking.tsx` — rewrite the JSX/layout; logic untouched.
- `src/index.css` — add a `--gradient-clinical` token if missing.
- (Optional) extract sub-components into `src/components/booking/` (`BookingProgress.tsx`, `BranchPickerCard.tsx`, `ServiceTile.tsx`, `TimeSlotGrid.tsx`, `BookingSummary.tsx`, `BookingHero.tsx`) to keep `Booking.tsx` under ~250 lines.
