'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticWrapper from '@/components/ui/MagneticWrapper'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Animate in elements
      gsap.from('.cta-content > *', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
      })

      // Floating shapes animation
      gsap.to('.floating-shape-1', {
        y: -20,
        rotation: 5,
        duration: 4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to('.floating-shape-2', {
        y: 15,
        rotation: -5,
        duration: 3.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to('.floating-shape-3', {
        y: -25,
        rotation: 8,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative bg-charcoal py-24 md:py-32 overflow-hidden"
    >
      {/* Floating Shapes */}
      <div className="floating-shape-1 absolute top-10 left-[10%] w-20 h-20 rounded-full bg-mint/20 blur-2xl" />
      <div className="floating-shape-2 absolute bottom-20 right-[15%] w-32 h-32 rounded-full bg-lavender/20 blur-3xl" />
      <div className="floating-shape-3 absolute top-1/2 left-[5%] w-24 h-24 rounded-full bg-cyan/15 blur-2xl" />

      <div className="cta-content relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-mint-bright animate-pulse" />
          <span className="text-sm font-medium text-white/80">
            Ready to start?
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-heading text-white mb-6">
          Let&apos;s build something{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint via-cyan to-lavender">
            extraordinary
          </span>
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">
          Whether you&apos;re launching a startup or scaling an enterprise, we&apos;re
          here to turn your vision into reality. Let&apos;s talk.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <MagneticWrapper>
            <button className="px-8 py-4 bg-white text-charcoal rounded-full font-medium hover:bg-white/90 transition-colors">
              Schedule a Call
            </button>
          </MagneticWrapper>
          <MagneticWrapper>
            <button className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              hello@texture.software
            </button>
          </MagneticWrapper>
        </div>

        {/* Response Time */}
        <p className="text-sm text-white/40 mt-8">
          We typically respond within 24 hours
        </p>
      </div>
    </section>
  )
}
