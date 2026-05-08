## Premium Sign Up Page — Soteria Eye Clinic

Redesign `src/pages/Signup.tsx` into a high-end, two-column auth experience that feels like a clinic + eyewear brand rather than a generic form. Adds a **phone** field alongside name, email, and password.

### Layout (desktop / lg+)

```text
┌────────────────────────────────┬───────────────────────────────┐
│  BRAND PANEL (sticky)          │  SIGN UP CARD                 │
│  gradient-hero (clinical blue) │  white/card surface           │
│                                │                               │
│  • Soteria mark + wordmark     │  Create your account          │
│  • Headline:                   │  Join Soteria for premium     │
│    "Clearer vision.            │  eye care & designer eyewear  │
│     Sharper style."            │                               │
│  • Sub copy                    │  [Continue with Google]       │
│                                │  ─── or with email ───        │
│  Trust strip:                  │  Full name                    │
│  ✓ Board-certified optometrists│  Email                        │
│  ✓ 40+ HMO partners            │  Phone (NG +234 prefix)       │
│  ✓ 4 clinic locations          │  Password   (show/hide)       │
│                                │  ☐ I agree to Terms & Privacy │
│  Soft eye-iris/lens decorative │  [ Create account ]           │
│  motif behind content          │  Already have an account? Sign in │
└────────────────────────────────┴───────────────────────────────┘
```

On `< lg` viewports the brand panel collapses into a compact hero band above the card; the card stays full-width with comfortable padding.

### Form fields

| Field | Type | Validation |
|---|---|---|
| Full name | text | required, 2–80 chars, trimmed |
| Email | email | required, valid email, ≤ 255 |
| Phone | tel | required, NG format, 10–15 digits, accepts `+234` or `0` prefix |
| Password | password | required, ≥ 8 chars, must contain letter + number; show/hide toggle; live strength meter (weak/fair/strong) |
| Confirm password | password | must match |
| Terms checkbox | required | links to /terms and /privacy |

Validation via **zod** + react-hook-form pattern already used in checkout. Inline field errors with destructive token; submit button disabled until valid.

### Visual details (brand-aligned, semantic tokens only)

- Brand panel uses `gradient-hero` with subtle radial glow, decorative blurred lens-shaped SVG in `accent` (M&H gold) at low opacity for the eyewear nod.
- Card: `bg-card`, `rounded-2xl`, `shadow-elegant`, generous `p-8 sm:p-10`.
- Inputs: 44px tall (`h-11`), `focus-glow`, leading icon (User / Mail / Phone / Lock from lucide) inside input.
- Primary CTA: `variant="hero"`, full width, `h-12`, with `Loader2` spinner state.
- Google button: outline variant with `GoogleLogo`, identical sizing.
- Phone input: fixed `+234` chip on the left, numeric input on the right.
- Password strength: 3-segment bar that fills with `primary` → `accent` → `primary` based on score.
- Micro-interaction: card fades-in + lifts on mount (`appear` utility already in index.css).

### Behavior

- Reuse `useAuth().signUp(email, password, fullName)` exactly as today.
- After successful signUp, also `upsert` the phone number into `profiles` (table already has `phone` column) keyed by the new `user.id` returned from `signUp`. If the upsert fails, swallow silently and still navigate — onboarding can re-collect.
- Keep Meta Pixel `trackCompleteRegistration()` and toast.
- Keep invitation-email pre-fill flow (`?email=`) — when present, hide Google button and lock email field as today.
- Redirect to `/onboarding` on success (unchanged).
- Keep `useSEO` title/description.

### Files

- **Edit** `src/pages/Signup.tsx` — full rewrite of the page body (logic preserved).
- **No DB migration needed** — `profiles.phone` already exists.
- **No new dependencies** — zod and react-hook-form are already in the project.
- No changes to `Login.tsx` in this pass (can mirror the layout in a follow-up if you want symmetry).

### Out of scope

- Phone OTP verification (email confirmation flow stays as-is).
- Login page redesign.
- New backend functions or RLS changes.
