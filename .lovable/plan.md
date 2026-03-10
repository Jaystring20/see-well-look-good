

# Revert Soteria Colors from Teal to Blue

The current theme uses teal/green (`160 65% 35%`) which you don't want. I'll switch to a professional clinical blue that matches the Soteria logo, while keeping it distinct from the M&H Eyewear blue.

## Color Change

Replace all teal (`160 65%`) references with a Soteria blue. I'll use a rich, trustworthy blue around `215 75% 42%` — slightly deeper and more distinguished than M&H's blue (`210 85% 40%`), giving Soteria its own identity.

### Files to update

**`src/index.css`** — All color variables:
- Light mode: `--soteria-teal` → `--soteria-blue: 215 75% 42%` (and light/dark variants)
- `--primary: 215 75% 42%`
- `--ring: 215 75% 42%`
- All gradients and shadows referencing `160 65%` → `215 75%`
- Dark mode: `--primary: 215 80% 60%`, matching blue adjustments
- Dark mode gradients and glow shadows updated to blue

**`src/components/home/HeroSection.tsx`** — If any inline teal colors exist, update to blue

That's it — since the design system is CSS-variable-driven, changing `index.css` will cascade everywhere. The Soteria logo (`soteria-logo.png`) is already correctly imported in `MainNav.tsx`, `MobileTopBar.tsx`, `TopBar.tsx`, and `Footer.tsx`.

## Summary
- ~1 file primary edit (`index.css`)
- Quick scan of hero/home components for any hardcoded teal
- Result: professional clinical blue brand, Soteria logo intact

