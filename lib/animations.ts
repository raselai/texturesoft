'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugins (only on client)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Default animation config
export const defaultEase = 'expo.out'
export const defaultDuration = 1.2

// Animation presets
export const animations = {
  fadeInUp: {
    from: { opacity: 0, y: 60 },
    to: { opacity: 1, y: 0, duration: 1, ease: defaultEase },
  },
  fadeInDown: {
    from: { opacity: 0, y: -60 },
    to: { opacity: 1, y: 0, duration: 1, ease: defaultEase },
  },
  fadeInLeft: {
    from: { opacity: 0, x: -60 },
    to: { opacity: 1, x: 0, duration: 1, ease: defaultEase },
  },
  fadeInRight: {
    from: { opacity: 0, x: 60 },
    to: { opacity: 1, x: 0, duration: 1, ease: defaultEase },
  },
  scaleIn: {
    from: { opacity: 0, scale: 0.9 },
    to: { opacity: 1, scale: 1, duration: 0.8, ease: defaultEase },
  },
  reveal: {
    from: { yPercent: 100 },
    to: { yPercent: 0, duration: 1.2, ease: 'expo.out' },
  },
}

/**
 * Animate element(s) with fade up effect
 */
export const fadeInUp = (target: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1, ease: defaultEase, delay }
  )
}

/**
 * Staggered fade in up animation for multiple elements
 */
export const staggerFadeInUp = (targets: gsap.TweenTarget, stagger = 0.1) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, ease: defaultEase, stagger }
  )
}

/**
 * Text reveal animation (from bottom)
 */
export const textReveal = (target: gsap.TweenTarget) => {
  return gsap.fromTo(
    target,
    { yPercent: 100 },
    { yPercent: 0, duration: 1.2, ease: 'expo.out' }
  )
}

/**
 * Create horizontal scroll animation for a section
 */
export const createHorizontalScroll = (
  container: HTMLElement,
  track: HTMLElement
) => {
  const totalWidth = track.scrollWidth - window.innerWidth

  return gsap.to(track, {
    x: -totalWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: () => `+=${totalWidth}`,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  })
}

/**
 * Parallax effect for images
 */
export const createParallax = (
  trigger: HTMLElement,
  target: HTMLElement,
  amount = 20
) => {
  return gsap.to(target, {
    yPercent: -amount,
    ease: 'none',
    scrollTrigger: {
      trigger,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

/**
 * ScrollTrigger defaults
 */
export const scrollTriggerDefaults = {
  start: 'top 80%',
  toggleActions: 'play none none reverse',
}
