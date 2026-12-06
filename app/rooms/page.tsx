import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import RoomCategoryCard, {
  RoomCategoryData,
} from '@/components/rooms/RoomCategoryCard'
import RoomComparisonTable from '@/components/rooms/RoomComparisonTable'

export const metadata: Metadata = {
  title: 'Rooms & Suites in Lonavala | The Studio, Deluxe & Super Deluxe',
  description:
    'Discover 40 peaceful mountain rooms and suites at The Purple Mango resort in Karla, Lonavala. 100% pure vegetarian & Jain kitchen, en-suite bathrooms, and Western Ghats panoramas.',
  alternates: {
    canonical: '/rooms',
  },
}

/* ─── Room Categories Dataset (Exact Order Mandated) ─── */
const ROOM_CATEGORIES: RoomCategoryData[] = [
  {
    id: 'studio-room',
    name: 'The Studio Room',
    description:
      'A serene, double-bedroom mountain retreat framed by floor-to-ceiling hillside foliage. Features a plush double bed, a cozy window-side sitting nook for slow morning teas, and a modern en-suite washroom with continuous hot & cold water.',
    bestFor: 'Couples, solo travelers & peaceful weekend mountain escapes',
    whatsappMessage:
      'Hi, I would like to enquire about availability and rates for The Studio Room at The Purple Mango Resort, Lonavala.',
    images: [
      {
        src: '/images/rooms/studio-twin-room.webp',
        alt: 'The Studio Room at The Purple Mango Lonavala with twin bed setup and mountain views',
        caption: 'Master bedroom with scenic hillside window framing',
      },
      {
        src: '/images/welcome/resort-garden-walkway.webp',
        alt: 'Resort garden walkways and serene grounds near the rooms at The Purple Mango',
        caption: 'Step outside to landscaped gardens and stone pathways',
      },
      {
        src: '/images/welcome/resort-outdoor-area.webp',
        alt: 'Outdoor garden seating area at The Purple Mango Lonavala',
        caption: 'Tranquil garden relaxation areas bordering Karla hills',
      },
    ],
    confirmedFeatures: [
      'Climate-Controlled Air Conditioning',
      'Plush Double Bed & Premium Linens',
      'Attached Washroom with 24/7 Hot & Cold Water',
      'High-Speed Wi-Fi',
      'Digital Flat-Screen LED TV',
      'In-Room Electric Tea & Coffee Maker',
      'Prompt In-Room Service',
      'Meticulous Daily Housekeeping',
    ],
  },
  {
    id: 'deluxe-ac-room',
    name: 'Deluxe AC Room',
    description:
      'Built with generous floor space for families and traveling companions. Features powerful climate-controlled air conditioning, an expansive sitting area to gather comfortably, contemporary washroom fittings, and peaceful valley vistas.',
    bestFor: 'Families with children, small traveling groups & extended stays',
    whatsappMessage:
      'Hi, I would like to enquire about availability and rates for the Deluxe AC Room at The Purple Mango Resort, Lonavala.',
    images: [
      {
        src: '/images/rooms/deluxe-couple-room.webp',
        alt: 'Deluxe AC Room suite at The Purple Mango with modern king bed and warm mood lighting',
        caption: 'Generous floor layout with dedicated group lounge',
      },
      {
        src: '/images/rooms/deluxe-room-angle.webp',
        alt: 'Deluxe AC Room interior perspective at The Purple Mango Lonavala',
        caption: 'Spacious sleeping quarters with desk and hill views',
      },
      {
        src: '/images/rooms/deluxe-room-bed.webp',
        alt: 'Deluxe AC Room plush bedding details and bedside amenities',
        caption: 'Plush bedding with quality linens and reading lamps',
      },
    ],
    confirmedFeatures: [
      'Powerful Climate-Controlled AC',
      'Generous Open Floor Space Layout',
      'Dedicated Group Seating Area & Sofa',
      'Attached Washroom with Hot & Cold Water',
      'High-Speed Wi-Fi',
      'Large Wall-Mounted LED TV',
      'Electric Tea & Coffee Facilities',
      'Daily Housekeeping & Room Service',
    ],
  },
  {
    id: 'super-deluxe-ac-room',
    name: 'Super Deluxe AC Room',
    description:
      'The top tier of mountain accommodation at The Purple Mango. Boasts a distinct separate living area, a deep-soaking bathtub in the master washroom, king-sized bedding, and the property’s largest entertainment setup overlooking misty ridgelines.',
    bestFor: 'Extended luxury escapes, anniversaries, family celebrations & VIP travelers',
    whatsappMessage:
      'Hi, I would like to enquire about availability and rates for the Super Deluxe AC Room at The Purple Mango Resort, Lonavala.',
    images: [
      {
        src: '/images/rooms/superior-family-room.webp',
        alt: 'Super Deluxe Family Room at The Purple Mango Lonavala with spacious living and bed layout',
        caption: 'Spacious family layout with king bed and scenic hill views',
      },
      {
        src: '/images/rooms/executive-suite-bathtub.webp',
        alt: 'Executive Suite luxury deep soaking bathtub and spa washroom at The Purple Mango',
        caption: 'Luxury marble deep-soaking bathtub in the master suite',
      },
      {
        src: '/images/rooms/superior-family-angle.webp',
        alt: 'Super Deluxe Room interior perspective at The Purple Mango Lonavala',
        caption: 'Bespoke bedroom furnishings and wide picture windows',
      },
    ],
    confirmedFeatures: [
      'Multi-Zone Climate Air Conditioning',
      'Distinct Separate Living & Lounge Area',
      'Luxury Deep-Soaking Bathtub & Walk-In Shower',
      'King-Sized Bedding with Premium Linens',
      'Largest In-Room LED TV on property',
      'High-Speed Wi-Fi',
      'Electric Tea & Coffee Maker',
      'Daily Housekeeping & Dedicated Room Service',
    ],
  },
]

/* ─── Amenities Present Dataset ─── */
const AMENITIES_PRESENT = [
  {
    title: 'Free Wi-Fi',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
      </svg>
    ),
  },
  {
    title: 'LED TV & Entertainment',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: 'Tea & Coffee Facilities',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h8.25a2.25 2.25 0 002.25-2.25V3M3.75 3h12.75M3.75 3h-1.5m14.25 0h1.5a3 3 0 013 3v2.25a3 3 0 01-3 3h-1.5M6 21h8.25" />
      </svg>
    ),
  },
  {
    title: 'Daily Housekeeping',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
  {
    title: 'Free Parking',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 16V8h3.25a2.25 2.25 0 010 4.5H10" />
      </svg>
    ),
  },
  {
    title: 'Connected to Pune Highway',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 10.5L12 8l2.5 2.5M9.5 13.5L12 16l2.5-2.5" />
      </svg>
    ),
  },
  {
    title: 'Tranquil Mountain Surroundings',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 19l6.5-10 4 6 2.5-3.5L21 19H3z" />
      </svg>
    ),
  },
  {
    title: 'Celebration & Corporate Facilities',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Guided Lonavala Sightseeing Tours',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
  },
]

export default function RoomsPage() {
  return (
    <>
      {/* ─── 1. HERO SECTION ─── */}
      <section
        aria-label="Rooms and suites hero"
        className="bg-purple-deep text-white py-12 sm:py-16 lg:py-20 relative overflow-hidden"
      >
        <div className="container-resort relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto gap-4">
            <h1 className="font-playfair text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-white leading-[1.14] sm:leading-[1.15] tracking-tight">
              Rooms &amp; Suites at The Purple Mango
            </h1>
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Link
                href="/contact"
                id="hero-book-stay-now-btn"
                className="inline-flex items-center justify-center font-montserrat font-semibold text-xs sm:text-[13px] tracking-[0.12em] uppercase bg-gold hover:bg-gold-hover text-gold-dark px-8 py-3.5 rounded-xl shadow-btn hover:shadow-md transition-all duration-300 text-center select-none w-full sm:w-auto"
              >
                Book Your Stay Now
              </Link>
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20room%20availability%20at%20The%20Purple%20Mango%20Resort%2C%20Lonavala."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-montserrat font-medium text-xs sm:text-[13px] tracking-[0.08em] uppercase border border-white/30 hover:border-white text-white px-7 py-3.5 rounded-xl hover:bg-white/10 transition-all duration-300 text-center select-none w-full sm:w-auto"
              >
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Ambient Hero Media Feature Container */}
        <div className="container-resort mt-10 sm:mt-12">
          <div className="relative aspect-[16/10] sm:aspect-[21/9] min-h-[200px] sm:min-h-[280px] lg:min-h-[340px] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src="/images/hero/resort-twilight-facade.webp"
              alt="The Purple Mango resort exterior illuminated at twilight in Karla, Lonavala"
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
                Quiet luxury surrounded by monsoon mist and Sahyadri greenery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. QUICK FACTS BAR (Responsive Symmetric Cards) ─── */}
      <section
        aria-label="Quick resort facts"
        className="bg-white border-y border-border py-6 sm:py-7 relative z-10"
      >
        <div className="container-resort">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {[
              {
                value: '40 Rooms',
                label: 'Boutique Mountain Capacity',
              },
              {
                value: '100% Pure Veg',
                label: 'Dedicated Vegetarian Resort',
              },
              {
                value: 'Jain-Friendly',
                label: 'Authentic Satvik Kitchen',
              },
              {
                value: 'Family & Group Friendly',
                label: 'Spacious Layouts',
              },
            ].map((fact) => (
              <div
                key={fact.value}
                className="flex flex-col items-center justify-center text-center p-3.5 sm:p-5 rounded-2xl bg-[#FAF7F2]/80 border border-border/70"
              >
                <span className="font-playfair text-xl sm:text-2xl font-normal text-purple-heading">
                  {fact.value}
                </span>
                <span className="font-montserrat text-[10px] sm:text-xs text-text-muted mt-1 uppercase tracking-wider font-medium text-center">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. ROOM CATEGORIES (Exact Order: Studio, Deluxe, Super Deluxe) ─── */}
      <section
        id="room-categories"
        aria-labelledby="room-categories-heading"
        className="bg-[#FBF2ED] py-12 sm:py-16 lg:py-20"
      >
        <div className="container-resort">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <h2
                id="room-categories-heading"
                className="font-playfair text-2xl sm:text-3xl lg:text-[2.35rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight"
              >
                Tailored Room Categories
              </h2>
            </div>

              <div className="flex flex-col gap-8 sm:gap-10 lg:gap-12">
                {ROOM_CATEGORIES.map((room, index) => (
                  <RoomCategoryCard
                    key={room.id}
                    room={room}
                    index={index}
                    reverse={index % 2 === 1}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ─── 4. ROOM COMPARISON (Confirmed Attributes Only) ─── */}
          <section
            id="room-comparison"
            aria-labelledby="comparison-heading"
            className="bg-white py-12 sm:py-16 lg:py-20 border-t border-border"
          >
            <div className="container-resort">
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                  <h2
                    id="comparison-heading"
                    className="font-playfair text-2xl sm:text-3xl lg:text-[2.35rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight"
                  >
                    Room Comparison
                  </h2>
                </div>

                <RoomComparisonTable />
              </div>
          </section>

          {/* ─── 5. AMENITIES PRESENT ─── */}
          <section
            id="room-amenities"
            aria-labelledby="amenities-heading"
            className="bg-[#FBF2ED] py-12 sm:py-16 lg:py-20 border-t border-border"
          >
            <div className="container-resort">
                <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                  <h2
                    id="amenities-heading"
                    className="font-playfair text-2xl sm:text-3xl lg:text-[2.35rem] font-normal text-purple-heading leading-[1.14] sm:leading-[1.15] tracking-tight"
                  >
                    Amenities Present
                  </h2>
                </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                    {AMENITIES_PRESENT.map((amenity) => (
                      <div
                        key={amenity.title}
                        className="bg-white rounded-2xl p-5 sm:p-6 border border-border shadow-sm flex items-center gap-4 min-h-[84px] sm:min-h-[92px] transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gold/15 text-gold-dark flex items-center justify-center flex-shrink-0">
                          {amenity.icon}
                        </div>
                          <h3 className="font-playfair text-base sm:text-lg font-normal text-purple-heading leading-snug">
                            {amenity.title}
                          </h3>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ─── 6. CONTEXTUAL EXPLORATION BANNER ─── */}
              <section
                aria-label="Explore dining, events, and activities"
                className="bg-white py-14 sm:py-16 lg:py-20 border-t border-border"
              >
                <div className="container-resort">
                    <div className="p-6 sm:p-8 lg:p-10 rounded-[1.75rem] bg-purple-deep text-white flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-card">
                      <div>
                        <p className="font-playfair text-xl sm:text-2xl font-normal text-white">
                          Craving continental delicacies during your stay?
                        </p>
                      </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto flex-shrink-0">
                          <Link
                            href="/dine"
                            className="inline-flex items-center justify-center font-montserrat font-semibold text-xs tracking-wider uppercase bg-gold hover:bg-gold-hover text-gold-dark px-5 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto text-center"
                          >
                            Explore Dining
                          </Link>
                          <Link
                            href="/events"
                            className="inline-flex items-center justify-center font-montserrat font-medium text-xs tracking-wider uppercase border border-white/40 hover:border-white text-white px-5 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto text-center"
                          >
                            Weddings &amp; Events
                          </Link>
                          <Link
                            href="/activities"
                            className="inline-flex items-center justify-center font-montserrat font-medium text-xs tracking-wider uppercase border border-white/40 hover:border-white text-white px-5 py-3 rounded-xl transition-all duration-300 w-full sm:w-auto text-center"
                          >
                            Activities
                          </Link>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
                )
}
