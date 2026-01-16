'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface PreloaderProps {
  onComplete?: () => void
  duration?: number
}

export default function Preloader({ onComplete, duration = 800 }: PreloaderProps) {
  const [isAnimating, setIsAnimating] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsAnimating(false)
      onComplete?.()
    }, duration)

    const hideTimer = setTimeout(() => {
      setIsVisible(false)
    }, duration + 300)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(hideTimer)
    }
  }, [duration, onComplete])

  if (!isVisible) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center bg-bone transition-opacity duration-300',
        !isAnimating && 'opacity-0 pointer-events-none'
      )}
    >
      <div className="relative w-24 h-24">
        {/* First semi-circle - starts at 0°, rotates clockwise */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin-clockwise"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: 'rotate(0deg)' }}
        >
          <path
            d="M 25 5 A 20 20 0 0 1 25 45"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Second semi-circle - starts at 180° offset, rotates counter-clockwise */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin-counter-offset"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 25 5 A 20 20 0 0 1 25 45"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  )
}
