'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface IntroCurtainProps {
  onComplete?: () => void
}

export default function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const smartRef = useRef<HTMLSpanElement>(null)
  const outlineRef = useRef<HTMLSpanElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const [swapText, setSwapText] = useState('Smart Execution')

  useLayoutEffect(() => {
    if (
      !containerRef.current
      || !smartRef.current
      || !outlineRef.current
      || !fillRef.current
    ) return
    const simpleSwapTimer = window.setTimeout(() => {
      setSwapText('Texture!')
    }, 2200)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.()
        },
      })

      gsap.set(containerRef.current, { autoAlpha: 0, yPercent: 0 })
      gsap.set(outlineRef.current, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(fillRef.current, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(smartRef.current, { autoAlpha: 1, scale: 1 })

      tl.to(containerRef.current, {
        autoAlpha: 1,
        duration: 0.3,
        ease: 'power2.out',
      })
        .to(outlineRef.current, {
          scaleX: 1,
          duration: 0.6,
          ease: 'power3.out',
        }, '+=0.2')
        .to(fillRef.current, {
          scaleX: 1,
          duration: 0.4,
          ease: 'power2.inOut',
        })
        .to(smartRef.current, {
          scale: 1.12,
          duration: 0.2,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
        })
        .to(containerRef.current, {
          yPercent: -110,
          duration: 0.5,
          ease: 'expo.inOut',
        })
    }, containerRef)

    return () => {
      window.clearTimeout(simpleSwapTimer)
      ctx.revert()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-bone"
    >
      <div className="px-6 text-center">
        <h2 className="text-heading text-charcoal">
          <span className="block">Big Outcomes are Built with</span>
          <span className="block">
            <span className="relative inline-block align-baseline">
              <span
                ref={outlineRef}
                className="absolute inset-0 rounded-md border-2 border-[#4FFFB0]"
                style={{ transform: 'scaleX(0)' }}
                aria-hidden="true"
              />
              <span
                ref={fillRef}
                className="absolute inset-0 -z-10 rounded-md bg-[#4FFFB0]"
                style={{ transform: 'scaleX(0)' }}
                aria-hidden="true"
              />
              <span ref={smartRef} className="relative z-10 px-2">
                {swapText}
              </span>
            </span>
          </span>
        </h2>
      </div>
    </div>
  )
}
