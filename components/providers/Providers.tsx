'use client'

import { ReactNode } from 'react'
import LenisProvider from '@/components/animations/LenisProvider'

interface ProvidersProps {
  children: ReactNode
}

export default function Providers({ children }: ProvidersProps) {
  return <LenisProvider>{children}</LenisProvider>
}
