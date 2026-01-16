'use client'

import { useRef, useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Web Development',
    description:
      'Custom websites and web applications built with modern frameworks. Blazing fast, SEO-optimized, and conversion-focused.',
    color: 'bg-mint/20',
    image: '/images/services/WepDevelopment.jpg',
    icon: (
      <svg
        className="w-12 h-12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: 'App Development',
    description:
      'Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android.',
    color: 'bg-lavender/30',
    image: '/images/services/AppDevelopment.jpg',
    icon: (
      <svg
        className="w-12 h-12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    title: 'AI Solutions',
    description:
      'Intelligent automation and machine learning integration. From chatbots to predictive analytics.',
    color: 'bg-cyan/20',
    image: '/images/services/AISolutions.jpg',
    icon: (
      <svg
        className="w-12 h-12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z" />
        <path d="M16 10v1a4 4 0 0 1-8 0v-1" />
        <path d="M12 14v4" />
        <path d="M8 18h8" />
        <circle cx="12" cy="21" r="1" />
      </svg>
    ),
  },
  {
    title: 'Content Creation',
    description:
      'Engaging digital content that tells your brand story. Video, graphics, copy, and social media that captivates.',
    color: 'bg-card-yellow/40',
    image: '/images/services/ContentCreation.jpg',
    icon: (
      <svg
        className="w-12 h-12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    title: 'Digital Marketing',
    description:
      'Data-driven strategies to grow your online presence. SEO, PPC, email marketing, and conversion optimization.',
    color: 'bg-card-purple/40',
    image: '/images/services/DigitalMarketing.jpg',
    icon: (
      <svg
        className="w-12 h-12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
]

interface ServiceCardProps {
  service: (typeof services)[0]
  isMobile: boolean
}

function ServiceCard({ service, isMobile }: ServiceCardProps) {
  return (
    <div
      className={cn(
        'service-card group [perspective:1000px]',
        isMobile
          ? 'w-full h-[400px]'
          : 'shrink-0 w-[400px] h-[500px] will-change-transform'
      )}
    >
      {/* Card inner container - this rotates on hover */}
      <div
        className={cn(
          'relative w-full h-full transition-transform duration-700 ease-out',
          '[transform-style:preserve-3d]',
          'group-hover:[transform:rotateY(180deg)]'
        )}
      >
        {/* Front Face */}
        <div
          className={cn(
            'absolute inset-0 rounded-3xl overflow-hidden',
            '[backface-visibility:hidden]',
            'flex flex-col items-center justify-center p-8',
            service.color
          )}
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${service.image})` }}
            aria-hidden="true"
          />
          {/* Overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/30 to-transparent" />

          {/* Front content - centered */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="text-white mb-4 drop-shadow-lg">
              {service.icon}
            </span>
            <h3 className="text-2xl font-semibold text-white drop-shadow-lg">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Back Face */}
        <div
          className={cn(
            'absolute inset-0 rounded-3xl overflow-hidden',
            '[backface-visibility:hidden]',
            '[transform:rotateY(180deg)]',
            'flex flex-col items-center justify-center p-8',
            'bg-charcoal'
          )}
        >
          {/* Back content */}
          <div className="flex flex-col items-center text-center">
            <span className="text-mint mb-4">
              {service.icon}
            </span>
            <h3 className="text-xl font-semibold text-white mb-4">
              {service.title}
            </h3>
            <p className="text-white/80 text-base leading-relaxed mb-6 max-w-[300px]">
              {service.description}
            </p>
            <button className="px-6 py-3 bg-mint text-charcoal rounded-full text-sm font-medium hover:bg-mint-bright transition-colors group/btn">
              Learn More
              <span className="inline-block ml-2 group-hover/btn:translate-x-1 transition-transform">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const containerRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    setMounted(true)
  }, [])

  useLayoutEffect(() => {
    // Skip if not mounted or on mobile
    if (!mounted || isMobile || !trackRef.current || !containerRef.current)
      return

    const totalWidth = trackRef.current.scrollWidth - window.innerWidth

    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.services-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      })

      // Horizontal scroll
      const scrollTween = gsap.to(trackRef.current, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Animate cards as they come into view
      const cards = gsap.utils.toArray<HTMLElement>('.service-card')
      cards.forEach((card) => {
        gsap.from(card, {
          opacity: 0.5,
          scale: 0.95,
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTween,
            start: 'left 90%',
            end: 'left 50%',
            scrub: true,
          },
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [mounted, isMobile])

  // Mobile: Simple vertical animation
  useLayoutEffect(() => {
    if (!mounted || !isMobile || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.services-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      })

      gsap.from('.service-card', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.15,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [mounted, isMobile])

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <section className="relative bg-bone overflow-hidden py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 md:mb-0 md:absolute md:top-12 md:left-12 md:z-10">
            <p className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-2">
              What We Do
            </p>
            <h2 className="text-heading text-charcoal">Our Services</h2>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={containerRef}
      className="relative bg-bone overflow-hidden"
    >
      {/* Section Header */}
      <div
        className={cn(
          'services-header',
          isMobile
            ? 'px-6 pt-20 pb-8'
            : 'absolute top-12 left-12 z-10'
        )}
      >
        <p className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-2">
          What We Do
        </p>
        <h2 className="text-heading text-charcoal">Our Services</h2>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className={cn(
          isMobile
            ? 'flex flex-col gap-6 px-6 pb-12'
            : 'flex items-center gap-8 px-12 py-24 min-h-screen gpu-accelerated'
        )}
      >
        {/* Spacer for header visibility (desktop only) */}
        {!isMobile && <div className="shrink-0 w-[30vw]" />}

        {services.map((service) => (
          <ServiceCard key={service.title} service={service} isMobile={isMobile} />
        ))}

        {/* End spacer (desktop only) */}
        {!isMobile && <div className="shrink-0 w-[20vw]" />}
      </div>
    </section>
  )
}
