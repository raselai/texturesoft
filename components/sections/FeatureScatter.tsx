'use client'

import { useRef, useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    id: 1,
    title: 'Brand 1',
    description: '',
    logo: '/images/Brands/Brand1.png',
    position: { top: '2%', left: '12%' },
    rotate: -8,
    parallaxSpeed: -36,
    variant: 'dark' as const,
  },
  {
    id: 2,
    title: 'Brand 2',
    description: '',
    logo: '/images/Brands/Brand2.png',
    position: { top: '3%', right: '8%' },
    rotate: 4,
    parallaxSpeed: -108,
    variant: 'light' as const,
  },
  {
    id: 3,
    title: 'Brand 3',
    description: '',
    logo: '/images/Brands/Brand3.png',
    position: { top: '10%', left: '6%' },
    rotate: -4,
    parallaxSpeed: -60,
    variant: 'accent' as const,
  },
  {
    id: 4,
    title: 'Brand 4',
    description: '',
    logo: '/images/Brands/Brand4.png',
    position: { top: '12%', left: '40%' },
    rotate: -2,
    parallaxSpeed: -72,
    variant: 'accent' as const,
  },
  {
    id: 5,
    title: 'Brand 5',
    description: '',
    logo: '/images/Brands/Brand5.png',
    position: { top: '16%', right: '10%' },
    rotate: 2,
    parallaxSpeed: -84,
    variant: 'light' as const,
  },
  {
    id: 6,
    title: 'Brand 6',
    description: '',
    logo: '/images/Brands/Brand6.png',
    position: { top: '22%', left: '18%' },
    rotate: 6,
    parallaxSpeed: -96,
    variant: 'dark' as const,
  },
  {
    id: 7,
    title: 'Brand 7',
    description: '',
    logo: '/images/Brands/Brand7.png',
    position: { top: '26%', right: '20%' },
    rotate: -5,
    parallaxSpeed: -48,
    variant: 'light' as const,
  },
  {
    id: 8,
    title: 'Brand 8',
    description: '',
    logo: '/images/Brands/Brand8.png',
    position: { top: '32%', left: '48%' },
    rotate: 1,
    parallaxSpeed: -120,
    variant: 'accent' as const,
  },
]

type FeatureVariant = 'dark' | 'light' | 'accent'

interface FeatureCardProps {
  feature: {
    id: number
    title: string
    description: string
    logo: string
    position: {
      top: string
      left?: string
      right?: string
    }
    rotate: number
    parallaxSpeed: number
    variant: FeatureVariant
  }
  isMobile: boolean
}

function FeatureCard({ feature, isMobile }: FeatureCardProps) {
  const variantClasses: Record<FeatureVariant, string> = {
    dark: 'bg-[#1A1A1A] text-white hover:bg-[#00FFA3] hover:text-[#111111]',
    light: 'bg-[#F5F5F0] text-[#111111] border border-[#E5E5E5] hover:bg-[#111111] hover:text-white hover:border-[#111111]',
    accent: 'bg-gradient-to-br from-mint/20 to-cyan/20 text-[#111111] border border-mint/30 hover:from-[#111111] hover:to-[#1A1A1A] hover:text-white hover:border-transparent',
  }

  const positionStyle = isMobile
    ? {}
    : {
        position: 'absolute' as const,
        ...feature.position,
        transform: `rotate(${feature.rotate}deg)`,
      }

  return (
    <div
      className={cn(
        'scatter-card group rounded-2xl p-6 flex items-center justify-center shadow-xl cursor-pointer transition-all duration-300 ease-out bg-center bg-no-repeat',
        variantClasses[feature.variant],
        isMobile
          ? 'w-full min-h-[140px] p-4 shadow-lg'
          : 'w-[220px] md:w-[260px] min-h-[180px] md:min-h-[210px] will-change-transform'
      )}
      style={{
        ...positionStyle,
        backgroundImage: `url(${feature.logo})`,
        backgroundSize: isMobile ? '62% auto' : '72% auto',
      }}
      data-speed={feature.parallaxSpeed}
      aria-label={feature.title}
    >
      <span className="sr-only">{feature.title}</span>
    </div>
  )
}

export default function FeatureScatter() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const cardsContainerRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const isMobile = useIsMobile()
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Desktop: Horizontal scroll for text + parallax for cards
  useLayoutEffect(() => {
    if (!mounted || !sectionRef.current || !textRef.current) return

    // Kill previous ScrollTrigger if exists
    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.kill()
      scrollTriggerRef.current = null
    }

    // Skip animations on mobile
    if (isMobile) return

    const section = sectionRef.current
    const text = textRef.current
    const cardsContainer = cardsContainerRef.current

    const ctx = gsap.context(() => {
      // Horizontal scroll for the large text - starts off-screen right, moves left
      const tween = gsap.fromTo(text,
        {
          x: '100vw',  // Start off-screen to the right
        },
        {
          x: '-100vw',  // End off-screen to the left
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=30%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            pinSpacing: true,
          },
        }
      )

      scrollTriggerRef.current = tween.scrollTrigger as ScrollTrigger

      // Parallax for cards
      if (cardsContainer) {
        const cards = cardsContainer.querySelectorAll('.scatter-card')
        cards.forEach((card) => {
          const speed = parseFloat((card as HTMLElement).dataset.speed || '-50')

          gsap.to(card, {
            y: `${speed}%`,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '+=30%',
              scrub: 1,
            },
          })
        })
      }
    }, section)

    return () => {
      ctx.revert()
      scrollTriggerRef.current = null
    }
  }, [mounted, isMobile])

  // Mobile: simple fade-in + marquee animation
  useLayoutEffect(() => {
    if (!mounted || !isMobile || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.scatter-mobile-text', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      gsap.from('.feature-marquee-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        },
      })

      if (marqueeRef.current) {
        const marqueeContent = marqueeRef.current.querySelector('.marquee-content')
        if (marqueeContent) {
          gsap.to(marqueeContent, {
            xPercent: -50,
            ease: 'none',
            duration: 30,
            repeat: -1,
          })
        }
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [mounted, isMobile])

  // Prevent hydration mismatch - render same structure always
  if (!mounted) {
    return (
      <section className="relative h-screen bg-bone overflow-hidden">
        <div className="absolute inset-0 flex items-start pointer-events-none z-0 pt-[6vh]">
          <h2 className="text-[12vw] text-center font-semibold text-charcoal tracking-tight leading-none whitespace-nowrap translate-x-[100vw]">
            <span className="block">Powering Business Performance</span>
            <span className="block">for the Brands</span>
          </h2>
        </div>
      </section>
    )
  }

  // Mobile layout
  if (isMobile) {
    return (
      <section
        ref={sectionRef}
        className="relative bg-bone overflow-hidden py-14 px-5"
      >
        <h2 className="scatter-mobile-text text-[9.5vw] font-semibold text-charcoal tracking-tight leading-tight text-center mb-10">
          <span className="block">Powering Business Performance</span>
          <span className="block">for the Brands</span>
        </h2>
        <div ref={marqueeRef} className="relative overflow-hidden">
          <div className="marquee-content flex gap-4 w-fit">
            {features.concat(features).map((feature, index) => (
              <div
                key={`${feature.id}-${index}`}
                className="feature-marquee-card flex-shrink-0 w-[240px] bg-white rounded-3xl p-5 shadow-sm"
                aria-label={feature.title}
              >
                <div
                  className="h-24 w-full rounded-2xl bg-bone-warm bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${feature.logo})`,
                    backgroundSize: '70% auto',
                  }}
                />
                <span className="sr-only">{feature.title}</span>
              </div>
            ))}
          </div>

          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bone to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bone to-transparent pointer-events-none z-10" />
        </div>
      </section>
    )
  }

  // Desktop layout
  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-bone overflow-hidden -mb-[30vh]"
    >
      {/* Background Text Layer - Horizontal Scroll */}
      <div className="absolute inset-0 flex items-start pointer-events-none z-0 pt-[6vh]">
        <h2
          ref={textRef}
          className="text-[12vw] text-center font-semibold text-charcoal tracking-tight leading-none whitespace-nowrap will-change-transform"
        >
          <span className="block">Powering Business Performance</span>
          <span className="block">for the Brands</span>
        </h2>
      </div>

      {/* Feature Cards Layer */}
      <div
        ref={cardsContainerRef}
        className="relative z-10 w-full h-full"
      >
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            isMobile={false}
          />
        ))}
      </div>
    </section>
  )
}
