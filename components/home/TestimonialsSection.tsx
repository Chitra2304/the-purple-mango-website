'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'

const COLLAGE_PHOTOS = [
  {
    src: '/images/testimonials/testimonial-dosa.webp',
    alt: 'Crispy masala dosa served with coconut chutney, sambar, cold coffee, and lassi at The Purple Mango',
    imgClass: 'object-cover object-[50%_58%]',
    className:
      'top-0 right-3 sm:right-5 w-[140px] sm:w-[162px] lg:w-[144px] xl:w-[168px] rotate-[7deg] z-10',
  },
  {
    src: '/images/testimonials/testimonial-lawn.webp',
    alt: 'Illuminated twilight courtyard and evening lawns at The Purple Mango Lonavala',
    imgClass: 'object-cover object-center',
    className:
      'top-[96px] sm:top-[110px] right-0 w-[146px] sm:w-[168px] lg:w-[148px] xl:w-[174px] -rotate-[5deg] z-20',
  },
  {
    src: '/images/testimonials/testimonial-games.webp',
    alt: 'Guests playing carrom alongside the table tennis lounge in the indoor games room at The Purple Mango',
    imgClass: 'object-cover object-[50%_56%]',
    className:
      'bottom-1 right-4 sm:right-7 w-[146px] sm:w-[168px] lg:w-[148px] xl:w-[174px] rotate-[8deg] z-10',
  },
] as const

function GoldStarburst({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 18L13 21M10 8L17 16M21 4L22 14"
        stroke="#E8CE85"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

function BackgroundDecorations() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient spotlights */}
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#743D94]/40 blur-[110px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gold/10 blur-[125px]" />
      <div className="absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-full bg-[#69358C]/35 blur-[120px]" />

      {/* Sweeping purple ribbon loop behind centered video */}
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-0 w-full h-full opacity-35"
      >
        <path
          d="M520 450C490 420 465 360 540 315C635 260 855 210 925 275C975 320 910 385 835 375"
          stroke="#9D6BC4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom layered hill waves */}
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[130px] sm:h-[175px]"
      >
        <path
          d="M0 115C210 55 390 120 620 145C870 172 1110 72 1440 125V220H0V115Z"
          fill="#4A2466"
          fillOpacity="0.45"
        />
        <path
          d="M0 155C260 110 490 185 780 160C1060 135 1250 105 1440 150V220H0V155Z"
          fill="#261038"
          fillOpacity="0.72"
        />
      </svg>

      {/* Subtle architectural resort sketch tucked in bottom-left */}
      <svg
        viewBox="0 0 280 120"
        fill="none"
        className="hidden sm:block absolute bottom-2 left-6 w-[230px] h-auto opacity-[0.13]"
      >
        <path
          d="M15 86L95 36L255 60V108H15V86Z"
          stroke="#E8CE85"
          strokeWidth="1.2"
        />
        <path
          d="M95 36V108M132 52V92M164 56V95M196 60V98M226 64V100"
          stroke="#E8CE85"
          strokeWidth="1"
        />
        <rect x="115" y="62" width="12" height="16" stroke="#E8CE85" strokeWidth="1" />
        <rect x="145" y="65" width="12" height="16" stroke="#E8CE85" strokeWidth="1" />
        <rect x="177" y="68" width="12" height="16" stroke="#E8CE85" strokeWidth="1" />
      </svg>

      {/* Subtle corner botanical foliage */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="hidden md:block absolute -top-4 -right-4 w-36 h-36 opacity-45"
      >
        <path d="M175 10C135 28 112 58 104 92C136 82 162 56 175 10Z" fill="#6D7A42" />
        <path d="M135 2C102 30 88 62 90 96C116 74 134 42 135 2Z" fill="#525F2F" />
        <path d="M178 65C142 74 114 94 102 124C136 118 164 98 178 65Z" fill="#5A6836" />
      </svg>
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="hidden md:block absolute -bottom-6 -left-6 w-36 h-36 opacity-40"
      >
        <path d="M8 172C36 134 56 102 60 66C30 82 12 124 8 172Z" fill="#6D7A42" />
        <path d="M52 178C76 140 88 106 84 72C58 96 44 136 52 178Z" fill="#525F2F" />
      </svg>
    </div>
  )
}

export default function TestimonialsSection() {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const handleStartPlayback = () => {
    setIsPlaying(true)
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_#5A2D79_0%,_#3B1952_44%,_#240E35_100%)] text-white section-padding"
    >
      <BackgroundDecorations />

      <div className="container-resort relative z-10">
        {/* ── Top Middle Header Pill + Gold Rules + Lotus Crest ── */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 max-w-lg mx-auto mb-10 sm:mb-14">
          <div
            className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/45 to-gold/75"
            aria-hidden="true"
          />
          <div className="relative px-6 py-1.5 rounded-full border border-gold/45 bg-[#2B123D]/65 backdrop-blur-sm shadow-sm">
            <svg
              viewBox="0 0 28 16"
              fill="none"
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-6 h-3.5"
              aria-hidden="true"
            >
              <path
                d="M14 2C16.2 6.2 16.2 10.6 14 14C11.8 10.6 11.8 6.2 14 2Z"
                fill="#E8CE85"
              />
              <path
                d="M6 6.5C10.2 8 12.2 10.8 12.6 14C9.2 13.5 6.8 10.8 6 6.5Z"
                fill="#C9A046"
              />
              <path
                d="M22 6.5C17.8 8 15.8 10.8 15.4 14C18.8 13.5 21.2 10.8 22 6.5Z"
                fill="#C9A046"
              />
            </svg>
            <span className="font-montserrat text-[12px] sm:text-[13px] font-normal tracking-[0.24em] uppercase text-gold-light">
              TESTIMONIAL
            </span>
          </div>
          <div
            className="flex-1 h-px bg-gradient-to-l from-transparent via-gold/45 to-gold/75"
            aria-hidden="true"
          />
        </div>

        {/* ── 3-Column Editorial Showcase ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* ── Left: Editorial Headline + Gold Swipe & Doodles ── */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left relative">
            <div className="relative inline-block">
              <GoldStarburst className="hidden sm:block absolute -top-7 -left-7 w-7 h-7 -rotate-12 opacity-90" />

              <h2
                id="testimonials-heading"
                className="font-playfair text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.14] sm:leading-[1.15] tracking-tight"
              >
                <span className="block text-white">Featured</span>
                <span className="block italic text-gold-light mt-1 drop-shadow-[0_2px_18px_rgba(232,206,133,0.22)]">
                  Guest Story
                </span>
              </h2>

              {/* Hand-drawn gold brush underline */}
              <svg
                viewBox="0 0 260 18"
                fill="none"
                className="w-48 sm:w-56 lg:w-64 h-4 mt-2 mx-auto lg:mx-0"
                aria-hidden="true"
              >
                <path
                  d="M4 13C68 3 164 2 254 11"
                  stroke="#E8CE85"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </svg>
            </div>

            {/* Subtle curved arrow pointing toward video on desktop */}
            <svg
              viewBox="0 0 64 36"
              fill="none"
              className="hidden lg:block w-12 h-7 mt-6 ml-36 text-white/75"
              aria-hidden="true"
            >
              <path
                d="M4 6C12 22 28 28 52 24M52 24L44 17M52 24L46 32"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* ── Center: Zero-Slowdown 9:16 Video Card ── */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[290px] sm:max-w-[310px] lg:max-w-[285px] xl:max-w-[310px]">
              <GoldStarburst className="hidden sm:block absolute -top-6 -right-7 w-7 h-7 rotate-12 opacity-90" />

              <div className="relative w-full aspect-[9/16] rounded-[1.85rem] overflow-hidden border-[1.5px] border-gold-light/70 shadow-[0_25px_65px_rgba(12,4,22,0.72),0_0_40px_rgba(232,206,133,0.16)] bg-black/40">
                {!isPlaying ? (
                  <button
                    type="button"
                    onClick={handleStartPlayback}
                    aria-label="Play guest testimonial video"
                    className="group relative w-full h-full block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Image
                      src="/videos/room-walkthrough-poster.webp"
                      alt="Happy family guests sharing their stay experience at The Purple Mango Resort Lonavala"
                      fill
                      sizes="(max-width: 640px) 290px, 310px"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      quality={85}
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/25 transition-opacity duration-300 group-hover:opacity-90"
                      aria-hidden="true"
                    />

                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#35184B]/85 backdrop-blur-md text-gold-light border border-white/20">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="w-3.5 h-3.5 text-gold-light shrink-0"
                        aria-hidden="true"
                      >
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
                        <path
                          d="M8 4.8V8L10.2 9.4"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      0:39 · Guest Story
                    </span>

                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md border border-white/60 flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                        <span className="w-12 h-12 rounded-full bg-white/95 text-[#2B153B] flex items-center justify-center shadow-md">
                          <svg
                            className="w-6 h-6 translate-x-0.5"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="M8 5.14v14l11-7-11-7z" />
                          </svg>
                        </span>
                      </span>
                    </span>

                    <span className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="font-playfair text-lg font-normal block leading-snug drop-shadow-sm">
                        Hear From Our Guests
                      </span>
                      <span className="font-montserrat text-[11px] text-white/80 block mt-0.5">
                        Tap to play video
                      </span>
                    </span>
                  </button>
                ) : (
                  <video
                    ref={videoRef}
                    src="/videos/room-walkthrough.mp4"
                    poster="/videos/room-walkthrough-poster.webp"
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          {/* ── Right: Overlapping Polaroid Collage & Guest Quote Card ── */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[330px] sm:max-w-[365px] lg:max-w-[310px] xl:max-w-[365px] h-[325px] sm:h-[360px] lg:h-[330px] xl:h-[365px]">
              {COLLAGE_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className={`absolute bg-white p-1.5 pb-4 sm:p-2 sm:pb-5 rounded-[3px] shadow-[0_14px_34px_rgba(10,3,20,0.52)] ${photo.className}`}
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-cream-dark">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 150px, 175px"
                      className={photo.imgClass}
                      loading="lazy"
                      quality={82}
                    />
                  </div>
                </div>
              ))}

              {/* Overlapping Cream Quote Card */}
              <blockquote className="absolute top-[82px] sm:top-[92px] left-0 w-[190px] sm:w-[216px] lg:w-[186px] xl:w-[218px] -rotate-[3deg] z-30 bg-[#F7EFE1] text-[#2E1740] rounded-2xl p-4 sm:p-5 shadow-[0_18px_42px_rgba(10,3,20,0.5)] border border-white/70">
                <svg
                  viewBox="0 0 24 18"
                  fill="none"
                  className="w-5 h-4 text-purple-mid mb-2"
                  aria-hidden="true"
                >
                  <path
                    d="M9.5 2C5.2 3.2 2.5 6.4 2.5 11C2.5 14.2 4.6 16.5 7.4 16.5C9.6 16.5 11.2 14.9 11.2 12.8C11.2 10.8 9.8 9.4 7.8 9.4C7.2 9.4 6.6 9.6 6.2 9.8C6.6 7.4 8.2 5.6 10.6 4.7L9.5 2ZM20.8 2C16.5 3.2 13.8 6.4 13.8 11C13.8 14.2 15.9 16.5 18.7 16.5C20.9 16.5 22.5 14.9 22.5 12.8C22.5 10.8 21.1 9.4 19.1 9.4C18.5 9.4 17.9 9.6 17.5 9.8C17.9 7.4 19.5 5.6 21.9 4.7L20.8 2Z"
                    fill="currentColor"
                  />
                </svg>
                <p className="font-playfair text-[14.5px] sm:text-[15.5px] leading-[1.42] font-medium text-[#2E1740]">
                  &ldquo;A truly delightful stay! Amazing food, beautiful ambience!&rdquo;
                </p>
                <footer className="font-montserrat text-[11px] sm:text-[11.5px] font-medium text-[#6C5280] mt-2.5">
                  — Happy Guest
                </footer>
              </blockquote>

              {/* Small gold heart & sparkle doodle */}
              <svg
                viewBox="0 0 42 36"
                fill="none"
                className="absolute bottom-6 -right-1 sm:right-0 w-9 h-8 text-gold-light opacity-90 z-30"
                aria-hidden="true"
              >
                <path
                  d="M12 18C9 14 4 15 4 19.5C4 24.5 12 29 12 29C12 29 20 24.5 20 19.5C20 15 15 14 12 18Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M27 9L32 5M29 17L37 16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
