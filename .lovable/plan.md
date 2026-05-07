# Phase 2 — What's Still Missing From the WordPress Site

I re-crawled the WordPress site (via Wayback) and compared it to what's already in the Lovable project. Here's what is **still missing** or could be **made significantly better**.

## What's already done (skipping)
Hero tagline, HMO carousel content, basic team gallery, 2 testimonials, About mission/vision, 4 contact addresses, WhatsApp number, "Why Choose" 4 pillars, services overview (4 cards).

---

## What's missing — to extract & improve

### 1. Blog / Articles section (NEW — high value)
WordPress has a real blog with at least 3 published articles:
- *Photochromic Lenses: The Smart Way to See Clearly Indoors and Out in Nigeria's Changing Light*
- *Eye Health Mistakes Nigerians Make Every Day Without Knowing*
- *7 Signs You Need an Eye Test But Keep Ignoring in Nigeria*

**Plan:**
- New page `src/pages/Blog.tsx` (list) + `src/pages/BlogPost.tsx` (detail with slug route)
- New component `src/components/home/BlogPreview.tsx` showing 3 latest cards on homepage
- Store posts in a new `blog_posts` table (Lovable Cloud) with: `slug, title, excerpt, cover_image, body_markdown, published_at, author`
- Seed with the 3 articles (full body text fetched from Wayback in follow-up scrapes)
- Admin: simple CRUD page `src/pages/admin/BlogPosts.tsx` so the clinic can publish more articles
- Add "Blog" link to MainNav and Footer

### 2. Detailed Services page upgrade
Current `EyeCare.tsx` has generic services. WordPress `/services/` has rich, specific copy with bulleted sub-services for each category (e.g. Outpatient: conjunctivitis, styes, keratitis, foreign body removal, eyelid cyst drainage; Computerized Exams: refractive errors, intraocular pressure, retinal/optic nerve scans).

**Plan:** Rewrite `src/pages/EyeCare.tsx` with the 6 WordPress service categories, each with detailed sub-bullet lists, real WordPress imagery (`services-1-1.jpg` … `services-6-1.jpg`), and a "15+ Years of Experience" stat band.

### 3. Sticky WhatsApp floating button (NEW)
WordPress has a persistent WhatsApp sticky button in the bottom-right linking to `wa.me/08063363506?text=Hi`.

**Plan:** New `src/components/StickyWhatsApp.tsx` mounted globally in `App.tsx`. Branded green pill, hover label, hidden on admin routes.

### 4. Booking popup form (improve current Booking page)
WordPress has a popup booking form with these specific fields that aren't all in our flow:
- Service dropdown (6 specific WP services)
- Location dropdown (Lagos, Warri, Uyo, Delta)
- Preferred Date & Time
- First name, Last name, Email, Phone
- Additional Note/Concern
- "How Did You Hear About Us?" (Google, Social, Referral, Walk-in, Other)

**Plan:** Add `BookingQuickModal` component triggered from a "Book a Consultation" button in the top nav (matches WP behavior), reusing existing booking submit logic. Add "How did you hear about us" field to existing Booking page + DB.

### 5. "Our Stunning Projects" gallery (NEW)
WordPress has a Projects section showing photochromic lenses + Soteria banner imagery.

**Plan:** New `src/components/home/ProjectsGallery.tsx` — visual showcase grid with 4-6 real clinic/product photos from WP uploads. Sits between TeamGallery and Testimonials.

### 6. Final CTA band (NEW)
WordPress closes the homepage with: *"Ready to transform your vision? Taking care of your eyes is one decision you'll never regret. Book your visit today and experience expert eye care in a warm, professional setting."*

**Plan:** New `src/components/home/FinalCTA.tsx` — full-width navy band with the WP copy + "Book an Appointment" button, placed just above the Footer on `Index.tsx`.

### 7. Cookie consent banner (NEW)
WordPress has a cookie consent banner with Preferences/Reject/Accept All. We currently have none.

**Plan:** New `src/components/CookieConsent.tsx` — minimal localStorage-backed banner mounted in `App.tsx`, links to existing `/privacy` page.

### 8. More testimonials + video testimonial slot
WordPress has 2 written testimonials + 2 "Play" video tiles. Currently we have 3 written.

**Plan:** Extend `TestimonialsSection` to support a `videoUrl` field; add 2 video testimonial cards (placeholder thumbnail + play overlay) ready for the clinic to drop YouTube/MP4 links later.

### 9. "Our Commitment to Excellence" 3-pillar block
WordPress has an extra trust block beyond the 4-pillar one we already have:
- Expertise & Experience
- Customized Solutions
- Sustainable Practices (modern equipment & evidence-based techniques)

**Plan:** New `src/components/home/CommitmentToExcellence.tsx` — 3-column section placed between WhyChooseSoteria and TestimonialsSection.

### 10. Footer enhancements
Add: WhatsApp link, blog link, services quick-links, opening hours, newsletter signup ("Want Clearer Vision & Better Eye Health?" — WP has this).

---

## Files Summary

**New (~10):**
- `src/pages/Blog.tsx`, `src/pages/BlogPost.tsx`, `src/pages/admin/BlogPosts.tsx`
- `src/components/home/BlogPreview.tsx`
- `src/components/home/ProjectsGallery.tsx`
- `src/components/home/FinalCTA.tsx`
- `src/components/home/CommitmentToExcellence.tsx`
- `src/components/StickyWhatsApp.tsx`
- `src/components/CookieConsent.tsx`
- `src/components/booking/BookingQuickModal.tsx`

**Modified (~8):**
- `src/pages/EyeCare.tsx` — full WP service rewrite
- `src/pages/Index.tsx` — wire new sections
- `src/pages/Booking.tsx` — add "How did you hear" field
- `src/components/home/TestimonialsSection.tsx` — video support
- `src/components/home/index.ts` — exports
- `src/components/Footer.tsx` — quick links + newsletter
- `src/components/navigation/MainNav.tsx` — Blog link + Book button
- `src/App.tsx` — mount StickyWhatsApp + CookieConsent
- `src/routes/public.routes.tsx` + `admin.routes.tsx` — Blog routes

**Database:**
- New `blog_posts` table + RLS (public read, admin write)
- Add `referral_source` column to existing `appointments` table
- Storage bucket `blog-images` for cover uploads

## Result
The Lovable site will fully match-and-surpass the WordPress site: real blog with admin CMS, deeper services content, sticky WhatsApp, projects gallery, cookie consent, video testimonials, plus everything Lovable already adds (eyewear store, virtual try-on, dashboard, online ordering) that the WP site never had.
