# Homepage Testimonials Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `components/home/TestimonialsSection.tsx` to match the editorial purple-and-gold mockup while retaining the single lazy-loaded `0:39` guest story video and excluding carousel controls, left subcopy, and `Watch the Video` CTA.

**Architecture:** Implement the decorative background layers (violet gradients, hill contours, subtle resort line-art, ribbon loop, corner foliage) and hand-drawn accents (lotus crest, gold underline swipe, starbursts, curved arrow, gold heart) with lightweight inline SVGs and Tailwind utilities directly inside `components/home/TestimonialsSection.tsx`, paired with lazy-loaded `next/image` Polaroid cards and click-to-mount `<video>` playback.

**Tech Stack:** Next.js 16 (App Router), React 18, TypeScript, Tailwind CSS 3.4, `next/image`.

**Spec:** `docs/superpowers/specs/2026-12-07-testimonials-section-design.md`

## Global Constraints
- Replace `components/home/TestimonialsSection.tsx` on the homepage only (`app/page.tsx` already imports and renders it).
- Do NOT include bottom `< • • • • >` carousel controls.
- Do NOT include left-column paragraph subcopy or a `Watch the Video` CTA button.
- Keep existing `/videos/room-walkthrough.mp4` and `/videos/room-walkthrough-poster.webp` with click-to-load playback.
- Keep heading/eyebrow typography consistent with homepage sections (`font-playfair text-3xl sm:text-4xl lg:text-[2.65rem]`, eyebrow `text-[12px] sm:text-[13px] tracking-[0.24em]`).
- Use authentic resort images (`welcome/resort-outdoor-area.webp`, `events/resort-night-celebration.webp`, `dining/food-pulao-raita.webp`) with `loading="lazy"`.

## Review Focus
- Mobile (`375px`) overflow or clipping of rotated Polaroids and overlapping quote card: verify collage wrapper constrains width cleanly (`overflow-visible` inside `section.overflow-hidden` and bounded container width).
- Desktop `lg` (`1024px`) column squeeze between left headline, `9:16` video (`max-w-[290px] sm:max-w-[310px]`), and right collage: verify grid tracks and collage offsets never collide with the video frame.
- Click-to-play zero-slowdown guarantee: verify `<video>` is not rendered until `isPlaying` toggles true on button click, and all images use `loading="lazy"` with explicit `sizes`.
- Accessibility & semantics: verify single `h2#testimonials-heading`, decorative SVGs marked `aria-hidden="true"`, button `aria-label` intact, and quote contrast passes WCAG AA (`#2E1740` on `#F7EFE1`).
- TypeScript, ESLint, and Next.js production build cleanliness (`npx tsc --noEmit`, `npx eslint`, `npm run build`).

---

### Task 1: Redesign `TestimonialsSection.tsx`

**Files:**
- Modify: `components/home/TestimonialsSection.tsx:1-124`

- [ ] **Step 1: Implement layered background, header pill, 3-column layout, video frame, and Polaroid + quote card collage in `components/home/TestimonialsSection.tsx`**
  - Deep purple gradient backdrop (`bg-[#35184B]`) with radial ambient spotlights, layered bottom hill contours, subtle resort roofline SVG sketch on bottom-left, subtle corner botanical leaves, and curved purple ribbon behind center video.
  - Top centered `TESTIMONIAL` pill with 3-leaf gold lotus crest and left/right gold divider lines.
  - Left column: gold 3-dash starburst, `Hear It,` (white) + `See It Yourself.` (italic `text-gold-light`) in `font-playfair text-3xl sm:text-4xl lg:text-[2.65rem]`, curved gold brush underline SVG, and subtle curved arrow doodle toward the video.
  - Center column: `9:16` video container (`border-gold-light/70` + warm shadow glow), gold 3-dash starburst top-right, `0:39 · GUEST STORY` pill with clock icon top-left, frosted central play button, existing lazy poster & click-to-play `room-walkthrough.mp4`.
  - Right column: 3 rotated white-bordered Polaroids (`resort-outdoor-area.webp`, `resort-night-celebration.webp`, `food-pulao-raita.webp`) overlapped on the left by cream quote card (`"A truly delightful stay! Amazing food, beautiful ambience!"` — `Happy Guest`) and bottom-right gold heart + dashes doodle.

- [ ] **Step 2: Run TypeScript & ESLint verification**
  - Run: `npx tsc --noEmit; if ($?) { npx eslint components/home/TestimonialsSection.tsx }`
  - Expected: Exit code 0 with zero errors or warnings.

- [ ] **Step 3: Run full production build verification**
  - Run: `npm run build`
  - Expected: Exit code 0 with clean Next.js static/page build output and no broken image/import errors.
