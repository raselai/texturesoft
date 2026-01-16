# Texture Software Website - Implementation Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Layout Components](#layout-components)
5. [Homepage Sections](#homepage-sections)
6. [Animation System](#animation-system)
7. [Components Reference](#components-reference)
8. [Styling System](#styling-system)
9. [Development Commands](#development-commands)

---

## Project Overview

**Texture Software** is a high-end "scrollytelling" digital agency website featuring:
- Buttery-smooth scroll animations
- Horizontal scroll sections
- WebGL aurora mesh gradient background
- Premium "Clean Tech" aesthetic
- Fully responsive design

**Location**: `E:\Desktop 1\TextureSoft\texture-website`

---

## Tech Stack

### Core Framework
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.1 | React framework with App Router, SSR, SSG |
| React | 19.2.3 | UI library |
| TypeScript | ^5.x | Type safety |

### Animation Libraries
| Technology | Version | Purpose |
|------------|---------|---------|
| GSAP | 3.14.2 | Timeline-based animations, ScrollTrigger |
| @gsap/react | 2.1.2 | React integration for GSAP |
| Lenis | 1.3.17 | Smooth scroll with momentum |

### 3D/WebGL
| Technology | Version | Purpose |
|------------|---------|---------|
| Three.js | 0.182.0 | WebGL rendering engine |
| @react-three/fiber | 9.5.0 | React renderer for Three.js |
| @react-three/drei | 10.7.7 | Useful helpers for R3F |

### Styling
| Technology | Version | Purpose |
|------------|---------|---------|
| Tailwind CSS | 4.x | Utility-first CSS framework |
| clsx | 2.1.1 | Conditional class names |
| tailwind-merge | 3.4.0 | Merge Tailwind classes without conflicts |

### Fonts
| Font | Source | Weights |
|------|--------|---------|
| Plus Jakarta Sans | Google Fonts | 400, 500, 600, 700 |

---

## Project Structure

```
texture-website/
├── app/
│   ├── layout.tsx              # Root layout with font, metadata, providers
│   ├── page.tsx                # Homepage - assembles all sections
│   ├── globals.css             # Global styles, CSS variables, Tailwind config
│   └── favicon.ico
│
├── components/
│   ├── animations/
│   │   ├── LenisProvider.tsx   # Smooth scroll provider
│   │   └── TextSplitter.tsx    # Character/word animation component
│   │
│   ├── layout/
│   │   ├── Navigation.tsx      # Fixed header with scroll awareness
│   │   └── Footer.tsx          # Site footer with links
│   │
│   ├── sections/
│   │   ├── Hero.tsx            # Hero with Aurora background
│   │   ├── Services.tsx        # Horizontal scroll cards
│   │   ├── Work.tsx            # Project showcase grid
│   │   ├── Process.tsx         # Timeline/steps section
│   │   ├── Testimonials.tsx    # Marquee testimonials
│   │   └── CTA.tsx             # Call-to-action section
│   │
│   ├── three/
│   │   └── AuroraBackground.tsx # WebGL mesh gradient shader
│   │
│   ├── ui/
│   │   └── MagneticWrapper.tsx # Magnetic hover effect
│   │
│   └── providers/
│       └── Providers.tsx       # Client-side providers wrapper
│
├── hooks/
│   └── useMediaQuery.ts        # Responsive breakpoint hooks
│
├── lib/
│   ├── animations.ts           # GSAP presets and utilities
│   └── utils.ts                # Helper functions (cn)
│
├── public/
│   ├── fonts/                  # Self-hosted fonts (if needed)
│   └── images/                 # Static images
│
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration (v4 uses CSS)
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

---

## Layout Components

These components appear on every page and wrap the main content.

### Navigation (Fixed Header)
**File**: `components/layout/Navigation.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Logo | Gradient icon "T" + "Texture" text |
| Nav Links | Services, Work, About, Contact |
| CTA Button | "Get Quote" with magnetic effect |
| Mobile Menu | Hamburger with animated lines |

**Text Content**:
- Brand: "Texture"
- Links: "Services", "Work", "About", "Contact"
- CTA: "Get Quote"

**Behavior**:
- Transparent on top, white/blur when scrolled past 50px
- Mobile menu slides down on hamburger click
- Underline animation on link hover

**Animation**:
```typescript
// Entrance animation
gsap.from(navRef.current, {
  yPercent: -100,
  opacity: 0,
  duration: 1,
  ease: 'expo.out',
  delay: 0.5,
})
```

---

### Footer
**File**: `components/layout/Footer.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Brand Column | Logo, tagline, social icons |
| Services Links | 5 service links |
| Company Links | 5 company links |
| Newsletter | Email input + subscribe button |
| Bottom Bar | Copyright + legal links |

**Link Columns**:

**Services**:
- Web Development
- App Development
- AI Solutions
- Content Creation
- Digital Marketing

**Company**:
- About Us
- Our Work
- Careers
- Blog
- Contact

**Social**:
- Twitter
- LinkedIn
- Instagram
- Dribbble

**Footer Text**:
```
Tagline: "We craft digital experiences that convert. Your success is our code."
Copyright: "© 2025 Texture Software. All rights reserved."
Legal Links: "Privacy Policy", "Terms of Service"
Newsletter CTA: "Stay Updated" + "Join" button
```

---

## Homepage Sections

The homepage consists of **6 scrollable sections** in the following order:

### 1. Hero Section
**File**: `components/sections/Hero.tsx`

**Elements**:
| Element | Type | Content |
|---------|------|---------|
| Badge | Pill with pulse dot | "Digital Excellence Studio" |
| Heading Line 1 | H1 | "We craft digital" |
| Heading Line 2 | H1 | "experiences that **convert**" |
| Description | Paragraph | "From stunning websites to AI-powered solutions..." |
| Primary CTA | Button | "Start Your Project" |
| Secondary CTA | Button | "View Our Work" |
| Scroll Indicator | Animated element | Bouncing dot in rounded rectangle |

**Text Content**:
```
Badge: "Digital Excellence Studio"

Heading:
"We craft digital
experiences that convert"

Description:
"From stunning websites to AI-powered solutions, we transform your
vision into digital reality. Your success is our code."

Buttons:
- "Start Your Project"
- "View Our Work"
```

**Background**: Aurora WebGL gradient (see AuroraBackground component)

**Animation Timeline**:
```typescript
const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

tl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.8, delay: 0.3 })
  .from('.hero-heading .line', { yPercent: 100, duration: 1.2, stagger: 0.1 }, '-=0.4')
  .from('.hero-description', { opacity: 0, y: 30, duration: 1 }, '-=0.8')
  .from('.hero-cta', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
  .from('.scroll-indicator', { opacity: 0, y: -10, duration: 0.6 }, '-=0.4')
```

---

### 2. Services Section (Horizontal Scroll)
**File**: `components/sections/Services.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Section Header | "What We Do" label + "Our Services" heading |
| Service Cards (5) | Cards with icon, title, description, CTA |

**Service Cards Content**:

| # | Title | Description | Color | Icon |
|---|-------|-------------|-------|------|
| 1 | Web Development | "Custom websites and web applications built with modern frameworks. Blazing fast, SEO-optimized, and conversion-focused." | `bg-mint/20` | Monitor SVG |
| 2 | App Development | "Native and cross-platform mobile applications that deliver seamless experiences across iOS and Android." | `bg-lavender/30` | Phone SVG |
| 3 | AI Solutions | "Intelligent automation and machine learning integration. From chatbots to predictive analytics." | `bg-cyan/20` | Robot/Brain SVG |
| 4 | Content Creation | "Engaging digital content that tells your brand story. Video, graphics, copy, and social media that captivates." | `bg-card-yellow/40` | Video SVG |
| 5 | Digital Marketing | "Data-driven strategies to grow your online presence. SEO, PPC, email marketing, and conversion optimization." | `bg-card-purple/40` | Chart SVG |

Each card has: "Learn More →" button

**Behavior**:
- **Desktop**: Horizontal scroll with pinned container
- **Mobile**: Vertical stack with staggered fade-in

**Animation (Desktop)**:
```typescript
// Horizontal scroll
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

// Card scale-in as they enter view
gsap.from(card, {
  opacity: 0.5,
  scale: 0.95,
  scrollTrigger: {
    trigger: card,
    containerAnimation: scrollTween,
    start: 'left 90%',
    end: 'left 50%',
    scrub: true,
  },
})
```

**Animation (Mobile)**:
```typescript
gsap.from('.service-card', {
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.15,
  ease: 'expo.out',
  scrollTrigger: {
    trigger: containerRef.current,
    start: 'top 70%',
  },
})
```

---

### 3. Work Section (Project Showcase)
**File**: `components/sections/Work.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Section Header | "Our Work" label + heading + description |
| Project Cards (3) | Image, category tag, title, description |
| View All Button | "View All Projects" |

**Text Content**:
```
Label: "Our Work"
Heading: "Projects that deliver results"
Description: "We've partnered with startups and enterprises to create
digital experiences that drive growth."
```

**Project Cards**:

| # | Title | Category | Description | Color |
|---|-------|----------|-------------|-------|
| 1 | Fintech Dashboard | Web Development | "A comprehensive financial analytics platform with real-time data visualization." | `bg-mint/10` |
| 2 | E-Commerce App | App Development | "Cross-platform shopping experience with AR try-on features." | `bg-lavender/20` |
| 3 | AI Chatbot Platform | AI Solutions | "Intelligent customer service automation with natural language processing." | `bg-cyan/10` |

**Background**: Dark (`bg-dark` / `#111111`)

**Animation**:
```typescript
// Header fade in
gsap.from('.work-header', {
  opacity: 0,
  y: 30,
  duration: 0.8,
  ease: 'expo.out',
  scrollTrigger: { trigger: containerRef.current, start: 'top 80%' },
})

// Cards stagger
gsap.from('.project-card', {
  opacity: 0,
  y: 80,
  duration: 1,
  stagger: 0.2,
  ease: 'expo.out',
  scrollTrigger: { trigger: '.projects-grid', start: 'top 75%' },
})

// Parallax on images
gsap.to(img, {
  yPercent: -15,
  ease: 'none',
  scrollTrigger: {
    trigger: img.parentElement,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
})
```

---

### 4. Process Section (Timeline)
**File**: `components/sections/Process.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Section Header | "How We Work" label + heading + description |
| Process Steps (5) | Number badge, title, description |
| Center Timeline | Vertical line with dots (desktop) |

**Text Content**:
```
Label: "How We Work"
Heading: "Our proven process"
Description: "A structured approach that delivers consistent results.
Every project follows our battle-tested methodology."
```

**Process Steps**:

| Step | Title | Description | Color |
|------|-------|-------------|-------|
| 01 | Discovery | "We dive deep into your business, audience, and goals. Understanding your vision is the foundation of everything we build." | `bg-mint/20` |
| 02 | Strategy | "We craft a tailored digital strategy that aligns with your objectives. Every decision is backed by data and industry insights." | `bg-lavender/20` |
| 03 | Design | "Our designers create stunning visuals that captivate your audience. User experience is at the heart of every pixel." | `bg-cyan/20` |
| 04 | Development | "Clean, efficient code brings your project to life. We build for performance, scalability, and maintainability." | `bg-card-yellow/30` |
| 05 | Launch & Grow | "We don't just launch and leave. Continuous optimization and support ensure your digital presence keeps growing." | `bg-card-purple/30` |

**Layout**: Alternating left/right on desktop, stacked on mobile

**Animation**:
```typescript
// Steps slide in from alternating sides
gsap.from(step, {
  opacity: 0,
  x: index % 2 === 0 ? -50 : 50,
  duration: 0.8,
  ease: 'expo.out',
  scrollTrigger: { trigger: step, start: 'top 80%' },
})

// Progress line scale animation
gsap.from(line, {
  scaleY: 0,
  transformOrigin: 'top',
  duration: 0.6,
  ease: 'power2.out',
  scrollTrigger: { trigger: step, start: 'top 70%' },
})
```

---

### 5. Testimonials Section (Marquee)
**File**: `components/sections/Testimonials.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Section Header | "Testimonials" label + heading |
| Marquee | Auto-scrolling testimonial cards |
| Stats Grid | 4 key metrics |

**Text Content**:
```
Label: "Testimonials"
Heading: "What our clients say"
```

**Testimonial Cards**:

| Author | Role | Quote |
|--------|------|-------|
| Sarah Chen | CEO, TechFlow | "Texture transformed our online presence completely. Our conversion rate increased by 340% within the first quarter." |
| Marcus Johnson | Founder, GrowthLab | "The team's attention to detail and creative solutions exceeded our expectations. They're true partners in our success." |
| Emily Rodriguez | CMO, ScaleUp | "Working with Texture felt like having an in-house team that truly understood our vision. Exceptional work." |
| David Kim | Product Lead, AppVenture | "From concept to launch, the process was seamless. Our app now has over 500K downloads." |

**Stats**:

| Value | Label |
|-------|-------|
| 150+ | Projects Delivered |
| 98% | Client Satisfaction |
| 50+ | Team Members |
| 10+ | Years Experience |

**Background**: `bg-bone-warm` (`#F5F5F0`)

**Animation**:
```typescript
// Infinite marquee scroll
gsap.to(marqueeContent, {
  xPercent: -50,
  ease: 'none',
  duration: 30,
  repeat: -1,
})
```

---

### 6. CTA Section (Call to Action)
**File**: `components/sections/CTA.tsx`

**Elements**:
| Element | Description |
|---------|-------------|
| Floating Shapes | 3 blurred gradient circles |
| Badge | "Ready to start?" with pulse |
| Heading | Main CTA headline |
| Description | Supporting text |
| Primary CTA | "Schedule a Call" button |
| Secondary CTA | Email button |
| Response Time | Small text note |

**Text Content**:
```
Badge: "Ready to start?"

Heading: "Let's build something extraordinary"

Description: "Whether you're launching a startup or scaling an enterprise,
we're here to turn your vision into reality. Let's talk."

Primary CTA: "Schedule a Call"
Secondary CTA: "hello@texture.software"
Response Note: "We typically respond within 24 hours"
```

**Background**: Dark (`bg-charcoal` / `#111111`)

**Animation**:
```typescript
// Staggered content reveal
gsap.from('.cta-content > *', {
  opacity: 0,
  y: 40,
  duration: 0.8,
  stagger: 0.15,
  ease: 'expo.out',
  scrollTrigger: { trigger: containerRef.current, start: 'top 75%' },
})

// Floating shapes - continuous animation
gsap.to('.floating-shape-1', {
  y: -20,
  rotation: 5,
  duration: 4,
  ease: 'sine.inOut',
  repeat: -1,
  yoyo: true,
})
```

---

## Animation System

### Lenis Smooth Scroll
**File**: `components/animations/LenisProvider.tsx`

Lenis provides butter-smooth scrolling with momentum. Configuration:

```typescript
const lenis = new Lenis({
  duration: 1.2,                    // Scroll duration
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),  // Expo easing
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
})

// Sync with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```

### GSAP Presets
**File**: `lib/animations.ts`

```typescript
// Default configuration
export const defaultEase = 'expo.out'
export const defaultDuration = 1.2

// Reusable animations
export const fadeInUp = (target, delay = 0) => {
  return gsap.fromTo(target,
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 1, ease: defaultEase, delay }
  )
}

export const staggerFadeInUp = (targets, stagger = 0.1) => {
  return gsap.fromTo(targets,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, ease: defaultEase, stagger }
  )
}

export const textReveal = (target) => {
  return gsap.fromTo(target,
    { yPercent: 100 },
    { yPercent: 0, duration: 1.2, ease: 'expo.out' }
  )
}
```

### ScrollTrigger Patterns

**Pattern 1: Fade In on Scroll**
```typescript
gsap.from('.element', {
  opacity: 0,
  y: 60,
  duration: 1,
  ease: 'expo.out',
  scrollTrigger: {
    trigger: '.element',
    start: 'top 80%',           // When top of element hits 80% of viewport
    toggleActions: 'play none none reverse',
  },
})
```

**Pattern 2: Horizontal Scroll (Pinned)**
```typescript
gsap.to(track, {
  x: -totalWidth,
  ease: 'none',
  scrollTrigger: {
    trigger: container,
    start: 'top top',
    end: () => `+=${totalWidth}`,
    pin: true,                   // Pin the container
    scrub: 1,                    // Smooth scrubbing
    invalidateOnRefresh: true,   // Recalculate on resize
    anticipatePin: 1,            // Prevent jump on pin
  },
})
```

**Pattern 3: Parallax**
```typescript
gsap.to('.image', {
  yPercent: -20,
  ease: 'none',
  scrollTrigger: {
    trigger: '.container',
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
  },
})
```

**Pattern 4: Infinite Marquee**
```typescript
gsap.to('.marquee-content', {
  xPercent: -50,                 // Move half (content is duplicated)
  ease: 'none',
  duration: 30,
  repeat: -1,                    // Infinite loop
})
```

### WebGL Aurora Background
**File**: `components/three/AuroraBackground.tsx`

Custom GLSL shader creating animated gradient blobs:

```glsl
// Fragment Shader
uniform float uTime;
varying vec2 vUv;

// Aurora colors
vec3 colorMint = vec3(0.0, 1.0, 0.64);      // #00FFA3
vec3 colorLavender = vec3(0.77, 0.77, 1.0); // #C4C4FF
vec3 colorCyan = vec3(0.43, 0.84, 0.98);    // #6DD5FA
vec3 bgColor = vec3(0.976, 0.976, 0.969);   // #F9F9F7

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.12;  // Slow animation

  // Animated blob positions using sin/cos
  float blob1 = smoothstep(0.45, 0.0, length(uv - vec2(
    0.25 + sin(t) * 0.2,
    0.7 + cos(t * 0.7) * 0.15
  )));

  // Mix colors based on blob values
  vec3 color = bgColor;
  color = mix(color, colorMint, blob1 * 0.35);
  // ... more blobs

  gl_FragColor = vec4(color, 1.0);
}
```

### Magnetic Button Effect
**File**: `components/ui/MagneticWrapper.tsx`

```typescript
const handleMouseMove = (e: React.MouseEvent) => {
  const { left, top, width, height } = ref.current.getBoundingClientRect()
  const x = (e.clientX - left - width / 2) * 0.3   // 30% strength
  const y = (e.clientY - top - height / 2) * 0.3

  gsap.to(ref.current, { x, y, duration: 0.3, ease: 'power2.out' })
}

const handleMouseLeave = () => {
  gsap.to(ref.current, {
    x: 0,
    y: 0,
    duration: 0.5,
    ease: 'elastic.out(1, 0.3)'   // Bouncy return
  })
}
```

---

## Components Reference

### LenisProvider
**Purpose**: Wraps app with smooth scroll functionality
**Location**: `components/animations/LenisProvider.tsx`
**Usage**: Wrapped in `Providers.tsx`, applied in `layout.tsx`

### TextSplitter
**Purpose**: Split text into chars/words for animation
**Props**:
- `children: string` - Text to split
- `type: 'chars' | 'words' | 'lines'` - Split type
- `animation: 'fadeUp' | 'reveal' | 'stagger'` - Animation preset
- `delay: number` - Animation delay
- `triggerOnScroll: boolean` - Use ScrollTrigger

### MagneticWrapper
**Purpose**: Add magnetic hover effect to buttons
**Props**:
- `children: ReactNode` - Element to wrap
- `strength: number` - Magnetic pull strength (default: 0.3)

### AuroraBackground
**Purpose**: WebGL animated gradient background
**Usage**: Dynamically imported in Hero section
**Note**: Uses `ssr: false` for client-only rendering

---

## Styling System

### Color Palette (CSS Variables)

```css
/* Backgrounds */
--bg-primary: #F9F9F7;        /* Bone - main background */
--bg-secondary: #F5F5F0;      /* Warm bone - sections */
--bg-dark: #111111;           /* Dark sections */

/* Aurora Gradient */
--accent-mint: #00FFA3;       /* Primary accent */
--accent-lavender: #C4C4FF;   /* Secondary accent */
--accent-cyan: #6DD5FA;       /* Tertiary accent */
--highlight-green: #4FFFB0;   /* Bright mint */

/* Text */
--text-primary: #111111;      /* Charcoal - headings */
--text-secondary: #4A4A4A;    /* Body text */
--text-muted: #717171;        /* Captions */
```

### Tailwind Theme Extensions

```css
/* In globals.css with @theme inline */
--color-bone: #F9F9F7;
--color-charcoal: #111111;
--color-mint: #00FFA3;
--color-mint-bright: #4FFFB0;
--color-lavender: #C4C4FF;
--color-cyan: #6DD5FA;
--color-card-yellow: #FDE68A;
--color-card-purple: #E9D5FF;
```

### Typography Classes

```css
.text-display {
  font-size: clamp(3rem, 8vw, 8rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.text-heading {
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
```

### Responsive Breakpoints

```typescript
// hooks/useMediaQuery.ts
useIsMobile()      // max-width: 767px
useIsTablet()      // 768px - 1023px
useIsDesktop()     // min-width: 1024px
```

---

## Development Commands

```bash
# Start development server
npm run dev
# → http://localhost:3000

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint

# Type check
npx tsc --noEmit
```

---

## Key Implementation Notes

### 1. Hydration Safety
- `useMediaQuery` returns `false` initially to prevent hydration mismatch
- Services section uses `mounted` state before rendering responsive layout
- AuroraBackground uses `dynamic()` with `ssr: false`

### 2. Performance Optimizations
- `will-change: transform` on animated elements
- `gpu-accelerated` class for compositing layer
- Lazy loading of WebGL with dynamic import
- `gsap.ticker.lagSmoothing(0)` for smoother animations

### 3. Mobile Handling
- Horizontal scroll disabled on mobile (< 768px)
- Cards stack vertically with fade-in animation
- Touch-optimized with `touchMultiplier: 2` in Lenis

### 4. Cleanup
- All GSAP animations use `gsap.context()` for proper cleanup
- `ctx.revert()` called in useEffect return
- ScrollTrigger instances killed on unmount

---

## Future Enhancements

1. **Font Loading** - Add FontFaceObserver to block animations until fonts ready
2. **Page Transitions** - GSAP-powered transitions between routes
3. **Additional Pages** - Services, Work, About, Contact pages
4. **CMS Integration** - Headless CMS for dynamic content
5. **Image Optimization** - Add actual images with blur placeholders

---

*Documentation generated: January 2026*
*Project: Texture Software Digital Agency Website*
