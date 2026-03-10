

# Soteria Eye Clinic — Full Transformation Plan

This is a large transformation touching ~15 files. I'll break it into phases executed sequentially.

## Phase 1: Branding & Colors (index.css + index.html + manifest.json)

**index.css** — Change primary from blue `210 85% 40%` to clinical teal `160 65% 35%` throughout:
- Light mode: `--primary: 160 65% 35%`, `--soteria-blue` → `--soteria-teal: 160 65% 35%`, ring, gradients, shadows all updated to teal hue
- Dark mode: `--primary: 160 70% 55%`, matching teal adjustments
- Keep `--accent` (gold) unchanged for partnership elements

**index.html** — Update all meta tags:
- Title: "Soteria Eye Clinic | Comprehensive Eye Care in Nigeria"
- Description: clinical eye care focused
- OG tags, Twitter cards, favicon reference
- Remove M&H references

**manifest.json** — Update name/short_name to "Soteria Eye Clinic"

## Phase 2: Navigation (4 files)

**MainNav.tsx**:
- Replace mh-logo imports with soteria-logo imports
- Nav links: Services (`/eye-care`), Booking (`/booking`), Branches (`/branches`), About (`/about`), Partners (`/partners`), Contact (`/contact`)
- Remove Style Quiz and Virtual Try-On highlighted links
- Add "Eyewear by M&H" as external link to mheyewear.com

**MobileTopBar.tsx**:
- Replace logo imports (mh → soteria)
- Update menu items: remove Style Quiz/Virtual Try-On, add Services, Eye Care
- Update sheet header branding

**MobileBottomNav.tsx**:
- Items: Home, Services (`/eye-care`), Book (`/booking`), Branches (`/branches`), Account (`/dashboard`)

**TopBar.tsx** — Already mostly fine, just verify Soteria branding

## Phase 3: Homepage (Index.tsx + HeroSection.tsx)

**HeroSection.tsx** — Replace dual-slide carousel with single clinical hero:
- Headline: "Your Vision, Our Mission"
- Description: clinical eye care focused
- CTAs: "Book an Eye Exam" + "Our Services"
- Trust indicators: Board-Certified Doctors, 5+ Locations, 15+ Years Experience
- Remove eyewear-focused slide entirely

**Index.tsx** — Replace homepage sections:
- Remove: FeaturedFrames, QuickDiscovery, QuizPromo, VirtualTryOn
- Add: ServicesOverview (eye exams, glaucoma, pediatric, contact lens)
- Add: WhyChooseSoteria trust section
- Add: BranchPreview section
- Add: PartnershipMention (M&H Eyewear for premium frames)
- Keep TrustBadges but update content
- Update SEO/JsonLd to Soteria

## Phase 4: Page Updates (4 files)

**About.tsx**:
- Rebrand to "About Soteria Eye Clinic"
- Story focuses on clinical eye care founding
- Partnership section shows M&H Eyewear as premium eyewear partner (reverse current relationship)
- Update SEO

**Partners.tsx**:
- Strategic partner becomes M&H Eyewear (with mh-logo)
- Keep HMO grid unchanged
- Update "Become a Partner" CTA to Soteria branding
- Update SEO

**EyeCare.tsx**:
- Rebrand from "M&H Eye Care" to "Soteria Eye Care Services"
- Update SEO
- This becomes the primary service page

**Eyewear.tsx** — Add a banner/redirect to M&H Eyewear site, or simplify to show partnership message

## Phase 5: Footer

**Footer.tsx**:
- Replace mh-logo with soteria-logo
- Update brand description: "Comprehensive clinical eye care"
- Rename "Shop" column to "Services" with clinical links
- Rename "About M&H" to "About Soteria"
- Add "Premium eyewear by M&H Eyewear" link
- Update copyright to Soteria Eye Clinic

## Phase 6: Home Components

Create inline sections in Index.tsx (or new components under `src/components/home/`):
- **ServicesOverview**: Grid of 4-6 clinical services with icons
- **WhyChooseSoteria**: Trust section with stats and differentiators
- **BranchPreview**: Show 2-3 locations with "View All" link
- **PartnershipBanner**: M&H Eyewear partnership mention

Update **TrustBadges.tsx** content for clinical credibility (certified doctors, years of experience, etc.)

## What stays unchanged
- All admin panel files
- All Supabase/database integrations
- Auth system
- Cart/checkout flow
- All hooks and modules
- Backend edge functions

## Estimated file changes: ~15 files modified, ~2-3 new home section components created

