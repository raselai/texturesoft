# Texture Software — Animated Digital Agency Website

## Project Overview

Build a high-end "scrollytelling" website for **Texture Software**, a digital agency offering web development, app development, content creation, AI solutions, and digital marketing services. The site should feature buttery-smooth animations, horizontal scroll sections, and a premium "Clean Tech" aesthetic inspired by Pixis.

---

## Design System

### Color Palette

#### Backgrounds
```css
--bg-primary: #F9F9F7;        /* Off-white / Bone — primary background */
--bg-secondary: #F5F5F0;      /* Slightly warmer off-white for sections */
--bg-dark: #111111;           /* Dark sections for contrast */
```

#### Aurora Mesh Gradient (Hero Background)
```css
--aurora-mint: #00FFA3;       /* Bright accent — primary energy color */
--aurora-lavender: #C4C4FF;   /* Soft purple — calming secondary */
--aurora-cyan: #6DD5FA;       /* Blue — tech/trust feel */
```

#### UI Colors
```css
--text-primary: #111111;      /* Jet black — never use pure #000000 */
--text-secondary: #4A4A4A;    /* Charcoal for body text */
--text-muted: #717171;        /* Muted text for captions */
--highlight-green: #4FFFB0;   /* High saturation mint for accents */
```

#### Card/Component Colors
```css
--card-yellow: #FDE68A;       /* Pastel yellow */
--card-purple: #E9D5FF;       /* Soft lavender */
--card-dark: #1A1A1A;         /* Matte black cards */
--card-white: #FFFFFF;        /* White cards with subtle shadow */
```

---

### Typography

#### Font Stack
```css
/* Primary Font — Use ONE of these options */

/* Option A: Premium (Recommended) */
font-family: 'Aeonik', sans-serif;
/* OR */
font-family: 'Neue Montreal', sans-serif;

/* Option B: Free Alternative (Google Fonts) */
font-family: 'Plus Jakarta Sans', sans-serif;
/* OR */
font-family: 'Manrope', sans-serif;
```

#### Type Scale
```css
/* Hero Headings */
.hero-heading {
  font-size: clamp(3rem, 8vw, 8rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

/* Section Headings */
.section-heading {
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

/* Subheadings */
.subheading {
  font-size: clamp(1.25rem, 2vw, 1.75rem);
  font-weight: 500;
  line-height: 1.4;
}

/* Body Text — Larger than standard */
.body-text {
  font-size: 1.125rem; /* 18px minimum */
  line-height: 1.7;
  font-weight: 400;
}

/* Navigation */
.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* Labels/Badges */
.label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
```

---

## Tech Stack

### Core Dependencies

```json
{
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "react-dom": "^18.x",
    "typescript": "^5.x",
    
    "gsap": "^3.12.x",
    "@gsap/react": "^2.x",
    
    "lenis": "^1.x",
    
    "tailwindcss": "^3.4.x",
    
    "@react-three/fiber": "^8.x",
    "@react-three/drei": "^9.x",
    "three": "^0.160.x"
  }
}
```

### Stack Breakdown

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 (App Router) | SSR for SEO, fast routing, React Server Components |
| Language | TypeScript (strict mode) | Type safety for animation logic |
| Animation | GSAP + ScrollTrigger | Timeline-based scroll animations |
| Smooth Scroll | Lenis | Momentum-based buttery scrolling |
| Styling | Tailwind CSS | Rapid layout, spacing, responsive design |
| 3D/WebGL | React Three Fiber | Animated mesh gradient background |
| Assets | WebP/AVIF images, inline SVGs | Performance optimization |

---

## Project Structure

```
texture-website/
├── app/
│   ├── layout.tsx              # Root layout with fonts, Lenis provider
│   ├── page.tsx                # Homepage
│   ├── services/
│   │   └── page.tsx
│   ├── work/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx      # Fixed nav with scroll-aware styling
│   │   ├── Footer.tsx
│   │   └── PageTransition.tsx  # GSAP page transitions
│   │
│   ├── sections/
│   │   ├── Hero.tsx            # Aurora gradient + text reveal
│   │   ├── Services.tsx        # Horizontal scroll cards
│   │   ├── Work.tsx            # Project showcase with parallax
│   │   ├── Process.tsx         # Sticky scroll timeline
│   │   ├── Testimonials.tsx    # Marquee testimonials
│   │   └── CTA.tsx             # Final call-to-action
│   │
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── MagneticWrapper.tsx # Magnetic hover effect
│   │   └── TextReveal.tsx      # Animated text component
│   │
│   ├── animations/
│   │   ├── ScrollTriggerProvider.tsx
│   │   ├── LenisProvider.tsx
│   │   ├── TextSplitter.tsx    # Split text for char animations
│   │   └── ParallaxImage.tsx
│   │
│   └── three/
│       ├── AuroraBackground.tsx  # WebGL mesh gradient
│       └── GradientShader.ts     # Custom shader material
│
├── hooks/
│   ├── useGSAP.ts              # GSAP context hook
│   ├── useLenis.ts             # Smooth scroll hook
│   ├── useMediaQuery.ts        # Responsive breakpoints
│   └── useScrollProgress.ts    # Scroll position tracking
│
├── lib/
│   ├── animations.ts           # Reusable GSAP timelines
│   ├── utils.ts                # Helper functions
│   └── constants.ts            # Animation durations, easings
│
├── styles/
│   ├── globals.css             # Base styles, CSS variables
│   └── animations.css          # Keyframe animations
│
├── public/
│   ├── fonts/                  # Self-hosted fonts
│   ├── images/                 # WebP/AVIF assets
│   └── icons/                  # Inline SVG source files
│
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## Implementation Guide

### Phase 1: Project Setup

#### 1.1 Initialize Next.js Project
```bash
npx create-next-app@latest texture-website --typescript --tailwind --eslint --app --src-dir=false
cd texture-website
```

#### 1.2 Install Dependencies
```bash
# Animation
npm install gsap @gsap/react lenis

# 3D (for aurora background)
npm install three @react-three/fiber @react-three/drei

# Utilities
npm install clsx tailwind-merge
```

#### 1.3 Configure Tailwind
```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bone: '#F9F9F7',
        charcoal: '#111111',
        mint: '#00FFA3',
        'mint-bright': '#4FFFB0',
        lavender: '#C4C4FF',
        cyan: '#6DD5FA',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(3rem, 8vw, 8rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
    },
  },
  plugins: [],
}
export default config
```

#### 1.4 Global Styles Setup
```css
/* styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Colors */
  --bg-primary: #F9F9F7;
  --bg-secondary: #F5F5F0;
  --text-primary: #111111;
  --text-secondary: #4A4A4A;
  --accent-mint: #00FFA3;
  --accent-lavender: #C4C4FF;
  --accent-cyan: #6DD5FA;
  
  /* Animation Easings */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);
}

html {
  background-color: var(--bg-primary);
}

/* Lenis smooth scroll */
html.lenis, html.lenis body {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

/* Selection */
::selection {
  background-color: var(--accent-mint);
  color: var(--text-primary);
}
```

---

### Phase 2: Core Animation Infrastructure

#### 2.1 Lenis Provider
```typescript
// components/animations/LenisProvider.tsx
'use client'

import { ReactNode, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LenisProvider({ children }: { children: ReactNode }) {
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

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  return <>{children}</>
}
```

#### 2.2 GSAP Configuration
```typescript
// lib/animations.ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { TextPlugin } from 'gsap/TextPlugin'

// Register plugins once
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Flip, TextPlugin)
}

// Default animation config
export const defaultEase = 'expo.out'
export const defaultDuration = 1.2

// Reusable timeline presets
export const fadeInUp = (target: gsap.TweenTarget, delay = 0) => {
  return gsap.fromTo(
    target,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1, ease: defaultEase, delay }
  )
}

export const staggerFadeInUp = (targets: gsap.TweenTarget, stagger = 0.1) => {
  return gsap.fromTo(
    targets,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, ease: defaultEase, stagger }
  )
}

export const textReveal = (target: gsap.TweenTarget) => {
  return gsap.fromTo(
    target,
    { yPercent: 100 },
    { yPercent: 0, duration: 1.2, ease: 'expo.out' }
  )
}

// Horizontal scroll section creator
export const createHorizontalScroll = (
  container: HTMLElement,
  panels: HTMLElement[]
) => {
  const totalWidth = panels.reduce((acc, panel) => acc + panel.offsetWidth, 0)
  
  return gsap.to(panels, {
    x: () => -(totalWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      end: () => `+=${totalWidth}`,
      invalidateOnRefresh: true,
    },
  })
}
```

#### 2.3 Text Splitter Component
```typescript
// components/animations/TextSplitter.tsx
'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface TextSplitterProps {
  children: string
  className?: string
  type?: 'chars' | 'words' | 'lines'
  animation?: 'fadeUp' | 'reveal' | 'stagger'
  delay?: number
}

export default function TextSplitter({
  children,
  className = '',
  type = 'chars',
  animation = 'fadeUp',
  delay = 0,
}: TextSplitterProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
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

    gsap.fromTo(elements, from, {
      ...to,
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [animation, delay])

  const splitContent = () => {
    if (type === 'chars') {
      return children.split('').map((char, i) => (
        <span key={i} className="split-item inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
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
```

---

### Phase 3: Key Sections Implementation

#### 3.1 Aurora Background (WebGL)
```typescript
// components/three/AuroraBackground.tsx
'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function AuroraMesh() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    // Colors
    vec3 colorA = vec3(0.0, 1.0, 0.64);   // Mint #00FFA3
    vec3 colorB = vec3(0.77, 0.77, 1.0);  // Lavender #C4C4FF
    vec3 colorC = vec3(0.43, 0.84, 0.98); // Cyan #6DD5FA
    vec3 bgColor = vec3(0.976, 0.976, 0.969); // Bone #F9F9F7

    float noise(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      
      // Animated gradients
      float t = uTime * 0.15;
      
      // Create flowing gradient blobs
      float blob1 = smoothstep(0.4, 0.0, length(uv - vec2(0.3 + sin(t) * 0.2, 0.7 + cos(t * 0.7) * 0.2)));
      float blob2 = smoothstep(0.5, 0.0, length(uv - vec2(0.7 + cos(t * 0.8) * 0.2, 0.3 + sin(t * 0.6) * 0.2)));
      float blob3 = smoothstep(0.35, 0.0, length(uv - vec2(0.5 + sin(t * 0.5) * 0.3, 0.5 + cos(t) * 0.2)));
      
      // Mix colors
      vec3 color = bgColor;
      color = mix(color, colorA, blob1 * 0.4);
      color = mix(color, colorB, blob2 * 0.35);
      color = mix(color, colorC, blob3 * 0.3);
      
      // Subtle noise overlay
      float n = noise(uv * 500.0) * 0.02;
      color += n;
      
      gl_FragColor = vec4(color, 1.0);
    }
  `

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh ref={meshRef} scale={[2, 2, 1]}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        }}
      />
    </mesh>
  )
}

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1] }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <AuroraMesh />
      </Canvas>
    </div>
  )
}
```

#### 3.2 Hero Section
```typescript
// components/sections/Hero.tsx
'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import AuroraBackground from '@/components/three/AuroraBackground'
import TextSplitter from '@/components/animations/TextSplitter'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

    tl.from('.hero-badge', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      delay: 0.3,
    })
    .from('.hero-heading .line', {
      yPercent: 100,
      duration: 1.2,
      stagger: 0.1,
    }, '-=0.4')
    .from('.hero-description', {
      opacity: 0,
      y: 30,
      duration: 1,
    }, '-=0.8')
    .from('.hero-cta', {
      opacity: 0,
      y: 20,
      duration: 0.8,
    }, '-=0.6')
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-charcoal/10 bg-white/50 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-mint-bright animate-pulse" />
          <span className="text-sm font-medium text-charcoal/80">Digital Excellence Studio</span>
        </div>

        {/* Heading */}
        <h1 ref={headingRef} className="hero-heading text-display text-charcoal mb-8">
          <span className="block overflow-hidden">
            <span className="line block">We craft digital</span>
          </span>
          <span className="block overflow-hidden">
            <span className="line block">
              experiences that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-cyan">
                convert
              </span>
            </span>
          </span>
        </h1>

        {/* Description */}
        <p className="hero-description text-lg md:text-xl text-charcoal/70 max-w-2xl mx-auto mb-12">
          From stunning websites to AI-powered solutions, we transform your vision 
          into digital reality. Your success is our code.
        </p>

        {/* CTAs */}
        <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-charcoal text-white rounded-full font-medium hover:bg-charcoal/90 transition-colors">
            Start Your Project
          </button>
          <button className="px-8 py-4 bg-transparent border border-charcoal/20 text-charcoal rounded-full font-medium hover:bg-charcoal/5 transition-colors">
            View Our Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-charcoal/20 flex justify-center pt-2">
          <div className="w-1 h-2 bg-charcoal/40 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
```

#### 3.3 Horizontal Scroll Services Section
```typescript
// components/sections/Services.tsx
'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const services = [
  {
    title: 'Web Development',
    description: 'Custom websites and web applications built with modern frameworks.',
    color: 'bg-mint/20',
    icon: '🌐',
  },
  {
    title: 'App Development',
    description: 'Native and cross-platform mobile applications.',
    color: 'bg-lavender/30',
    icon: '📱',
  },
  {
    title: 'AI Solutions',
    description: 'Intelligent automation and machine learning integration.',
    color: 'bg-cyan/20',
    icon: '🤖',
  },
  {
    title: 'Content Creation',
    description: 'Engaging digital content that tells your brand story.',
    color: 'bg-[#FDE68A]/40',
    icon: '✨',
  },
  {
    title: 'Digital Marketing',
    description: 'Data-driven strategies to grow your online presence.',
    color: 'bg-[#E9D5FF]/40',
    icon: '📈',
  },
]

export default function Services() {
  const containerRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!trackRef.current) return

    const cards = gsap.utils.toArray<HTMLElement>('.service-card')
    const totalWidth = trackRef.current.scrollWidth - window.innerWidth

    gsap.to(trackRef.current, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })

    // Animate cards as they come into view
    cards.forEach((card) => {
      gsap.from(card, {
        opacity: 0.3,
        scale: 0.9,
        scrollTrigger: {
          trigger: card,
          containerAnimation: gsap.getById('horizontal'),
          start: 'left 80%',
          end: 'left 20%',
          scrub: true,
        },
      })
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative bg-bone overflow-hidden">
      {/* Section header */}
      <div className="absolute top-12 left-12 z-10">
        <p className="text-sm font-medium text-charcoal/50 uppercase tracking-wider mb-2">
          What We Do
        </p>
        <h2 className="text-heading text-charcoal">Our Services</h2>
      </div>

      {/* Horizontal track */}
      <div ref={trackRef} className="flex items-center gap-8 px-12 py-32 min-h-screen">
        {/* Spacer for header visibility */}
        <div className="shrink-0 w-[30vw]" />
        
        {services.map((service, index) => (
          <div
            key={service.title}
            className={`service-card shrink-0 w-[400px] h-[500px] rounded-3xl p-8 flex flex-col justify-between ${service.color}`}
          >
            <div>
              <span className="text-5xl mb-6 block">{service.icon}</span>
              <h3 className="text-2xl font-semibold text-charcoal mb-4">
                {service.title}
              </h3>
              <p className="text-charcoal/70 text-lg">
                {service.description}
              </p>
            </div>
            <button className="self-start px-6 py-3 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors">
              Learn More →
            </button>
          </div>
        ))}

        {/* End spacer */}
        <div className="shrink-0 w-[20vw]" />
      </div>
    </section>
  )
}
```

#### 3.4 Navigation with Scroll Awareness
```typescript
// components/layout/Navigation.tsx
'use client'

import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useGSAP(() => {
    // Entrance animation
    gsap.from(navRef.current, {
      yPercent: -100,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      delay: 0.5,
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-lg shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-mint to-cyan flex items-center justify-center">
            <span className="text-charcoal font-bold text-lg">T</span>
          </div>
          <span className="font-semibold text-charcoal text-lg">Texture</span>
        </a>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {['Services', 'Work', 'About', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`/${item.toLowerCase()}`}
                className="nav-link text-charcoal/70 hover:text-charcoal transition-colors"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button className="px-6 py-2.5 bg-charcoal text-white rounded-full text-sm font-medium hover:bg-charcoal/90 transition-colors">
          Get Quote
        </button>
      </div>
    </nav>
  )
}
```

---

### Phase 4: Animation Patterns Reference

#### Scroll-Triggered Fade In
```typescript
useGSAP(() => {
  gsap.from('.fade-element', {
    opacity: 0,
    y: 60,
    duration: 1,
    ease: 'expo.out',
    scrollTrigger: {
      trigger: '.fade-element',
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  })
})
```

#### Parallax Image
```typescript
useGSAP(() => {
  gsap.to('.parallax-image', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax-container',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
})
```

#### Staggered Card Reveal
```typescript
useGSAP(() => {
  gsap.from('.card', {
    opacity: 0,
    y: 100,
    duration: 0.8,
    ease: 'expo.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.cards-container',
      start: 'top 70%',
    },
  })
})
```

#### Text Swap Animation
```typescript
useGSAP(() => {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 })
  
  const words = ['Websites', 'Apps', 'AI', 'Growth']
  
  words.forEach((word) => {
    tl.to('.swap-text', {
      duration: 0.5,
      text: word,
      ease: 'none',
    }).to({}, { duration: 1.5 }) // Pause
  })
})
```

#### Magnetic Button Effect
```typescript
// components/ui/MagneticWrapper.tsx
'use client'

import { useRef, ReactNode } from 'react'
import gsap from 'gsap'

export default function MagneticWrapper({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const x = (e.clientX - left - width / 2) * 0.3
    const y = (e.clientY - top - height / 2) * 0.3
    
    gsap.to(ref.current, { x, y, duration: 0.3, ease: 'power2.out' })
  }

  const handleMouseLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {children}
    </div>
  )
}
```

---

## Pro Tips (Critical for Production Quality)

### 1. Font Loading — Prevent FOUT & Layout Shifts

The intro animation relies heavily on precise text width calculations. If fonts aren't loaded before animations start, the "text swap" and "green box reveal" calculations will break.

**Solution: Use FontFaceObserver**

```bash
npm install fontfaceobserver
```

```typescript
// lib/fontLoader.ts
import FontFaceObserver from 'fontfaceobserver'

export const loadFonts = async (): Promise<boolean> => {
  const jakarta = new FontFaceObserver('Plus Jakarta Sans')
  const jakartaBold = new FontFaceObserver('Plus Jakarta Sans', { weight: 700 })
  
  try {
    await Promise.all([
      jakarta.load(null, 5000),  // 5 second timeout
      jakartaBold.load(null, 5000),
    ])
    document.documentElement.classList.add('fonts-loaded')
    return true
  } catch (error) {
    console.warn('Font loading failed, using fallback')
    document.documentElement.classList.add('fonts-failed')
    return false
  }
}
```

```typescript
// app/layout.tsx — Block intro animation until fonts ready
'use client'

import { useEffect, useState } from 'react'
import { loadFonts } from '@/lib/fontLoader'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    loadFonts().then(() => setFontsReady(true))
  }, [])

  return (
    <html lang="en" className={fontsReady ? 'ready' : 'loading'}>
      <body>
        {/* Show preloader until fonts ready */}
        {!fontsReady && <Preloader />}
        <div style={{ visibility: fontsReady ? 'visible' : 'hidden' }}>
          {children}
        </div>
      </body>
    </html>
  )
}
```

```css
/* Only start animations after fonts loaded */
html.loading * {
  animation-play-state: paused !important;
}

html.ready .hero-heading {
  animation-play-state: running;
}
```

---

### 2. Mobile Responsiveness — Disable Horizontal Scroll

Horizontal scroll is a poor UX on mobile. Disable it completely and stack cards vertically.

```typescript
// hooks/useMediaQuery.ts
import { useState, useEffect } from 'react'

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

export const useIsMobile = () => useMediaQuery('(max-width: 768px)')
```

```typescript
// components/sections/Services.tsx — Conditional horizontal scroll
'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '@/hooks/useMediaQuery'

export default function Services() {
  const containerRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  useGSAP(() => {
    // CRITICAL: Skip horizontal scroll on mobile
    if (isMobile || !trackRef.current) return

    const totalWidth = trackRef.current.scrollWidth - window.innerWidth

    const scrollTween = gsap.to(trackRef.current, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })

    // Cleanup on unmount or when switching to mobile
    return () => {
      scrollTween.scrollTrigger?.kill()
      scrollTween.kill()
    }
  }, { scope: containerRef, dependencies: [isMobile] })

  return (
    <section ref={containerRef} className="relative bg-bone overflow-hidden">
      {/* Desktop: Horizontal scroll */}
      {/* Mobile: Vertical stack */}
      <div
        ref={trackRef}
        className={`
          ${isMobile 
            ? 'flex flex-col gap-6 px-6 py-20' 
            : 'flex items-center gap-8 px-12 py-32 min-h-screen'
          }
        `}
      >
        {services.map((service) => (
          <ServiceCard 
            key={service.title} 
            service={service} 
            isMobile={isMobile}
          />
        ))}
      </div>
    </section>
  )
}
```

---

### 3. Performance Optimization — GPU Acceleration

This site has heavy gradients, WebGL, and large images. Without GPU offloading, you'll get jank.

#### Use `will-change` strategically

```css
/* Apply ONLY to elements that will animate */
.service-card,
.parallax-image,
.horizontal-track {
  will-change: transform;
}

/* IMPORTANT: Remove will-change after animation completes */
.animation-complete {
  will-change: auto;
}
```

```typescript
// Remove will-change after ScrollTrigger animation ends
ScrollTrigger.create({
  trigger: '.service-card',
  onLeave: (self) => {
    self.trigger.style.willChange = 'auto'
  },
  onEnterBack: (self) => {
    self.trigger.style.willChange = 'transform'
  },
})
```

#### Force GPU layer for smooth scrolling elements

```css
/* Force compositing layer */
.horizontal-track {
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

#### Image optimization checklist

```typescript
// next.config.js
module.exports = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
}
```

```typescript
// Always use next/image with explicit dimensions
import Image from 'next/image'

<Image
  src="/work/project-1.webp"
  alt="Project"
  width={800}
  height={600}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,/9j/4AAQ..." // Generate with plaiceholder
  loading="lazy"
/>
```

---

### 4. Text Swap Animation — Zero Layout Shift (CLS)

The "Bigger Budgets → Texture" text swap must be pixel-perfect. Don't just replace text — it causes layout shifts.

**Solution: Pre-render both strings, toggle visibility**

```typescript
// components/animations/TextSwap.tsx
'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

interface TextSwapProps {
  originalText: string
  swapText: string
  highlightColor?: string
}

export default function TextSwap({ 
  originalText, 
  swapText, 
  highlightColor = '#4FFFB0' 
}: TextSwapProps) {
  const containerRef = useRef<HTMLSpanElement>(null)
  const originalRef = useRef<HTMLSpanElement>(null)
  const swapRef = useRef<HTMLSpanElement>(null)
  const maskRef = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    if (!containerRef.current || !originalRef.current || !swapRef.current || !maskRef.current) return

    // Get the width of the original text for the mask
    const originalWidth = originalRef.current.offsetWidth
    const swapWidth = swapRef.current.offsetWidth

    // Set initial states
    gsap.set(swapRef.current, { opacity: 0 })
    gsap.set(maskRef.current, { 
      width: 0,
      backgroundColor: highlightColor,
    })

    // Create the swap timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    })

    tl
      // Step 1: Expand the colored mask over original text
      .to(maskRef.current, {
        width: originalWidth + 20, // padding
        duration: 0.4,
        ease: 'power2.inOut',
      })
      // Step 2: At peak coverage, swap visibility (ZERO layout shift)
      .set(originalRef.current, { opacity: 0 })
      .set(swapRef.current, { opacity: 1 })
      // Step 3: Adjust mask width to new text
      .to(maskRef.current, {
        width: swapWidth + 20,
        duration: 0.1,
        ease: 'none',
      })
      // Step 4: Collapse mask to reveal new text
      .to(maskRef.current, {
        width: 0,
        duration: 0.4,
        ease: 'power2.inOut',
      })

  }, { scope: containerRef })

  return (
    <span ref={containerRef} className="relative inline-block">
      {/* Colored mask overlay */}
      <span
        ref={maskRef}
        className="absolute top-0 left-0 h-full z-10 rounded-sm"
        style={{ 
          backgroundColor: highlightColor,
          transform: 'translateX(-10px)', // offset for padding
        }}
      />
      
      {/* Original text (visible initially) */}
      <span ref={originalRef} className="relative z-0">
        {originalText}
      </span>
      
      {/* Swap text (hidden initially, same position) */}
      <span 
        ref={swapRef} 
        className="absolute left-0 top-0 z-0 whitespace-nowrap"
        style={{ opacity: 0 }}
      >
        {swapText}
      </span>
    </span>
  )
}
```

**Usage in Hero:**

```tsx
<h1 className="hero-heading text-display text-charcoal">
  We turn{' '}
  <TextSwap 
    originalText="bigger budgets" 
    swapText="small ideas" 
    highlightColor="#4FFFB0"
  />
  {' '}into growth
</h1>
```

---

### 5. SPA Architecture — Scroll as Timeline

Think of the entire site as a **video timeline** where the scroll position is the playhead.

```typescript
// lib/scrollTimeline.ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Master timeline approach:
 * Every section is a "scene" in the timeline
 * Scroll position = current frame
 */
export const createMasterTimeline = () => {
  const master = gsap.timeline()

  // Scene 1: Hero intro (0% - 15% of scroll)
  master.add(createHeroScene(), 'hero')

  // Scene 2: Services horizontal scroll (15% - 45%)
  master.add(createServicesScene(), 'services')

  // Scene 3: Work showcase (45% - 70%)
  master.add(createWorkScene(), 'work')

  // Scene 4: Testimonials (70% - 85%)
  master.add(createTestimonialsScene(), 'testimonials')

  // Scene 5: CTA (85% - 100%)
  master.add(createCTAScene(), 'cta')

  return master
}

// Utility: Get scroll progress as percentage
export const getScrollProgress = (): number => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  return scrollTop / docHeight
}

// Utility: Jump to specific scene
export const scrollToScene = (scene: string) => {
  const triggers = ScrollTrigger.getAll()
  const target = triggers.find(t => t.vars.id === scene)
  if (target) {
    gsap.to(window, {
      scrollTo: target.start,
      duration: 1.5,
      ease: 'power3.inOut',
    })
  }
}
```

---

## Performance Checklist

### Images
- [ ] Convert all images to WebP/AVIF format
- [ ] Use `next/image` with proper sizing and lazy loading
- [ ] Implement blur placeholders for large images
- [ ] Set explicit width/height to prevent CLS

### Animations
- [ ] Use `will-change` sparingly and remove after animation
- [ ] Prefer `transform` and `opacity` for animations (GPU accelerated)
- [ ] Kill ScrollTriggers on component unmount
- [ ] Use `gsap.context()` for proper cleanup
- [ ] Add `translateZ(0)` to force GPU compositing on scroll elements

### Code Splitting
- [ ] Lazy load below-fold sections
- [ ] Dynamic import heavy components (Three.js)
- [ ] Use `next/dynamic` for client-only components

### Fonts
- [ ] Self-host fonts in `/public/fonts`
- [ ] Use `font-display: swap`
- [ ] Subset fonts to only needed characters
- [ ] **Block animations until fonts loaded (FontFaceObserver)**

### Mobile
- [ ] **Disable horizontal scroll on mobile (< 768px)**
- [ ] Stack cards vertically on mobile
- [ ] Reduce animation complexity on mobile
- [ ] Test touch gestures with Lenis

---

## Deployment Notes

### Recommended Hosting
- **Vercel** (optimal for Next.js)
- Configure `next.config.js` for image optimization
- Enable ISR for dynamic pages

### Environment Variables
```env
NEXT_PUBLIC_SITE_URL=https://texturesoftware.com
```

---

## Quick Reference Commands

```bash
# Development
npm run dev

# Build
npm run build

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

---

## Resources

- [GSAP Documentation](https://gsap.com/docs/v3/)
- [ScrollTrigger Guide](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [Lenis GitHub](https://github.com/darkroomengineering/lenis)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

*Last updated: January 2026*
*Project: Texture Software Digital Agency Website*
