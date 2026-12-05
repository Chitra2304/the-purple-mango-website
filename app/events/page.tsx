import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import EventEnquiryForm from '@/components/weddings/EventEnquiryForm'

export const metadata: Metadata = {
  title: 'Weddings & Events in Lonavala | Destination Weddings & Retreats',
  description:
    'Host destination weddings, family celebrations, and corporate retreats at The Purple Mango in Karla, Lonavala. 100% pure vegetarian & Jain kitchen, strictly alcohol-free sanctuary, 40 on-site rooms, and panoramic Sahyadri mountain lawns.',
  alternates: {
    canonical: '/events',
  },
}

/* ─── 3 Curated Occasions ─── */
const OCCASIONS = [
  {
    id: 'weddings',
    title: 'Destination Weddings',
    subtitle: 'Sacred Vows & Pre-Wedding Rituals',
    description:
      'Begin your journey framed by the mist-draped Sahyadri ranges. Our open-air lawns offer an intimate mountain setting for Haldi, Mehendi, evening sangeet, and sacred pheras in a reverent, alcohol-free atmosphere with authentic satvik banqueting.',
  },
  {
    id: 'celebrations',
    title: 'Family Celebrations',
    subtitle: 'Milestones, Anniversaries & Reunions',
    description:
      'Gather multiple generations for golden anniversaries, milestone birthdays, and family reunions. Enjoy open-lawn high teas and candlelit terrace dinners in an unhurried sanctuary where children and elders feel equally at ease.',
  },
  {
    id: 'corporate',
    title: 'Corporate Outings',
    subtitle: 'Executive Offsites & Team Retreats',
    description:
      'Step away from boardroom monotony and city bustle. Conduct focused strategy sessions and team retreats amidst crisp Western Ghats air, outdoor breakout spaces, and wholesome vegetarian dining that keeps minds sharp.',
  },
]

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
            <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-gold-light">
              WEDDINGS &amp; EVENTS
            </span>

            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-white leading-[1.14] sm:leading-[1.15] tracking-tight">
              Weddings &amp; Events in Karla, Lonavala
            </h1>

            <p className="font-montserrat text-white/80 text-sm sm:text-[14.5px] lg:text-[15.5px] leading-[1.8] font-normal max-w-2xl">
              An unhurried mountain sanctuary in the Western Ghats for sacred ceremonies, family milestones, and executive retreats — featuring open-air lawns, 100% pure vegetarian dining, a dedicated Jain kitchen, and a strictly alcohol-free setting.
            </p>

            {/* Clear Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <a
                href="#enquire"
                id="hero-plan-event-btn"
                className="inline-flex items-center justify-center font-montserrat font-semibold text-xs sm:text-[13px] tracking-[0.12em] uppercase bg-gold hover:bg-gold-hover text-gold-dark px-8 py-3.5 rounded-xl shadow-btn hover:shadow-md transition-all duration-300 text-center select-none w-full sm:w-auto"
              >
                Plan Your Event
              </a>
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
          <div className="relative aspect-[16/10] sm:aspect-[21/9] min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src="/images/hero/resort-twilight-facade.webp"
              alt="Lush open-air banquet lawns with Sahyadri mountain views for weddings and events at The Purple Mango Resort in Karla, Lonavala"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-center"
              priority
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 text-white">
              <span className="font-montserrat text-[10.5px] sm:text-xs font-semibold tracking-wider uppercase text-gold-light">
                Karla, Lonavala · Western Ghats
              </span>
              <p className="font-playfair text-base sm:text-xl lg:text-2xl font-normal text-white drop-shadow-sm mt-0.5 leading-snug">
                Open-air banquet lawns framed by Sahyadri ridgelines and cool mountain air
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. OCCASIONS: WEDDINGS, CELEBRATIONS & CORPORATE OUTINGS ─── */}
      <section
        id="occasions"
        aria-labelledby="occasions-heading"
        className="bg-cream py-16 sm:py-20 lg:py-24 border-b border-border"
      >
        <div className="container-resort">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-purple-muted mb-2 sm:mb-3">
              OCCASIONS
            </span>
            <h2
              id="occasions-heading"
              className="font-playfair text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight mb-3"
            >
              One Sanctuary, Three Gatherings
            </h2>
            <p className="font-montserrat text-sm sm:text-[14.5px] lg:text-[15.5px] leading-[1.75] sm:leading-[1.8] font-normal text-text-body">
              Designed for sacred rituals, family joy, and focused executive offsites without leaving your values behind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {OCCASIONS.map((occ) => (
              <div
                key={occ.id}
                className="bg-white rounded-[1.75rem] p-7 sm:p-8 border border-border shadow-card flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-0.5 bg-gold" aria-hidden="true" />
                  <h3 className="font-playfair text-2xl font-normal text-purple-heading">
                    {occ.title}
                  </h3>
                  <p className="font-montserrat text-xs font-semibold text-purple-muted uppercase tracking-wider">
                    {occ.subtitle}
                  </p>
                  <p className="font-montserrat text-sm sm:text-[14px] leading-[1.75] text-text-body font-normal mt-1">
                    {occ.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. PHOTOGRAPHY-LED VENUES & GROUNDS ─── */}
      <section
        id="venues"
        aria-labelledby="venues-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="container-resort">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-purple-muted mb-2 sm:mb-3">
              THE GROUNDS
            </span>
            <h2
              id="venues-heading"
              className="font-playfair text-3xl sm:text-4xl lg:text-[2.65rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight mb-3"
            >
              Open Mountain Lawns &amp; Terrace
            </h2>
            <p className="font-montserrat text-sm sm:text-[14.5px] lg:text-[15.5px] leading-[1.75] sm:leading-[1.8] font-normal text-text-body">
              Expansive open-air event spaces framed by evergreen Sahyadri greenery, fresh mountain breezes, and unhurried calm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Venue 1: Mountain Banquet Lawn */}
            <div className="bg-[#FAF7F2] rounded-[2rem] overflow-hidden border border-border shadow-card flex flex-col group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/events/resort-night-celebration.webp"
                  alt="Evening celebration lawn illuminated for events and weddings at The Purple Mango Resort Lonavala"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  quality={88}
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <h3 className="font-playfair text-2xl font-normal text-purple-heading">
                    The Mountain Banquet Lawn
                  </h3>
                  <p className="font-montserrat text-xs font-semibold text-purple-muted uppercase tracking-wider">
                    Open-Air Grounds · Sahyadri Backdrop
                  </p>
                  <p className="font-montserrat text-sm sm:text-[14px] leading-[1.75] text-text-body font-normal mt-1">
                    Sprawling manicured lawn space framed by the evergreen Karla hills. Well-suited for sacred wedding ceremonies, mandap staging, evening banquet dinners, and corporate team-building activities under open skies.
                  </p>
                </div>
              </div>
            </div>

            {/* Venue 2: Open-Air Stone Terrace */}
            <div className="bg-[#FAF7F2] rounded-[2rem] overflow-hidden border border-border shadow-card flex flex-col group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/welcome/resort-garden-walkway.webp"
                  alt="Scenic garden walkway and terrace grounds framed by hills at The Purple Mango Resort Lonavala"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  quality={88}
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <h3 className="font-playfair text-2xl font-normal text-purple-heading">
                    The Open-Air Stone Terrace
                  </h3>
                  <p className="font-montserrat text-xs font-semibold text-purple-muted uppercase tracking-wider">
                    Sunset &amp; High-Tea Terrace · Valley Panoramas
                  </p>
                  <p className="font-montserrat text-sm sm:text-[14px] leading-[1.75] text-text-body font-normal mt-1">
                    An elevated stone terrace bordered with vibrant bougainvillea, offering sweeping vistas of the Western Ghats. Ideally suited for morning Mehendi rituals, sunset high teas, and relaxed evening gatherings.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Confirmed Property Standards Note */}
          <div className="mt-8 sm:mt-10 p-5 rounded-2xl bg-cream border border-border text-center max-w-3xl mx-auto">
            <p className="font-montserrat text-xs sm:text-[13px] text-text-body leading-relaxed font-normal">
              🌿 <strong className="text-purple-heading font-medium">100% Pure Vegetarian &amp; Jain Kitchen:</strong> All catering is prepared on-site with separate Jain cookware upon request. Alcohol is strictly prohibited across the entire property grounds. Venue layouts and custom seating arrangements are planned individually for your gathering.
            </p>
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
                40 On-Site Rooms for Residential Gatherings
              </h2>
              <p className="font-montserrat text-sm sm:text-[14.5px] leading-[1.8] text-text-body font-normal">
                Host residential destination weddings, extended family reunions, and executive offsites without coordinating separate hotels. The property features 40 tranquil mountain sanctuaries across The Studio Room, Deluxe AC Room, and Super Deluxe AC Room categories — all with climate control, attached washrooms with 24/7 hot water, and serene hillside vistas.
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

      {/* ─── 5. FINAL ENQUIRY SECTION ─── */}
      <section
        id="enquire"
        aria-labelledby="enquire-heading"
        className="bg-purple-deep text-white py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      >
        <div className="container-resort">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Essential Contact Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-montserrat text-xs sm:text-[13px] font-normal tracking-[0.24em] uppercase text-gold-light">
                  PLAN YOUR EVENT
                </span>
                <h2
                  id="enquire-heading"
                  className="font-playfair text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-white leading-[1.14] sm:leading-[1.15] tracking-tight"
                >
                  Let&apos;s Plan Your Gathering
                </h2>
                <p className="font-montserrat text-white/80 text-sm sm:text-[14.5px] leading-[1.75] font-normal">
                  Connect with our team to check date availability, discuss satvik menu preferences, and receive personalized guidance for your celebration or offsite.
                </p>
              </div>

              {/* Direct Touchpoints */}
              <div className="flex flex-col gap-3 pt-1">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <div>
                    <span className="font-montserrat text-[11px] uppercase tracking-wider text-gold-light block">Phone</span>
                    <span className="font-montserrat text-sm text-white font-medium group-hover:text-gold transition-colors">+91 98765 43210</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20event%20booking%20at%20The%20Purple%20Mango%20Resort%2C%20Lonavala."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.554 4.123 1.523 5.855L.057 23.09a.75.75 0 00.93.875l5.174-1.61A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                    </svg>
                  </span>
                  <div>
                    <span className="font-montserrat text-[11px] uppercase tracking-wider text-gold-light block">WhatsApp</span>
                    <span className="font-montserrat text-sm text-white font-medium group-hover:text-gold transition-colors">+91 98765 43210</span>
                  </div>
                </a>

                <a
                  href="mailto:info@thepurplemango.in"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-lg bg-gold/15 text-gold flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <div>
                    <span className="font-montserrat text-[11px] uppercase tracking-wider text-gold-light block">Email</span>
                    <span className="font-montserrat text-sm text-white font-medium group-hover:text-gold transition-colors">info@thepurplemango.in</span>
                  </div>
                </a>
              </div>

              {/* Location Note */}
              <p className="font-montserrat text-xs text-white/60 leading-relaxed pt-1">
                📍 Karla, Lonavala, Maharashtra (near Alkesh Modi Jain Temple, off Mumbai-Pune Expressway).
              </p>

              {/* Cross-navigation links */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap gap-4 text-xs font-montserrat">
                <Link href="/rooms" className="text-gold hover:text-gold-light underline underline-offset-4">
                  Rooms &amp; Stay
                </Link>
                <span className="text-white/30">·</span>
                <Link href="/dine" className="text-gold hover:text-gold-light underline underline-offset-4">
                  Dine &amp; Jain Kitchen
                </Link>
                <span className="text-white/30">·</span>
                <Link href="/contact" className="text-gold hover:text-gold-light underline underline-offset-4">
                  Location &amp; Contact
                </Link>
              </div>
            </div>

            {/* Right: Low-Friction Event Enquiry Form */}
            <div className="lg:col-span-7 bg-white/5 backdrop-blur-md rounded-[2rem] p-6 sm:p-8 lg:p-9 border border-white/15 shadow-2xl">
              <h3 className="font-playfair text-2xl font-normal text-white mb-1">
                Send an Enquiry
              </h3>
              <p className="font-montserrat text-xs sm:text-[13px] text-white/70 font-light mb-6">
                Tell us about your dates and gathering size.
              </p>
              <EventEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
