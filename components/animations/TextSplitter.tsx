'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TextSplitterProps {
  children: string
  className?: string
  type?: 'chars' | 'words' | 'lines'
  animation?: 'fadeUp' | 'reveal' | 'stagger'
  delay?: number
  triggerOnScroll?: boolean
}

export default function TextSplitter({
  children,
  className = '',
  type = 'chars',
  animation = 'fadeUp',
  delay = 0,
  triggerOnScroll = true,
}: TextSplitterProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const elements = containerRef.current.querySelectorAll('.split-item')

    const animations = {
      fadeUp: {
        from: { opacity: 0, y: 40 },
        to: { opacity: 1, y: 0, stagger: 0.02, duration: 0.6, ease: 'expo.out' },
      },
      reveal: {
        from: { yPercent: 100 },
        to: { yPercent: 0, stagger: 0.03, duration: 0.8, ease: 'expo.out' },
      },
      stagger: {
        from: { opacity: 0, x: -20 },
        to: { opacity: 1, x: 0, stagger: 0.05, duration: 0.5, ease: 'power3.out' },
      },
    }

    const { from, to } = animations[animation]

    const ctx = gsap.context(() => {
      if (triggerOnScroll) {
        gsap.fromTo(elements, from, {
          ...to,
          delay,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
      } else {
        gsap.fromTo(elements, from, {
          ...to,
          delay,
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [animation, delay, triggerOnScroll])

  const splitContent = () => {
    if (type === 'chars') {
      return children.split('').map((char, i) => (
        <span
          key={i}
          className="split-item inline-block"
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </span>
      ))
    }
    if (type === 'words') {
      return children.split(' ').map((word, i) => (
        <span key={i} className="split-item inline-block mr-[0.25em]">
          {word}
        </span>
      ))
    }
    return children
  }

  return (
    <div ref={containerRef} className={className}>
      {animation === 'reveal' ? (
        <span className="overflow-hidden inline-block">
          {splitContent()}
        </span>
      ) : (
        splitContent()
      )}
    </div>
  )
}
