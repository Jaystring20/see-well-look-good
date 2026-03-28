

# WordPress Content & Image Extraction + M&H Cleanup

## What we're doing
Extracting real photos and content from the WordPress site (soteriaeyeclinic.com) into the Lovable project, and cleaning up all remaining M&H Eyewear references.

## Real Images Extracted from WordPress

The WordPress site uses lazy-loaded images. Here are the actual image URLs I found:

**Hero backgrounds** (from HTML data attributes):
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/06/bg-i-1024x681-1.jpg.webp`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/06/bg-ii-1024x680-1.jpg.webp`

**About page**:
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/06/IMG_55041-1-scaled.jpg` (clinic/story photo)

**Team photos** (linked in gallery):
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-31-17.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8921-Copy-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-29-17.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_9133-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_9111-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/08/PHOTO-2025-08-27-17-29-17-2.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8976-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/06/TRI_8907-681x1024-1.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8933-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/TRI_8937-scaled.jpg`
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/06/about-us-768x1154-1.jpg`

**HMO partner logos** (actual URLs, not lazy-loaded SVG placeholders):
- `https://soteriaeyeclinic.com/wp-content/uploads/2025/07/Nonsuch...`, First Guaranty, UNIC, AXA Mansard, Leadway, Anchor, Hygeia, Reliance, Novo Health, Avon, Wellness, Serene, Twins Medium, Nem Health (and more with lazy-loaded placeholders)

## Implementation Plan

### Phase 1: Homepage — Use Real WordPress Images (~3 files)

**`HeroSection.tsx`**:
- Replace `hero-eye-care.jpg` with the real WordPress hero background image URL
- Update tagline to **"Your Total Eye Care Our Responsibility"** (matching WordPress)
- Update subtitle to WordPress copy

**New `src/components/home/TeamGallery.tsx`**:
- Create a team photo gallery section using the 10 real team photos from WordPress
- Grid layout with hover effects

**New `src/components/home/TestimonialsSection.tsx`**:
- Add real testimonials from WordPress (Jackson Janny, Obiajuru Evangeline)

**`Index.tsx`**:
- Add TeamGallery, TestimonialsSection, and BlogPreview sections
- Add CTA section: "Ready to transform your vision?"

### Phase 2: About Page — Real Content & Photos (~1 file)

**`About.tsx`**:
- Use the real clinic photo (`IMG_55041-1-scaled.jpg`) 
- Update stats to WordPress values: 15 years, 3K+ satisfied clients, 75 team members
- Add real team members: Dr Mac-Asore (Medical Director), Mrs Harriet Mac-Asore (CEO)
- Add mission/vision from WordPress
- Add "Why Choose Us" list from WordPress

### Phase 3: Partners Page — Full 35+ HMO List (~1 file)

**`Partners.tsx`**:
- Expand from 6 placeholder HMOs to the full 35+ from WordPress
- Use real HMO logo URLs where available, icon fallback for lazy-loaded ones
- Fix: still imports `mh-logo.png` — update to use M&H logo correctly for partnership section

### Phase 4: Contact Page — Real Addresses (~1 file)

**`Contact.tsx`**:
- Fix SEO from "M&H Eyewear" to "Soteria Eye Clinic"
- Add all 4 real office addresses from WordPress footer:
  - **Lagos**: Atlantic Shopping & Ent. Centre, Chevron Drive, Lekki
  - **Corporate/Delta**: Shop 53A Delta Mall, Shoprite, Effurun
  - **Uyo**: Tropicana Mall, Shop GBA, Udo-Udoma Avenue
  - **Head Office**: 28 Kotie Street Off Okumagba, Warri
- Email: info@soteriaeyeclinic.com
- Phone: 08063363506
- WhatsApp link: wa.me/08063363506

### Phase 5: Remaining M&H References Cleanup (~15 files)

Fix all stale "M&H" references found across 42 files:

| File | Fix |
|------|-----|
| `Contact.tsx` | SEO title/description |
| `Branches.tsx` | SEO + body text |
| `Booking.tsx` | SEO |
| `Signup.tsx` | SEO |
| `TryOn.tsx` | SEO |
| `FAQ.tsx` | SEO (likely) |
| `Returns.tsx` | SEO (likely) |
| `SettingsSection.tsx` | "M&H Eyewear" → "Soteria Eye Clinic" |
| `MobileNav.tsx` | Replace mh-logo imports with soteria-logo |
| `MobileTopBar.tsx` | Update M&H external link label |
| `InstallPrompt.tsx` | App name |
| `Partners.tsx` | mh-logo import (keep as-is for partnership) |
| `send-tryon-result/index.ts` | Email text |
| `meta-product-feed/index.ts` | Brand fallback |
| `EditProductDialog.tsx` | Brand line labels |
| `SortableCategoryRow.tsx` | Brand labels |
| `Products.tsx` admin | Brand filter labels |

### Phase 6: Services Overview — Match WordPress (~1 file)

**`ServicesOverview.tsx`**:
- Update to match WordPress services: Doctor Consultation, Outpatient Clinic, Community Outreach, Computerized Eye Tests
- Use real descriptions from WordPress

### Phase 7: WhyChooseSoteria — Match WordPress (~1 file)

**`WhyChooseSoteria.tsx`**:
- Update trust points to match WordPress:
  - Accessible Eye Care for All
  - Certified Optometrists & Specialists
  - 3 Strategic Locations (Lagos, Delta, Uyo)
  - Personalized Eye Care Experience
- Add "Our Commitment to Excellence" subsection

## What stays unchanged
- Admin panel (shared backend)
- All database/auth integrations
- Cart/checkout flow
- Footer (already updated)
- Navigation structure (already updated)

## Total: ~20 files modified, ~2 new components created

