'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      'Texture transformed our online presence completely. Our conversion rate increased by 340% within the first quarter.',
    author: 'Sarah Chen',
    role: 'CEO, TechFlow',
    avatar: 'SC',
  },
  {
    quote:
      "The team's attention to detail and creative solutions exceeded our expectations. They're true partners in our success.",
    author: 'Marcus Johnson',
    role: 'Founder, GrowthLab',
    avatar: 'MJ',
  },
  {
    quote:
      'Working with Texture felt like having an in-house team that truly understood our vision. Exceptional work.',
    author: 'Emily Rodriguez',
    role: 'CMO, ScaleUp',
    avatar: 'ER',
  },
  {
    quote:
      'From concept to launch, the process was seamless. Our app now has over 500K downloads.',
    author: 'David Kim',
    role: 'Product Lead, AppVenture',
    avatar: 'DK',
  },
]

export default function Testimonials() {
  const containerRef = useRef<HTMLElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.testimonials-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      })

      // Marquee animation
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
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative bg-bone-warm py-24 md:py-32 overflow-hidden"
    >
      {/* Header */}
      <div className="testimonials-header text-center mb-16 md:mb-20 px-6">
        <p className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-4">
          Testimonials
        </p>
        <h2 className="text-heading text-charcoal mb-6">
          What our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-cyan">
            clients say
          </span>
        </h2>
      </div>

      {/* Marquee */}
      <div ref={marqueeRef} className="relative overflow-hidden">
        <div className="marquee-content flex gap-6 w-fit">
          {/* Double the testimonials for seamless loop */}
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={`${testimonial.author}-${index}`}
              className="flex-shrink-0 w-[400px] md:w-[500px] bg-white rounded-3xl p-8 shadow-sm"
            >
              <div className="flex items-start gap-4 mb-6">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-mint to-cyan flex items-center justify-center shrink-0">
                  <span className="text-charcoal font-semibold text-sm">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-charcoal">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-charcoal/80 text-lg leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </p>
            </div>
          ))}
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bone-warm to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bone-warm to-transparent pointer-events-none z-10" />
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 mt-16 md:mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '150+', label: 'Projects Delivered' },
            { value: '98%', label: 'Client Satisfaction' },
            { value: '50+', label: 'Team Members' },
            { value: '10+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl md:text-4xl font-bold text-charcoal mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-charcoal/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
