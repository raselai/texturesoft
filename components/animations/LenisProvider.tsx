'use client'

import { ReactNode, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface LenisProviderProps {
  children: ReactNode
}

export default function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    // Simple Lenis + ScrollTrigger sync (official pattern from Lenis docs)
    lenis.on('scroll', ScrollTrigger.update)

    // Add Lenis to GSAP ticker for smooth updates
    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafCallback)

    // Disable GSAP's built-in lag smoothing for smoother scroll
    gsap.ticker.lagSmoothing(0)

    // Add lenis class to html element
    document.documentElement.classList.add('lenis')
    document.documentElement.dataset.lenisReady = 'true'
    window.dispatchEvent(new Event('lenis-ready'))

    // Refresh ScrollTrigger after Lenis is ready
    ScrollTrigger.refresh()

    return () => {
      delete document.documentElement.dataset.lenisReady
      gsap.ticker.remove(rafCallback)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      document.documentElement.classList.remove('lenis')
    }
  }, [])

  return <>{children}</>
}
