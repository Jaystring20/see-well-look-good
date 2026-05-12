## Goal
Strengthen data collection on `/signup` by visually emphasizing **email** and **phone** as required, and adding an explicit **data consent** clause that the user must tick before their account is created.

## Scope
File: `src/pages/Signup.tsx` only. No DB or auth-flow changes — both fields are already validated as required in the zod schema.

## Changes

1. **Mark Email & Phone as required (visual + a11y)**
   - Append a red `*` to the "Email" and "Phone" labels.
   - Add a small helper line under each: "Required — used to confirm your appointments and send results."
   - Add `required` and `aria-required="true"` to both inputs.
   - Add a subtle highlight ring on the field wrapper (e.g. `ring-1 ring-primary/20`) so they stand out vs. optional-looking fields.
   - Add a one-line note at the top of the form: "Fields marked * are required for booking and clinical follow-up."

2. **Add a dedicated Data Consent checkbox (separate from Terms)**
   - New field `dataConsent: boolean` in `FormState` and `signupSchema` (`z.literal(true, { errorMap: … "Please confirm consent to data collection" })`).
   - Render below the existing Terms checkbox, in a bordered `bg-muted/40` panel so it reads as a formal clause:
     > **Data collection & processing consent**
     > I consent to Soteria Eye Clinic collecting and processing the personal and health-related information I provide (including name, email, phone number, appointment history, and clinical records) for the purposes of:
     > - booking and managing my eye-care appointments,
     > - sending appointment reminders and clinical results via email/SMS/WhatsApp,
     > - processing HMO/insurance claims where applicable, and
     > - improving the services Soteria provides to me.
     > 
     > My data will be handled in line with Soteria's [Privacy Policy](/privacy) and the Nigeria Data Protection Act. I understand I can withdraw consent or request deletion at any time by contacting Soteria.
   - Show inline validation error if unchecked.

3. **Submit guard**
   - Existing `safeParse` already blocks submission until both `terms` and the new `dataConsent` are `true`; no extra logic needed beyond extending the schema and `initialState`.

## Out of scope
- Database column for storing consent timestamp (can be a follow-up if you want an audit trail).
- Changes to the Booking page, Login page, or Google OAuth flow (Google sign-up bypasses this form — flag for follow-up if you also want consent captured there).
- Copy translations.

## Follow-up worth considering (ask after approval)
- Persist `consent_given_at` + `consent_version` to the `profiles` table for compliance/audit.
- Re-prompt for consent on Google sign-up users on first login.
