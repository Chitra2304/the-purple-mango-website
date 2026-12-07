'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'

interface EventPhotoCard {
  id: string
  title: string
  src: string
  alt: string
}

const EVENT_PHOTOCARDS: EventPhotoCard[] = [
  {
    id: 'corporate-event',
    title: 'Corporate Events',
    src: '/images/events/corporate-event-hall.webp',
    alt: 'Conference hall arranged with round tables and presentation screen for corporate events at The Purple Mango Resort Lonavala',
  },
  {
    id: 'celebration-feast',
    title: 'Celebrations & Banquets',
    src: '/images/events/celebration-banquet.webp',
    alt: 'Pure vegetarian celebratory buffet spread draped in festive red and gold at The Purple Mango',
  },
  {
    id: 'wedding-gathering',
    title: 'Poolside Lawn Dinners',
    src: '/images/events/wedding-lawn-poolside.webp',
    alt: 'Poolside deck and fairy-lit open lawn set for destination weddings and evening dining at The Purple Mango',
  },
  {
    id: 'dj-night-party',
    title: 'DJ Nights & Parties',
    src: '/images/events/dj-celebration-lawn.webp',
    alt: 'Open-air night celebration lawn with DJ console, fairy lights, and round cocktail tables at The Purple Mango',
  },
  {
    id: 'outdoor-wedding-mandap',
    title: 'Destination Wedding Mandap',
    src: '/images/events/outdoor-wedding-mandap.webp',
    alt: 'Outdoor wedding mandap stage and guest seating framed by Sahyadri mountain ridges in Karla, Lonavala',
  },
  {
    id: 'twilight-lawn',
    title: 'Illuminated Evening Lawns',
    src: '/images/events/twilight-garden-lawn.webp',
    alt: 'Evening resort lawns glowing with warm pathway lighting under twilight skies at The Purple Mango',
  },
  {
    id: 'pool-rain-dance',
    title: 'Poolside & Rain Dance Area',
    src: '/images/events/pool-rain-dance.webp',
    alt: 'Swimming pool with triple cascading fountains and rain dance deck for group celebrations at The Purple Mango',
  },
]

export default function OccasionsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(EVENT_PHOTOCARDS.length - 1, index))
    const card = track.children[clamped] as HTMLElement | undefined
    if (!card) return

    track.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    })
    setActiveIndex(clamped)
  }, [])

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const children = Array.from(track.children) as HTMLElement[]
    if (!children.length) return

    // Snap active indicator to the card nearest the left viewport edge,
    // or the last card once scrolled to the end of the track.
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
      setActiveIndex(children.length - 1)
      return
    }

    let closestIndex = 0
    let closestDistance = Infinity
    children.forEach((child, idx) => {
      const distance = Math.abs(child.offsetLeft - track.scrollLeft)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = idx
      }
    })
    setActiveIndex(closestIndex)
  }, [])

  const handlePrev = () => {
    const nextIndex = activeIndex === 0 ? EVENT_PHOTOCARDS.length - 1 : activeIndex - 1
    scrollToIndex(nextIndex)
  }

  const handleNext = () => {
    const nextIndex = activeIndex === EVENT_PHOTOCARDS.length - 1 ? 0 : activeIndex + 1
    scrollToIndex(nextIndex)
  }

  return (
    <section
      id="occasions"
      aria-label="Weddings, celebrations and corporate event gallery"
      className="bg-cream py-12 sm:py-16 lg:py-20 border-b border-border"
    >
      <div className="container-resort">
        {/* Carousel Scroll Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Event showcase photo cards"
          className="relative flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {EVENT_PHOTOCARDS.map((card) => (
            <article
              key={card.id}
              className="group relative flex-none w-[86%] sm:w-[64%] md:w-[48%] lg:w-[44%] rounded-[1.25rem] sm:rounded-[1.4rem] overflow-hidden shadow-card hover:shadow-card-hover border border-white/60 bg-cream-dark transition-all duration-500 snap-start"
            >
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 44vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  quality={85}
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 opacity-80 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
                  aria-hidden="true"
                />

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 z-10">
                  <h2 className="font-playfair text-base sm:text-lg lg:text-[1.35rem] font-normal text-white leading-tight group-hover:text-gold-light transition-colors duration-200">
                    {card.title}
                  </h2>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous event photo"
            className="w-10 h-10 rounded-full bg-white border border-border text-purple-heading hover:bg-gold hover:border-gold hover:text-gold-dark flex items-center justify-center shadow-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {EVENT_PHOTOCARDS.map((card, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  aria-label={`View ${card.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-gold'
                      : 'w-2 bg-purple-muted/30 hover:bg-purple-muted/60'
                  }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next event photo"
            className="w-10 h-10 rounded-full bg-white border border-border text-purple-heading hover:bg-gold hover:border-gold hover:text-gold-dark flex items-center justify-center shadow-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
