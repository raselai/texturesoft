'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We dive deep into your business, audience, and goals. Understanding your vision is the foundation of everything we build.',
    color: 'bg-mint/20',
  },
  {
    number: '02',
    title: 'Strategy',
    description:
      'We craft a tailored digital strategy that aligns with your objectives. Every decision is backed by data and industry insights.',
    color: 'bg-lavender/20',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Our designers create stunning visuals that captivate your audience. User experience is at the heart of every pixel.',
    color: 'bg-cyan/20',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Clean, efficient code brings your project to life. We build for performance, scalability, and maintainability.',
    color: 'bg-card-yellow/30',
  },
  {
    number: '05',
    title: 'Launch & Grow',
    description:
      'We don\'t just launch and leave. Continuous optimization and support ensure your digital presence keeps growing.',
    color: 'bg-card-purple/30',
  },
]

export default function Process() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.process-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      })

      // Steps stagger animation
      const steps = gsap.utils.toArray<HTMLElement>('.process-step')
      steps.forEach((step, index) => {
        gsap.from(step, {
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
          },
        })

        // Animate the progress line
        const line = step.querySelector('.progress-line')
        if (line) {
          gsap.from(line, {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 70%',
            },
          })
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative bg-bone py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="process-header text-center mb-16 md:mb-24">
          <p className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-4">
            How We Work
          </p>
          <h2 className="text-heading text-charcoal mb-6">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-cyan">
              proven process
            </span>
          </h2>
          <p className="text-lg text-charcoal/60 max-w-2xl mx-auto">
            A structured approach that delivers consistent results. Every project
            follows our battle-tested methodology.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Center Line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-charcoal/10 -translate-x-1/2" />

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={cn(
                  'process-step relative md:grid md:grid-cols-2 md:gap-8 md:items-center',
                  index !== steps.length - 1 && 'md:pb-24'
                )}
              >
                {/* Step Content */}
                <div
                  className={cn(
                    'relative',
                    index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:order-2 md:pl-16'
                  )}
                >
                  <div
                    className={cn(
                      'inline-block px-4 py-2 rounded-full mb-4',
                      step.color
                    )}
                  >
                    <span className="text-sm font-bold text-charcoal">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-charcoal mb-4">
                    {step.title}
                  </h3>
                  <p className="text-charcoal/60 text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Center Dot (desktop) */}
                <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2">
                  <div
                    className={cn(
                      'w-4 h-4 rounded-full border-4 border-bone',
                      step.color.replace('/20', '').replace('/30', '')
                    )}
                    style={{ backgroundColor: 'currentColor' }}
                  />
                  {/* Progress Line */}
                  {index !== steps.length - 1 && (
                    <div className="progress-line absolute left-1/2 top-4 w-px h-24 bg-charcoal/20 -translate-x-1/2" />
                  )}
                </div>

                {/* Empty column for grid layout */}
                <div className={cn('hidden md:block', index % 2 === 0 ? 'md:order-2' : '')} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
