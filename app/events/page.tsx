import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import OccasionsCarousel from '@/components/weddings/OccasionsCarousel'

export const metadata: Metadata = {
  title: 'Weddings & Events in Lonavala | Destination Weddings & Retreats',
  description:
    'Host destination weddings, family celebrations, and corporate retreats at The Purple Mango in Karla, Lonavala. 100% pure vegetarian & Jain kitchen, strictly alcohol-free sanctuary, 40 on-site rooms, and panoramic Sahyadri mountain lawns.',
  alternates: {
    canonical: '/events',
  },
}

export default function EventsPage() {
  return (
    <>
      {/* ─── 1. HERO SECTION ─── */}
      <section
        aria-label="Weddings and events hero"
        className="bg-purple-deep text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      >
        <div className="container-resort relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-4">
            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-white leading-[1.14] sm:leading-[1.15] tracking-tight">
              Weddings &amp; Events in Karla, Lonavala
            </h1>

            {/* Clear Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                id="hero-plan-event-btn"
                className="inline-flex items-center justify-center font-montserrat font-semibold text-xs sm:text-[13px] tracking-[0.12em] uppercase bg-gold hover:bg-gold-hover text-gold-dark px-8 py-3.5 rounded-xl shadow-btn hover:shadow-md transition-all duration-300 text-center select-none w-full sm:w-auto"
              >
                Plan Your Event
              </Link>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20hosting%20an%20event%20at%20The%20Purple%20Mango%20Resort%2C%20Lonavala."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-montserrat font-medium text-xs sm:text-[13px] tracking-[0.08em] uppercase border border-white/30 hover:border-white text-white px-7 py-3.5 rounded-xl hover:bg-white/10 transition-all duration-300 text-center select-none w-full sm:w-auto"
              >
                <span>WhatsApp Event Desk</span>
              </a>
            </div>
          </div>
        </div>

        {/* Striking Genuine Hero Photograph */}
        <div className="container-resort mt-10 sm:mt-12">
          <div className="relative max-w-5xl mx-auto aspect-[16/9] sm:aspect-[21/8] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src="/images/events/banquet-hall.webp"
              alt="Indoor banquet hall with gold draped round tables and curtains for weddings, celebrations, and corporate events at The Purple Mango Resort in Karla, Lonavala"
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-center"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 text-white">
              <p className="font-playfair text-base sm:text-xl lg:text-2xl font-normal text-white drop-shadow-sm mt-0.5 leading-snug">
                Indoor banquet hall
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. EVENTS & CELEBRATIONS PHOTO CAROUSEL ─── */}
      <OccasionsCarousel />

      {/* ─── 3. TAILORED EVENTS & BUDGET-FRIENDLY CELEBRATIONS ─── */}
      <section
        id="gatherings"
        aria-labelledby="gatherings-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="container-resort">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-purple-muted mb-2 sm:mb-3">
              HOST WITH US
            </span>
            <h2
              id="gatherings-heading"
              className="font-playfair text-3xl sm:text-4xl lg:text-[2.5rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight mb-3"
            >
              Tailored Gatherings, Honest Hospitality
            </h2>
            <p className="font-montserrat text-sm sm:text-[14.5px] leading-[1.75] font-normal text-text-body">
              From poolside parties and milestone birthdays to focused corporate trainings and budget-friendly Lonavala weddings, every celebration runs smoothly under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 max-w-5xl mx-auto">
            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-border shadow-card flex flex-col gap-2.5">
              <div className="w-8 h-0.5 bg-gold" aria-hidden="true" />
              <h3 className="font-playfair text-xl sm:text-2xl font-normal text-purple-heading">
                Weddings
              </h3>
              <p className="font-montserrat text-sm leading-[1.75] text-text-body font-normal">
                Trusted by families for transparent, budget-friendly wedding, bringing together fairy-lit lawn evenings, traditional rituals, and attentive coordination. Decorations can be customized too.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-border shadow-card flex flex-col gap-2.5">
              <div className="w-8 h-0.5 bg-gold" aria-hidden="true" />
              <h3 className="font-playfair text-xl sm:text-2xl font-normal text-purple-heading">
                Fresh In-House Buffets
              </h3>
              <p className="font-montserrat text-sm leading-[1.75] text-text-body font-normal">
                We run dedicated event buffets prepared fresh in our kitchen covering morning spreads, workshop tea breaks, and hot multi-course celebration dinners.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-border shadow-card flex flex-col gap-2.5">
              <div className="w-8 h-0.5 bg-gold" aria-hidden="true" />
              <h3 className="font-playfair text-xl sm:text-2xl font-normal text-purple-heading">
                Corporate Trainings &amp; Offsites
              </h3>
              <p className="font-montserrat text-sm leading-[1.75] text-text-body font-normal">
                Designed for productive team trainings and leadership workshops with a projector-ready indoor hall, round-table group seating, and quiet Karla air just off the Mumbai–Pune Expressway.
              </p>
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 sm:p-7 border border-border shadow-card flex flex-col gap-2.5">
              <div className="w-8 h-0.5 bg-gold" aria-hidden="true" />
              <h3 className="font-playfair text-xl sm:text-2xl font-normal text-purple-heading">
                Birthdays &amp; Family Parties
              </h3>
              <p className="font-montserrat text-sm leading-[1.75] text-text-body font-normal">
                Celebrate milestone birthdays, anniversaries, and weekend parties by the swimming pool and open lawn, paired with indoor recreation surrounded by fresh air and hills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. ACCOMMODATION CROSS-PROMOTION ─── */}
      <section
        id="accommodation"
        aria-labelledby="accommodation-heading"
        className="bg-[#FBF2ED] py-16 sm:py-20 lg:py-24 border-t border-border"
      >
        <div className="container-resort">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[2rem] p-6 sm:p-10 lg:p-12 border border-border shadow-card">
            {/* Visual */}
            <div className="lg:col-span-5 relative aspect-[16/11] sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/rooms/superior-family-room.webp"
                alt="Superior Family Suite at The Purple Mango Resort Lonavala"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                quality={88}
              />
            </div>

            {/* Content */}
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
              <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-purple-muted">
                ACCOMMODATION
              </span>
              <h2
                id="accommodation-heading"
                className="font-playfair text-2xl sm:text-3xl lg:text-[2.25rem] font-normal text-purple-heading leading-snug tracking-tight"
              >
                40 Rooms Right on the Resort Grounds
              </h2>
              <p className="font-montserrat text-sm sm:text-[14.5px] leading-[1.8] text-text-body font-normal">
                Keep your entire wedding party, family group, or corporate team together in one place with no split bookings across Lonavala. Our 40 AC rooms across The Studio Room, Deluxe AC Room, and Super Deluxe AC Room sit steps away from the banquet hall and lawn, equipped with attached washrooms, hot and cold water, LED TVs, tea and coffee makers, and free WiFi.
              </p>
              <div className="pt-1">
                <Link
                  href="/rooms"
                  id="events-view-rooms-btn"
                  className="inline-flex items-center justify-center font-montserrat font-semibold text-xs sm:text-[13px] tracking-[0.1em] uppercase bg-gold hover:bg-gold-hover text-gold-dark px-7 py-3.5 rounded-xl shadow-btn hover:shadow-md transition-all duration-300 text-center select-none"
                >
                  Explore Rooms &amp; Suites
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
