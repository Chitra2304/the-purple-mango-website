'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import Image from 'next/image'

type Category = 'All' | 'Property' | 'Rooms' | 'Dining' | 'Nearby'

interface GalleryItem {
  id: string
  title: string
  subtitle: string
  category: 'Property' | 'Rooms' | 'Dining' | 'Nearby'
  src: string
  alt: string
  aspectRatio: string
  spanClass: string
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'prop-1',
    title: 'Twilight Resort Facade',
    subtitle: 'The Purple Mango Architecture & Karla Ridge',
    category: 'Property',
    src: '/images/hero/resort-twilight-facade.webp',
    alt: 'The Purple Mango resort exterior architecture illuminated at twilight against the Karla hills',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'md:col-span-2 md:row-span-2 lg:col-span-8 lg:row-span-2',
  },
  {
    id: 'prop-corridor',
    title: 'Hill-View Resort Corridor',
    subtitle: 'Chandeliered Walkways Opening to Karla Hills',
    category: 'Property',
    src: '/images/gallery/resort-corridor.webp',
    alt: 'Bright modern corridor with warm ceiling chandeliers and picture window overlooking the Lonavala hills',
    aspectRatio: 'aspect-[4/5]',
    spanClass: 'md:col-span-1 md:row-span-2 lg:col-span-4 lg:row-span-2',
  },
  {
    id: 'dining-1',
    title: 'Modern Dining Lounge',
    subtitle: 'Pure Vegetarian Comfort in Soft Sage & Tan',
    category: 'Dining',
    src: '/images/dining/modern-dining-lounge.webp',
    alt: 'Modern pure vegetarian indoor dining lounge with banquette seating and wooden tables at The Purple Mango Resort',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'dining-2',
    title: 'Open-Air Courtyard Dining',
    subtitle: 'Warm String Lights Under Twilight Skies',
    category: 'Dining',
    src: '/images/dining/open-air-dining.webp',
    alt: 'Open-air courtyard dining area lit by overhead string lights at dusk at The Purple Mango Resort',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'dining-3',
    title: 'Poolside Lawn Dining',
    subtitle: 'Lantern-Lit Tables Beside the Water Deck',
    category: 'Dining',
    src: '/images/events/wedding-lawn-poolside.webp',
    alt: 'Poolside wooden deck and fairy-lit lawn dining tables at twilight at The Purple Mango Resort',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'room-1',
    title: 'The Studio Room',
    subtitle: 'Symmetrical Twin Bed & Modern Comforts',
    category: 'Rooms',
    src: '/images/rooms/studio-twin-room.webp',
    alt: 'The Studio Room at The Purple Mango with twin bed setup and modern comforts',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'room-2',
    title: 'Deluxe Couple Retreat',
    subtitle: 'Spacious Comfort & Warm Mood Lighting',
    category: 'Rooms',
    src: '/images/rooms/deluxe-couple-room.webp',
    alt: 'Deluxe Couple Room at The Purple Mango with plush king bed and warm ambient lighting',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'room-3',
    title: 'Executive Suite Bathtub',
    subtitle: 'Deep Soaking Marble Spa Tub',
    category: 'Rooms',
    src: '/images/rooms/executive-suite-bathtub.webp',
    alt: 'Modern marble spa bathtub in the Executive Suite at The Purple Mango',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-pool-night',
    title: 'Twilight Pool & Fountains',
    subtitle: 'Warm Illuminated Pool Deck & Changing Rooms',
    category: 'Property',
    src: '/images/activities/swimming-pool-rain-dance.webp',
    alt: 'Illuminated swimming pool with cascading fountains and rain dance area at dusk at The Purple Mango',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-pool-day',
    title: 'Poolside & Rain Dance Arena',
    subtitle: 'Daytime Refreshment & Group Mist Zone',
    category: 'Property',
    src: '/images/events/pool-rain-dance.webp',
    alt: 'Daytime swimming pool with triple water fountains and outdoor rain dance area at The Purple Mango Resort',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-twilight-lawn',
    title: 'Illuminated Evening Lawns',
    subtitle: 'Manicured Gardens & Signature Night Ambience',
    category: 'Property',
    src: '/images/events/twilight-garden-lawn.webp',
    alt: 'Evening resort lawns glowing with warm pathway lighting under twilight skies at The Purple Mango',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-mandap',
    title: 'Wedding Mandap & Lawn',
    subtitle: 'Open-Air Ceremonies Framed by Karla Hills',
    category: 'Property',
    src: '/images/gallery/wedding-mandap-lawn.webp',
    alt: 'Outdoor wedding mandap stage and guest seating framed by Sahyadri mountain ridges in Karla, Lonavala',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-dj-lawn',
    title: 'DJ Nights & Celebration Lawn',
    subtitle: 'Music, Lights & Festive Evening Gatherings',
    category: 'Property',
    src: '/images/events/dj-celebration-lawn.webp',
    alt: 'Open-air night celebration lawn with DJ stage, fairy lights, and round cocktail tables at The Purple Mango',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'prop-conference',
    title: 'Corporate Event & Training Hall',
    subtitle: 'Round-Table Seating & Presentation Setup',
    category: 'Property',
    src: '/images/events/corporate-event-hall.webp',
    alt: 'Conference hall arranged with round tables and presentation screen for corporate events at The Purple Mango',
    aspectRatio: 'aspect-[4/3]',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'nearby-1',
    title: 'Karla Caves Heritage',
    subtitle: 'Ancient Buddhist Rock-Cut Shrines (3 km away)',
    category: 'Nearby',
    src: '/images/gallery/karla-caves.webp',
    alt: 'Ancient Karla Caves rock architecture under blue skies near the resort',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'md:col-span-1 lg:col-span-6',
  },
  {
    id: 'nearby-2',
    title: 'Alkesh Modi Jain Temple',
    subtitle: 'Sacred Landmark Adjacent to The Purple Mango',
    category: 'Nearby',
    src: '/images/gallery/jain-mandir.webp',
    alt: 'Alkesh Modi Jain Mandir Karla under clear blue skies near The Purple Mango',
    aspectRatio: 'aspect-[16/10]',
    spanClass: 'md:col-span-1 lg:col-span-6',
  },
]

const CATEGORIES: Category[] = ['All', 'Property', 'Rooms', 'Dining', 'Nearby']

interface GallerySectionProps {
  showHeader?: boolean
}

export default function GallerySection({ showHeader = true }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  // Lightbox handlers
  const openLightbox = (index: number) => {
    setLightboxIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const nextImage = useCallback(() => {
    if (lightboxIndex === null) return
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
  }, [lightboxIndex, filteredItems.length])

  const prevImage = useCallback(() => {
    if (lightboxIndex === null) return
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    )
  }, [lightboxIndex, filteredItems.length])

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxIndex, closeLightbox, nextImage, prevImage])

  return (
    <section
      id="gallery"
      aria-labelledby={showHeader ? 'gallery-heading' : undefined}
      aria-label={!showHeader ? 'Photo gallery' : undefined}
      className={`bg-cream relative ${showHeader ? 'section-padding' : 'py-12 sm:py-16 lg:py-20'}`}
    >
      <div className="container-resort">
        {/* ── Section Header ── */}
        {showHeader && (
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 lg:mb-14">
            <span className="font-montserrat text-[12px] sm:text-[13px] font-normal tracking-[0.24em] uppercase text-purple-muted mb-2.5 sm:mb-3">
              GALLERY
            </span>
            <h2
              id="gallery-heading"
              className="font-playfair text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight mb-4"
            >
              Moments &amp; Sanctuaries
            </h2>
            <p className="font-montserrat text-[14.5px] sm:text-[15.5px] leading-[1.8] font-normal text-text-body">
              Immerse yourself in the serene textures, mist-covered heights, and
              wholesome atmospheres that define every stay at The Purple Mango.
            </p>
          </div>
        )}

        {/* ── Category Filter Tabs ── */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 lg:mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            const count =
              category === 'All'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((item) => item.category === category).length

            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 font-montserrat text-xs sm:text-[13px] font-medium tracking-[0.06em] px-5 py-2.5 rounded-full transition-all duration-300 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${isActive
                  ? 'bg-purple-heading text-white shadow-sm ring-1 ring-purple-heading'
                  : 'bg-white/80 hover:bg-white text-purple-heading/80 hover:text-purple-heading border border-border/80 hover:border-purple-muted/40 shadow-none'
                  }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] sm:text-[11px] font-normal px-1.5 py-0.5 rounded-full ${isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-cream-dark text-text-muted'
                    }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Editorial Composition Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-[1.5rem] overflow-hidden shadow-card hover:shadow-card-hover border border-white/60 bg-cream-dark transition-all duration-500 cursor-pointer ${activeCategory === 'All' ? item.spanClass : 'lg:col-span-4'
                }`}
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openLightbox(index)
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View photo: ${item.title} - ${item.subtitle}`}
            >
              {/* Image Container with natural aspect ratio container */}
                <div
                  className={`relative w-full h-full min-h-[240px] sm:min-h-[280px] ${activeCategory === 'All' ? item.aspectRatio : 'aspect-[4/3]'
                    }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      activeCategory === 'All' && item.spanClass.includes('col-span-8')
                        ? '(max-width: 1280px) 100vw, 820px'
                        : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 410px'
                    }
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    unoptimized
                  />

                  {/* Ambient Scrim Gradient */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Top-Right Category Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="font-montserrat text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase bg-black/40 backdrop-blur-md text-gold-light px-3 py-1.5 rounded-full border border-white/15">
                      {item.category}
                    </span>
                  </div>

                  {/* Bottom Context Details Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10 flex items-end justify-between gap-4">
                    <div className="flex flex-col gap-1 text-left">
                      <h3 className="font-playfair text-lg sm:text-xl font-normal text-white leading-tight drop-shadow-sm group-hover:text-gold-light transition-colors duration-200">
                        {item.title}
                      </h3>
                      <p className="font-montserrat text-xs sm:text-[13px] text-white/80 font-light leading-snug line-clamp-1">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Expand Icon Pill */}
                    <div
                      className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center flex-shrink-0 opacity-80 group-hover:opacity-100 group-hover:bg-gold group-hover:text-gold-dark group-hover:border-gold transition-all duration-300"
                      aria-hidden="true"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
          ))}
            </div>
      </div>

        {/* ── Interactive Lightbox / Fullscreen Modal ── */}
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${filteredItems[lightboxIndex].title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-6 lg:p-10 animate-fade-in"
            onClick={closeLightbox}
          >
            {/* Top Control Bar */}
            <div
              className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="font-montserrat text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase bg-gold text-gold-dark px-3 py-1 rounded-full">
                  {filteredItems[lightboxIndex].category}
                </span>
                <span className="font-montserrat text-xs sm:text-sm text-white/70">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Close fullscreen view"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Left Arrow Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white z-20"
              aria-label="Previous photograph"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow Button */}
            <button
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white z-20"
              aria-label="Next photograph"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Center Image Container */}
            <div
              className="relative max-w-5xl max-h-[78vh] w-full h-[65vh] sm:h-[75vh] flex items-center justify-center z-10 select-none"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-contain rounded-2xl"
                priority
                unoptimized
              />
            </div>

            {/* Bottom Caption Bar */}
            <div
              className="absolute bottom-4 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-auto text-center z-20 bg-black/60 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/15 max-w-xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-playfair text-lg sm:text-xl font-normal text-white leading-tight">
                {filteredItems[lightboxIndex].title}
              </p>
              <p className="font-montserrat text-xs sm:text-[13px] text-white/75 font-light mt-1">
                {filteredItems[lightboxIndex].subtitle}
              </p>
            </div>
          </div>
        )}
    </section>
  )
}
