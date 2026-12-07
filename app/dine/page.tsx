import type { Metadata } from 'next'
import Image from 'next/image'
import CulinaryJourneySection from '@/components/dine/CulinaryJourneySection'

export const metadata: Metadata = {
  title: 'Pure Vegetarian & Jain Dining | The Mango Leaf at The Purple Mango Lonavala',
  description:
    'Experience 100% pure vegetarian and Jain dining at The Purple Mango Resort in Karla, Lonavala. Featuring The Mango Leaf restaurant, candlelight terrace dining, separate dedicated Jain kitchen, and panoramic Western Ghats views.',
  alternates: {
    canonical: '/dine',
  },
}

export default function DinePage() {
  return (
    <>
      <h1 className="sr-only">
        Restaurant &amp; Pure Vegetarian Dining at The Purple Mango
      </h1>

      {/* ─── 1. DINING VENUES & SETTINGS ─── */}
      <section
        id="venues"
        aria-label="Dining venues at The Purple Mango"
        className="bg-cream py-12 sm:py-16 lg:py-20 border-b border-border"
      >
        <div className="container-resort">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* ── Venue 1: The Mango Leaf Restaurant ── */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border flex flex-col group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/dining/modern-dining-lounge.webp"
                  alt="Modern pure vegetarian indoor restaurant lounge with tan banquette seating and wood tables at The Purple Mango Resort"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                  unoptimized
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 gap-2.5">
                <div className="w-12 h-[2px] bg-gold" aria-hidden="true" />
                <h3 className="font-playfair text-2xl sm:text-[1.75rem] font-normal text-purple-heading">
                  The Indoor Restaurant
                </h3>
                <p className="font-montserrat text-text-body text-[14px] sm:text-[15px] leading-[1.75] font-normal mt-1">
                  Craving a traditional thali or something different? Explore a spread of
                  Gujarati and Maharashtrian specialities, South Indian favourites,
                  Chinese dishes, Continental choices and more. Hygiene comes first in our
                  kitchen, and guests have consistently praised the taste of what we serve.
                </p>
              </div>
            </div>

            {/* ── Venue 2: Candlelight Terrace Dining ── */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border flex flex-col group">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/images/dining/open-air-dining.webp"
                  alt="Open-air courtyard dining with warm string lights and tables at twilight at The Purple Mango Resort"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                  unoptimized
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 gap-2.5">
                <div className="w-12 h-[2px] bg-gold" aria-hidden="true" />
                <h3 className="font-playfair text-2xl sm:text-[1.75rem] font-normal text-purple-heading">
                  The Open-Air Dining Experience
                </h3>
                <p className="font-montserrat text-text-body text-[14px] sm:text-[15px] leading-[1.75] font-normal mt-1">
                  Take your dining experience outdoors and enjoy your meals in an open, refreshing setting. A lovely choice for unhurried conversations, fresh air and peaceful moments together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. TWO-DAY CULINARY JOURNEY STORYTELLING ─── */}
      <CulinaryJourneySection />
    </>
  )
}
