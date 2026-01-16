# ScrollTrigger Pinning Fix Plan

## Problem
ScrollTrigger `pin: true` is not working for the Hero section background when using Lenis smooth scroll.

## Root Cause Analysis
Based on official GSAP documentation research:

1. **Missing `scrollerProxy()`** - Official method to integrate third-party smooth scroll libraries
2. **Hook timing mismatch** - Lenis uses `useEffect`, Hero uses `useLayoutEffect`
3. **Incomplete cleanup** - GSAP ticker callback not removed on unmount
4. **Possible CSS conflict** - Ancestor `transform` or `will-change` breaks `position: fixed`

## Fix Order (Test After Each Step)

### Step 1: Check Ancestor CSS
**File:** `app/globals.css`, component hierarchy

**Issue:** From GSAP docs:
> "If you notice odd behavior while pinning, you probably have a `transform` or `will-change` on an ancestor element which breaks `position: fixed` behavior"

**Action:**
- Inspect DOM hierarchy of pinned element
- Check for `transform`, `will-change`, `filter`, or `perspective` on ancestors
- Remove or relocate any conflicting CSS

---

### Step 2: Add scrollerProxy() Setup
**File:** `components/animations/LenisProvider.tsx`

**Current Code (Missing proxy):**
```typescript
lenis.on('scroll', ScrollTrigger.update)
```

**Required Code:**
```typescript
ScrollTrigger.scrollerProxy(document.body, {
  scrollTop(value) {
    if (arguments.length) {
      lenis.scrollTo(value, { immediate: true })
    }
    return lenis.scroll
  },
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight
    }
  },
  pinType: document.body.style.transform ? "transform" : "fixed"
})

lenis.on('scroll', ScrollTrigger.update)
```

---

### Step 3: Switch to useGSAP Hook
**File:** `components/sections/Hero.tsx`

**Current Code:**
```typescript
import { useLayoutEffect } from 'react'

useLayoutEffect(() => {
  // ScrollTrigger.create(...)
}, [isMobile])
```

**Required Code:**
```typescript
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

useGSAP(() => {
  if (isMobile) return

  ScrollTrigger.create({
    trigger: bgRef.current,
    pin: true,
    start: 'top top',
    endTrigger: contentRef.current,
    end: 'bottom bottom',
    pinSpacing: false,
    anticipatePin: 1,  // Added in Step 5
  })
}, {
  scope: containerRef,
  dependencies: [isMobile]
})
```

---

### Step 4: Add ScrollTrigger.refresh()
**File:** `components/animations/LenisProvider.tsx`

**Add after Lenis initialization:**
```typescript
// After scrollerProxy and lenis.on('scroll', ...)
ScrollTrigger.refresh()
```

---

### Step 5: Add anticipatePin
**File:** `components/sections/Hero.tsx`

**Add to ScrollTrigger config:**
```typescript
ScrollTrigger.create({
  // ...existing config
  anticipatePin: 1,  // Prevents visual flash on rapid scroll
})
```

---

### Step 6: Fix Ticker Cleanup
**File:** `components/animations/LenisProvider.tsx`

**Current Code (Broken cleanup):**
```typescript
gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})

return () => {
  lenis.destroy()
  // Missing: ticker removal
}
```

**Required Code:**
```typescript
const rafCallback = (time: number) => {
  lenis.raf(time * 1000)
}

gsap.ticker.add(rafCallback)

return () => {
  gsap.ticker.remove(rafCallback)  // Now properly removed
  lenis.destroy()
  document.documentElement.classList.remove('lenis')
}
```

---

### Step 7: Test
After implementing all fixes:
1. Verify Hero background stays pinned while scrolling
2. Verify content scrolls over the pinned background
3. Test on different viewport sizes
4. Test rapid scrolling (anticipatePin should prevent flash)
5. Check browser DevTools for any console errors

---

## References
- [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [scrollerProxy() Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/static.scrollerProxy())
- [GSAP React Guide](https://gsap.com/resources/React)
- [Lenis GitHub](https://github.com/darkroomengineering/lenis)

---

## Files to Modify
1. `components/animations/LenisProvider.tsx` - Steps 2, 4, 6
2. `components/sections/Hero.tsx` - Steps 3, 5
3. `app/globals.css` - Step 1 (if needed)
