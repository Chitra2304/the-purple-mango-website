'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import FoodieDuoAvatars, { DuoExpression } from './FoodieDuoAvatars'

interface FoodDiaryCard {
  id: string
  label: string
  expression: DuoExpression
  aspectClass: string
  imgClass: string
  src: string
  alt: string
}

const FOOD_DIARY_CARDS: FoodDiaryCard[] = [
  {
    id: 'snacks-spread',
    label: 'Grilled sandwiches, crispy bites, and spiced rice',
    expression: 'delighted',
    aspectClass: 'aspect-[4/3.6]',
    imgClass: 'object-center',
    src: '/images/dining/food-snacks-spread.webp',
    alt: 'Toasted grilled cheese sandwiches, golden herb croquettes with red dip, and spiced vegetable rice',
  },
  {
    id: 'crispy-starter',
    label: 'Crispy savory bowl with peppers and onions',
    expression: 'curious',
    aspectClass: 'aspect-[4/3.6]',
    imgClass: 'object-center',
    src: '/images/dining/food-crispy-starter.webp',
    alt: 'Steaming bowl of crispy fried bites in savory sauce with onions and green bell peppers',
  },
  {
    id: 'continental-feast',
    label: 'Veggie pizza, garlic bread, soup, noodles, and fried rice',
    expression: 'yummy',
    aspectClass: 'aspect-[4/3.6]',
    imgClass: 'object-[50%_72%]',
    src: '/images/dining/food-continental-feast.webp',
    alt: 'Table spread with veggie pizza, garlic bread, cheese toast, soup, noodles, and fried rice',
  },
  {
    id: 'pulao-raita',
    label: 'Spiced vegetable pulao, fried rice, papad, and raita',
    expression: 'satisfied',
    aspectClass: 'aspect-[4/4.85]',
    imgClass: 'object-center',
    src: '/images/dining/food-pulao-raita.webp',
    alt: 'Bowls of spiced vegetable pulao and fried rice with roasted papad, cooling raita, and salad',
  },
  {
    id: 'indian-desserts',
    label: 'Warm gulab jamun, creamy almond bowls, and tall lassi',
    expression: 'excited',
    aspectClass: 'aspect-[4/4.85]',
    imgClass: 'object-top',
    src: '/images/dining/food-indian-desserts.webp',
    alt: 'Tall chilled lassi glass, warm almond-topped gulab jamun, and creamy almond dessert bowls',
  },
]

const AUTO_CYCLE_MS = 2400

export default function CulinaryJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isCardHovered, setIsCardHovered] = useState(false)

  // Continuously cycle expressions & highlighted food card unless user hovers/focuses a card
  useEffect(() => {
    if (isCardHovered) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FOOD_DIARY_CARDS.length)
    }, AUTO_CYCLE_MS)

    return () => clearInterval(timer)
  }, [isCardHovered])

  const activeCard = FOOD_DIARY_CARDS[activeIndex]

  return (
    <section
      id="culinary-journey"
      aria-labelledby="foodie-duo-heading"
      className="relative w-full max-w-full bg-[#FDFBF7] py-12 sm:py-16 lg:py-20 border-b border-border overflow-hidden"
    >
      {/* ── Bold Organic Background Curves ── */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
      >
        <path
          d="M1260 0 C1310 62 1375 76 1440 40 L1440 0 Z"
          fill="#4E236E"
          opacity="0.22"
        />
        <path
          d="M0 290 Q150 245 275 312 Q340 345 410 390 L0 415 Z"
          fill="#6A3B8F"
          opacity="0.18"
        />
        <path
          d="M0 418 Q360 365 720 408 T1440 382"
          fill="none"
          stroke="#6A3B8F"
          strokeWidth="2.4"
          opacity="0.34"
        />
        <path
          d="M1195 34 L1197.5 40.5 L1204 43 L1197.5 45.5 L1195 52 L1192.5 45.5 L1186 43 L1192.5 40.5 Z"
          fill="#C98D1E"
          opacity="0.85"
        />
        <path
          d="M1215 48 L1217 52.5 L1221.5 54.5 L1217 56.5 L1215 61 L1213 56.5 L1208.5 54.5 L1213 52.5 Z"
          fill="#46275C"
          opacity="0.7"
        />
      </svg>

      {/* Main Edge-to-Edge Container */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Clean, Simple Section Heading */}
        <div className="mb-7 lg:mb-9 text-center lg:text-left lg:pl-[23%] xl:pl-[22%]">
          <h2
            id="foodie-duo-heading"
            className="font-playfair text-2xl sm:text-3xl lg:text-[2.25rem] font-normal text-purple-heading leading-tight tracking-tight"
          >
            A Food Review by <span className="italic text-purple-mid">Rita &amp; Sakshi</span>
          </h2>
          <p className="font-montserrat text-xs sm:text-[13.5px] text-text-body mt-1 font-normal">
            Five plates they lingered over during a quick stay at The Purple Mango.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-6 xl:gap-8">
          {/* ── Mobile Compact Duo (< 1024px) ── */}
          <div className="lg:hidden flex items-center justify-center">
            <FoodieDuoAvatars expression={activeCard.expression} compact />
          </div>

          {/* ── Desktop Compact Character Stage (~21–22% width) ── */}
          <div className="hidden lg:flex lg:w-[22%] xl:w-[21%] flex-shrink-0 flex-col items-center justify-center">
            <FoodieDuoAvatars expression={activeCard.expression} />
          </div>

          {/* ── All 5 Large, Razor-Sharp Food Photographs Fit on One Screen (3 top + 2 centered below on desktop/tablet) ── */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap justify-center gap-3.5 sm:gap-4 lg:gap-5 py-2">
              {FOOD_DIARY_CARDS.map((card, idx) => {
                const isActive = idx === activeIndex

                return (
                  <article
                    key={card.id}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => {
                      setIsCardHovered(true)
                      setActiveIndex(idx)
                    }}
                    onMouseLeave={() => setIsCardHovered(false)}
                    onFocus={() => {
                      setIsCardHovered(true)
                      setActiveIndex(idx)
                    }}
                    onBlur={() => setIsCardHovered(false)}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={card.label}
                    className={`group relative w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-[calc(33.333%-0.9rem)] max-w-[330px] rounded-[1.35rem] bg-white p-1.5 sm:p-2 border transition-[transform,box-shadow,border-color] duration-300 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'border-purple-heading ring-[3px] ring-gold shadow-[0_16px_34px_rgba(61,32,80,0.22)] -translate-y-2 z-20'
                        : 'border-border shadow-card hover:-translate-y-1 hover:border-purple-muted/50 z-10'
                    }`}
                  >
                    {/* Bold Sunburst Rays on Active Card */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 32"
                      className={`hidden sm:block pointer-events-none absolute -top-5 -left-4 w-7 h-7 transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                      }`}
                    >
                      <g stroke="#C98D1E" strokeWidth="2.8" strokeLinecap="round">
                        <line x1="6" y1="24" x2="2" y2="15" />
                        <line x1="14" y1="16" x2="11" y2="5" />
                        <line x1="24" y1="12" x2="27" y2="3" />
                      </g>
                    </svg>

                    {/* Full-Resolution Direct WebP Food Photograph (Zero Scale/Rotate/Subject Crop) */}
                    <div className={`relative w-full ${card.aspectClass} overflow-hidden rounded-[1rem] bg-cream-dark`}>
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 330px"
                        className={`object-cover ${card.imgClass} pointer-events-none`}
                        loading="eager"
                      />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
