# Homepage Testimonials Section Redesign

**Date:** 2026-12-07  
**Target File:** `components/home/TestimonialsSection.tsx`

## Intent & Why
Elevate the homepage `#testimonials` section into a warm, editorial showcase matching the reference mockup's deep violet aesthetic, Polaroid guest memories, and quote card while keeping the single existing guest video fast and lightweight.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Replace `components/home/TestimonialsSection.tsx` on the homepage to mirror the reference mockup composition.
  - Preserve zero-slowdown initial load (`next/image` lazy-loaded poster & Polaroids; `<video>` mounted only after click).
  - Keep typography sizes consistent with other homepage sections (`font-playfair text-3xl sm:text-4xl lg:text-[2.65rem]` and `text-[12px] sm:text-[13px] tracking-[0.24em]` eyebrow).
- **Non-Goals:** Creating a separate `/testimonials` route, adding multiple videos, or altering other homepage sections.
- **Anti-Goals:** Do not include bottom carousel arrows/dots (`< • • • • >`), do not include left-side subcopy or a `Watch the Video` button, and do not replace `room-walkthrough.mp4` or `room-walkthrough-poster.webp`.

## Constraints
- Next.js 16 + Tailwind CSS (`app/globals.css` palette: `--purple-deep: #3D2050`, `--gold: #C9A046`, `--gold-light: #E8CE85`, `--cream: #FAF7F2`).
- Must use existing authentic resort media from `public/videos/` and `public/images/` without adding heavy raster decorative overlays.

## Approaches
1. **Pure Tailwind + lightweight inline SVG accents inside `TestimonialsSection.tsx` (Chosen):**
   - Renders background hill waves, subtle architectural line-art silhouette, purple ribbon loop, lotus crest, curved gold underline, doodles, and subtle corner foliage using CSS gradients and inline SVGs.
   - *Trade-off:* Clean vector corner leaves instead of blurred raster foreground photos, in exchange for zero extra image requests and sharp scaling.
2. **Raster decorative background + overlay image assets:**
   - Pre-rendered PNG foliage/wave layers composited via `next/image`.
   - *Trade-off:* Adds extra image payloads and network overhead that would slow down homepage load.

## Design Details (Decided)
- **Backdrop:** Deep violet radial/vertical gradient (`bg-purple-deep`) with layered bottom hill contours, subtle resort roofline sketch on the bottom-left, soft ambient glow, and corner botanical leaf accents.
- **Top Header:** Centered `TESTIMONIAL` pill flanked by thin horizontal gold divider lines with a three-petal gold lotus motif above.
- **Left Column:** `Hear It,` (white Playfair) stacked above `See It Yourself.` (gold-light italic Playfair) with a curved gold underline swipe, top-left gold three-dash accent, and small curved white arrow pointing toward the center video. No paragraph copy or CTA button.
- **Center Column:** `9:16` rounded card (`max-w-[300px] sm:max-w-[320px]`) with warm cream/gold border glow, decorative curved purple ribbon loop behind, top-right gold three-dash burst, top-left `0:39 · Guest Story` badge with clock icon, central play button, and the existing lazy-loaded `room-walkthrough-poster.webp` / `room-walkthrough.mp4`.
- **Right Column:** Three staggered, rotated white-bordered Polaroid frames overlapping on the right (`public/images/welcome/resort-outdoor-area.webp`, `public/images/events/resort-night-celebration.webp`, `public/images/dining/food-pulao-raita.webp`), partially overlapped on the left by a cream quote card (`“ "A truly delightful stay! Amazing food, beautiful ambience!" — Happy Guest`) with a small gold heart and dashes at bottom-right.

## Left to the Builder
- Responsive layout rules on mobile/tablet (`< lg`) so the collage and heading stack cleanly without horizontal overflow.
- Exact SVG path coordinates, Polaroid tilt angles/shadows, and spacing within `container-resort`.
- Verification via `npx tsc --noEmit` and `npx eslint components/home/TestimonialsSection.tsx`.
