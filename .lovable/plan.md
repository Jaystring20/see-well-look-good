## Goal
Replicate the recent Soteria Signup changes inside the **M&H Eyewear** project ("Visionary Eye Care") so the signup form:
1. Visibly marks **Email** and **Phone** as required, and
2. Forces an explicit **data collection & processing consent** clause before account creation.

## Scope
File: `src/modules/auth/pages/Signup.tsx` (the M&H signup page — `src/pages/Signup.tsx` is just a re-export).
No DB, auth flow, or routing changes.

## Current state (M&H)
- Only Full Name, Email, Password, Confirm Password fields.
- Validation done with toast messages, no zod, no Terms checkbox, **no phone field**, no consent.
- Uses Card/CardHeader UI (different look from Soteria).

## Changes

1. **Add zod schema** mirroring Soteria's, adapted for M&H:
   - `fullName`, `email`, `phone` (Nigerian 10–11 digit), `password` (≥8, letter+number), `confirmPassword`, `terms` (literal true), `dataConsent` (literal true).
   - Same `.refine` for password match.

2. **Convert form state** to a single `FormState` object + `errors` object + `setField` helper, replacing the individual `useState` strings.

3. **Add a Phone field** (with `+234` prefix, same UX as Soteria), digits-only input, `required` + `aria-required`.

4. **Mark Email & Phone as required visually**:
   - Red `*` after both labels.
   - Subtle `ring-1 ring-primary/20` wrapper.
   - Helper line under each:
     - Email: "Required — used to confirm your orders and send order updates."
     - Phone: "Required — for delivery updates and order confirmation via SMS/WhatsApp."
   - Top-of-form note: "Fields marked * are required for orders and delivery follow-up."

5. **Add Terms checkbox** (links to `/terms` and `/privacy`), required.

6. **Add Data Consent panel** (bordered, `bg-muted/40`), with M&H-flavoured clause:
   > **Data collection & processing consent ***
   > I consent to M&H Eyewear collecting and processing the personal information I provide (including my name, email, phone number, delivery address, order history, and prescription details where supplied) for the purposes of:
   > - processing and delivering my orders,
   > - sending order updates and delivery notifications via email, SMS or WhatsApp,
   > - managing returns, warranty and after-sales support, and
   > - improving the products and services M&H provides to me.
   >
   > My data will be handled in line with M&H Eyewear's [Privacy Policy](/privacy) and the Nigeria Data Protection Act. I understand I can withdraw consent or request deletion at any time by contacting M&H.

7. **Persist phone to profile** after successful signup (best-effort `supabase.from('profiles').update({ phone_number: '+234XXXXXXXXXX' })`), matching Soteria's pattern. Wrap in try/catch so it can't block account creation.

8. **Tighten password rule** from current 6 chars to ≥8 with letter+number, matching Soteria. (Flag for confirmation if you'd rather keep 6.)

9. **Submit handler**: parse with zod, on failure populate `errors` and stop. On success, call `signUp`, then run the existing staff-role/onboarding redirect logic unchanged.

## Out of scope
- Visual redesign to match Soteria's two-column hero layout — keep existing M&H Card layout to preserve the current look.
- Storing consent timestamp/version in the database (follow-up if you want an audit trail).
- Google OAuth flow (it bypasses this form — flag for follow-up if you want consent on Google sign-up too).
- Login/Booking pages.

## Open question (will use the default below unless you say otherwise)
- M&H is a retail brand without a "Booking" page like Soteria — consent copy is framed around **orders & delivery** rather than appointments. Confirm if you want clinic-style wording instead.
