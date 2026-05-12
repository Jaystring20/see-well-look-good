## Goal
On `/booking`, when a visitor isn't signed in, restyle the existing auth-gate so **first-time users clearly see and choose "Create an Account"** as the primary path, while returning patients can still sign in.

## Scope (UI only)
File: `src/pages/Booking.tsx` — the `if (!isAuthenticated)` block (lines ~255–283). No routing, no auth logic, no DB changes.

## Changes

1. **Reframe the gate as a two-path card**
   - New heading: "Book Your First Eye Exam" (was "Sign In to Book").
   - Sub-copy: "New to Soteria? Create an account in seconds to book and manage your appointments. Already a patient? Sign in below."

2. **Promote Sign Up to the primary CTA**
   - Primary button (large, gold/accent variant): **"Create an Account"** → `/signup?redirect=/booking` with a `UserPlus` icon and a small "First time" chip.
   - Secondary button (outline / ghost on hero): **"Sign In"** → `/login?redirect=/booking`, smaller and below a divider labelled "Already have an account?".

3. **Add reassurance row** under the buttons (3 small items with icons): `ShieldCheck` "Secure account", `CalendarPlus` "Save your bookings", `Clock` "Takes under 30 seconds" — using existing lucide icons already imported.

4. **Keep the gradient-hero card style** consistent with the rest of the booking page; widen card max-width slightly (`max-w-lg`) to fit the new content cleanly on the current 1007px viewport and stack vertically on mobile.

## Out of scope
- Guest booking flow, signup form changes, routing, profiles table, email templates.
