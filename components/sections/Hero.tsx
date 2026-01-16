'use client'

import { useLayoutEffect, useRef, useEffect } from 'react'
import gsap from 'gsap'
import Image from 'next/image'

export default function Hero() {
  const contentRef = useRef<HTMLElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  // Intro animation
  useLayoutEffect(() => {
    if (!contentRef.current) return

    const ctx = gsap.context(() => {
      let hasPlayed = false
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: true })

      gsap.set(contentRef.current, { autoAlpha: 0, y: 80 })

      tl.to(contentRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
      })
        .from('.hero-line', {
          opacity: 0,
          y: 80,
          duration: 1.2,
          stagger: 0.16,
        }, '-=0.3')
        .from('.hero-card-1', {
          opacity: 0,
          x: -200,
          y: -120,
          duration: 1.8,
        }, '<')
        .from('.hero-card-2', {
          opacity: 0,
          x: 200,
          y: -120,
          duration: 1.8,
        }, '<')
        .from('.hero-body-line', {
          opacity: 0,
          y: 60,
          duration: 0.9,
          stagger: 0.16,
        }, '-=0.6')
        .from('.scroll-indicator', {
          opacity: 0,
          y: -10,
          duration: 0.8,
        }, '-=0.5')

      const playHero = () => {
        if (hasPlayed) return
        hasPlayed = true
        tl.play(0)
      }

      const fallbackTimer = window.setTimeout(playHero, 10000)
      window.addEventListener('hero-reveal', playHero)

      return () => {
        window.clearTimeout(fallbackTimer)
        window.removeEventListener('hero-reveal', playHero)
      }
    }, contentRef)

    return () => ctx.revert()
  }, [])

  // Custom cursor
  useEffect(() => {
    if (!cursorRef.current) return

    let rafId = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const lerp = (start: number, end: number, amt: number) => {
      return (1 - amt) * start + amt * end
    }

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    const animate = () => {
      currentX = lerp(currentX, targetX, 0.12)
      currentY = lerp(currentY, targetY, 0.12)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }
      rafId = window.requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[60] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-lg shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm">
          *
        </div>
      </div>

      {/* Hero Content - scrolls over the fixed background defined in layout.tsx */}
      <section
        ref={contentRef}
        className="relative z-10 min-h-screen cursor-none"
      >
        <div className="flex w-full flex-col items-center gap-10 px-6 pb-24 pt-24">
          <div className="w-full max-w-6xl text-center">
            <h1 className="text-display text-charcoal mt-6">
              <span className="hero-line block">We craft digital</span>
              <span className="hero-line block">
                experiences that{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-cyan">
                  convert
                </span>
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto">
              <span className="hero-body-line block">
                From stunning websites to AI-powered solutions,
              </span>
              <span className="hero-body-line block">
                we transform your vision into digital reality.
              </span>
              <span className="hero-body-line block">
                Your success is our code.
              </span>
            </p>
          </div>

          <div className="grid w-full max-w-6xl grid-cols-2 gap-4 md:flex md:flex-row md:items-start md:justify-between md:gap-10">
            <article className="hero-card hero-card-1 w-full max-w-none h-[220px] md:max-w-[500px] md:w-[500px] md:h-[500px] rounded-3xl bg-gradient-to-br from-mint/40 via-white to-cyan/40 p-4 md:p-8 shadow-[0_30px_80px_rgba(17,17,17,0.12)]">
              <div className="flex h-full flex-col justify-between gap-8">
                <div>
                  <h2 className="text-heading text-charcoal text-2xl md:text-heading">Advance</h2>
                </div>
                <div className="relative h-32 md:h-80 w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/Card images/Card-1.png"
                    alt="Analytics visualization"
                    fill
                    className="object-contain object-center scale-110 md:scale-110"
                    priority
                  />
                </div>
              </div>
            </article>

            <article className="hero-card hero-card-2 relative w-full max-w-none h-[220px] md:max-w-[500px] md:w-[500px] md:h-[500px] rounded-3xl bg-gradient-to-br from-orange-200/80 via-amber-100 to-rose-200/70 p-4 md:p-8 shadow-[0_30px_80px_rgba(17,17,17,0.12)] overflow-visible">
              <div className="relative h-full">
                <div>
                  <h2 className="text-heading text-charcoal text-2xl md:text-heading">Work</h2>
                </div>
                <div className="relative h-32 md:h-[120%] w-full overflow-hidden md:overflow-visible rounded-2xl">
                  <div className="hero-card-image absolute inset-0 -top-[4%] md:-top-[10%]">
                    <Image
                      src="/images/Card images/Card-2.png"
                      alt="Adroom feature"
                      fill
                      className="object-contain md:object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-charcoal/20 flex justify-center pt-2">
            <div className="w-1 h-2 bg-charcoal/40 rounded-full animate-bounce" />
          </div>
        </div>
      </section>
    </>
  )
}
