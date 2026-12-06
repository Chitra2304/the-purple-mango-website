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
      {/* ─── 1. PAGE HERO HEADER ─── */}
      <section
        aria-label="Dining overview at The Purple Mango"
        className="bg-purple-deep text-white py-16 lg:py-20 text-center relative overflow-hidden"
      >
        <div className="container-resort relative z-10">
          <div className="flex flex-col items-center gap-3.5 sm:gap-4 max-w-3xl mx-auto">
            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-white leading-[1.14] sm:leading-[1.15] tracking-tight">
              Meals Worth Gathering For
            </h1>
          </div>
        </div>
      </section>

      {/* ─── 2. DINING VENUES & SETTINGS ─── */}
      <section
        id="venues"
        aria-label="Dining venues at The Purple Mango"
        className="bg-cream py-12 sm:py-16 lg:py-20 border-b border-border"
      >
        <div className="container-resort">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* ── Venue 1: The Mango Leaf Restaurant ── */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-border flex flex-col group">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                <Image
                  src="/images/dining/restaurant-dining-hall.webp"
                  alt="Indoor dining hall at The Mango Leaf pure vegetarian restaurant at The Purple Mango Resort"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  quality={85}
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
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                <Image
                  src="/images/hero/hero-4.jpg"
                  alt="Open-air candlelight terrace dining under mountain skies at golden hour at The Purple Mango"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  quality={85}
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
