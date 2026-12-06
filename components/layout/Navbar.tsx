'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Restaurant', href: '/dine' },
  { label: 'Activities', href: '/activities' },
  { label: 'Weddings & Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
]

function MangoLogo() {
  return (
    <Link href="/" className="flex items-center group flex-shrink-0 py-1" aria-label="The Purple Mango — Home">
      <Image
        src="/images/logo/purple-mango-logo.png"
        alt="The Purple Mango Resort, Lonavala"
        width={920}
        height={648}
        priority
        sizes="(max-width: 1024px) 80px, 96px"
        className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
    document.body.classList.remove('menu-open')
  }, [pathname])

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.classList.toggle('menu-open', next)
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-white nav-scrolled'
            : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="container-resort">
          <nav
            className="flex items-center justify-between h-16 lg:h-20"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <MangoLogo />

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-7 list-none m-0 p-0">
              {NAV_LINKS.map(({ label, href }) => {
                const active = isActive(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`font-montserrat text-sm font-medium transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded ${
                        active
                          ? 'text-gold'
                          : 'text-text-dark hover:text-gold'
                      }`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {label}
                      {active && (
                        <span
                          className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gold rounded-full"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* Contact Us CTA */}
            <div className="hidden lg:block">
              <Link
                href="/contact"
                id="nav-contact-btn"
                className="font-montserrat text-xs sm:text-[13px] font-semibold tracking-[0.08em] uppercase bg-gold text-gold-dark px-6 py-2.5 rounded-full hover:bg-gold-hover transition-all duration-300 shadow-btn hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              id="mobile-menu-btn"
              onClick={toggleMenu}
              className="lg:hidden p-2 text-purple-deep hover:text-gold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="block w-6 relative h-5">
                <span
                  className={`absolute left-0 top-0 w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    menuOpen ? 'rotate-45 top-2' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-2 w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    menuOpen ? 'opacity-0 translate-x-2' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-4 w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    menuOpen ? '-rotate-45 top-2' : ''
                  }`}
                />
              </span>
            </button>
          </nav>
        </div>

        {/* Mobile Menu Drawer */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-label="Mobile navigation menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen ? 'max-h-screen border-t border-border' : 'max-h-0'
          } bg-white`}
        >
          <nav className="container-resort pb-6 pt-4" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1 list-none m-0 p-0">
              {NAV_LINKS.map(({ label, href }) => {
                const active = isActive(href)
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`block font-montserrat text-base font-medium py-3 px-2 border-b border-border-light transition-colors duration-200 ${
                        active ? 'text-gold' : 'text-text-dark hover:text-gold'
                      }`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            <Link
              href="/contact"
              className="mt-5 w-full flex items-center justify-center font-montserrat text-sm font-semibold bg-gold text-white px-6 py-3.5 rounded-full hover:bg-gold-hover transition-colors duration-300"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </header>

      {/* Spacer to prevent content jump below fixed header */}
      <div className="h-16 lg:h-20" aria-hidden="true" />
    </>
  )
}
