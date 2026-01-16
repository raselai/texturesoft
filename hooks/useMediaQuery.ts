'use client'

import { useState, useEffect } from 'react'

/**
 * Hook to detect media query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    setMatches(media.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)
    media.addEventListener('change', listener)

    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}

/**
 * Check if the device is mobile (< 768px)
 */
export const useIsMobile = () => useMediaQuery('(max-width: 767px)')

/**
 * Check if the device is tablet (768px - 1024px)
 */
export const useIsTablet = () => useMediaQuery('(min-width: 768px) and (max-width: 1023px)')

/**
 * Check if the device is desktop (>= 1024px)
 */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)')

/**
 * Check if the user prefers reduced motion
 */
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
