'use client'

import { useEffect, useRef, useState } from 'react'
import Navigation from '@/components/layout/Navigation'
import Hero from '@/components/sections/Hero'
import FeatureScatter from '@/components/sections/FeatureScatter'
import Services from '@/components/sections/Services'
import Work from '@/components/sections/Work'
import Process from '@/components/sections/Process'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/layout/Footer'
import Preloader from '@/components/ui/Preloader'
import IntroCurtain from '@/components/ui/IntroCurtain'
import { cn } from '@/lib/utils'

export default function HomeContent() {
  const [hasMounted, setHasMounted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showIntro, setShowIntro] = useState(false)
  const hasDispatchedHeroReveal = useRef(false)
  const isContentVisible = !isLoading && !showIntro

  useEffect(() => {
    setHasMounted(true)
  }, [])

  useEffect(() => {
    if (!showIntro) return
    const fallbackTimer = setTimeout(() => {
      setShowIntro(false)
    }, 2500)
    const handleIntroExit = () => {
      setShowIntro(false)
    }
    window.addEventListener('intro-exit', handleIntroExit)
    return () => {
      clearTimeout(fallbackTimer)
      window.removeEventListener('intro-exit', handleIntroExit)
    }
  }, [showIntro])

  useEffect(() => {
    if (!isContentVisible || hasDispatchedHeroReveal.current) return
    hasDispatchedHeroReveal.current = true
    window.dispatchEvent(new Event('hero-reveal'))
  }, [isContentVisible])

  return (
    <>
      {/* Preloader */}
      {hasMounted && isLoading && (
        <Preloader
          duration={800}
          onComplete={() => {
            setIsLoading(false)
            setShowIntro(true)
          }}
        />
      )}

      {hasMounted && showIntro && (
        <IntroCurtain
          onComplete={() => {
            setShowIntro(false)
          }}
        />
      )}

      {/* Main Content - hidden until preloader completes */}
      <div
        className={cn(
          'transition-opacity duration-700',
          isContentVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <Navigation />
        <main>
          <Hero />
          <Services />
          <FeatureScatter />
          <Work />
          <Process />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
