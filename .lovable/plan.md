## Goal

When a user is not signed in, the header should surface both **Sign In** and **Sign Up** actions immediately, instead of only a single "Sign In" link. This removes a click for new visitors and makes account creation discoverable on the first page.

## Changes

### 1. Desktop header — `src/components/navigation/MainNav.tsx`

Replace the single logged-out `Sign In` ghost button with a pair of actions:

- **Sign In** — ghost/text button → `/login`
- **Sign Up** — primary (filled) button → `/signup`

Keep them grouped to the right where the User icon currently sits. Logged-in state (User dropdown) is unchanged.

### 2. Mobile top bar — `src/components/navigation/MobileTopBar.tsx`

Mirror the same change at mobile sizes so the Sign Up CTA is visible on the homepage on phones (current viewport 428px). If space is tight, show a compact `Sign In / Sign Up` split or a single primary "Sign Up" with a smaller "Sign In" link beside it. I'll confirm the exact treatment after reading the file, but the intent is: both options visible without opening a menu.

### 3. Mobile bottom nav / drawer (`MobileBottomNav.tsx`, `MobileNav.tsx`)

If either currently shows only "Sign In" for logged-out users, add a "Create account" entry next to it for consistency.

## Out of scope

- No changes to `/login` or `/signup` pages themselves.
- No auth logic, routing, or backend changes.
- Logged-in UX (User dropdown, admin link) untouched.

## Visual intent

Primary "Sign Up" uses the existing `hero`/`default` button variant so it reads as the recommended action; "Sign In" stays secondary (ghost/link) so returning users still find it instantly.
