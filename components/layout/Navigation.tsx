'use client'

import { useRef, useState, useEffect } from 'react'
import gsap from 'gsap'
import Link from 'next/link'
import MagneticWrapper from '@/components/ui/MagneticWrapper'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return

    // Set initial state
    gsap.set(navRef.current, {
      yPercent: -100,
      opacity: 0,
    })

    // Make component ready for animation
    setIsVisible(true)

    // Entrance animation after 0.5s delay
    const animation = gsap.to(navRef.current, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'expo.out',
      delay: 0.5,
    })

    return () => {
      animation.kill()
    }
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        visibility: isVisible ? 'visible' : 'hidden',
      }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300',
        isScrolled
          ? 'bg-white/80 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mint to-cyan flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-charcoal font-bold text-lg">T</span>
          </div>
          <span className="font-semibold text-charcoal text-lg">Texture</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="nav-link text-charcoal/70 hover:text-charcoal transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mint group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <MagneticWrapper>
            <button className="px-6 py-2.5 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors">
              Get Quote
            </button>
          </MagneticWrapper>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={cn(
              'w-6 h-0.5 bg-charcoal transition-all duration-300',
              isMobileMenuOpen && 'rotate-45 translate-y-2'
            )}
          />
          <span
            className={cn(
              'w-6 h-0.5 bg-charcoal transition-all duration-300',
              isMobileMenuOpen && 'opacity-0'
            )}
          />
          <span
            className={cn(
              'w-6 h-0.5 bg-charcoal transition-all duration-300',
              isMobileMenuOpen && '-rotate-45 -translate-y-2'
            )}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg shadow-lg transition-all duration-300 overflow-hidden',
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <ul className="flex flex-col p-6 gap-4">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="block text-lg font-medium text-charcoal/70 hover:text-charcoal transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-4 border-t border-charcoal/10">
            <button className="w-full px-6 py-3 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors">
              Get Quote
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
