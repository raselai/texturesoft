'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: 'Fintech Dashboard',
    category: 'Web Development',
    description: 'A comprehensive financial analytics platform with real-time data visualization.',
    image: '/images/Projects/Web-Development.png',
    color: 'bg-mint/10',
  },
  {
    title: 'E-Commerce App',
    category: 'App Development',
    description: 'Cross-platform shopping experience with AR try-on features.',
    image: '/images/Projects/App-development.png',
    color: 'bg-lavender/20',
  },
  {
    title: 'AI Chatbot Platform',
    category: 'AI Solutions',
    description: 'Intelligent customer service automation with natural language processing.',
    image: '/images/Projects/AI-chatbot.png',
    color: 'bg-cyan/10',
  },
  {
    title: 'AI Agents',
    category: 'AI Solutions',
    description: 'Autonomous agents that streamline workflows and handle complex tasks.',
    image: '/images/Projects/AI-Agents.png',
    color: 'bg-mint/10',
  },
]

export default function Work() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    let observer: IntersectionObserver | null = null

    const ctx = gsap.context(() => {
      // Header animation
      gsap.from('.work-header', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      })

      // Project cards (slide up when section enters view)
      const cards = gsap.utils.toArray<HTMLElement>('.project-card')
      gsap.set(cards, { opacity: 0, y: 120 })
      let hasPlayed = false
      const playCards = () => {
        if (hasPlayed) return
        hasPlayed = true
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 1.6,
          stagger: 0.25,
          ease: 'power3.out',
        })
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) playCards()
        },
        { threshold: 0.2 }
      )

      if (containerRef.current) observer.observe(containerRef.current)

      // Parallax effect on images
      const images = gsap.utils.toArray<HTMLElement>('.project-image')
      images.forEach((img) => {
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
      })
    }, containerRef)

    return () => {
      ctx.revert()
      if (observer && containerRef.current) {
        observer.unobserve(containerRef.current)
        observer.disconnect()
      }
      observer = null
    }
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative bg-dark py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="work-header text-center mb-16 md:mb-24">
          <p className="text-sm font-medium text-white/50 uppercase tracking-wider mb-4">
            Our Work
          </p>
          <h2 className="text-heading text-white mb-6">
            Projects that{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint to-cyan">
              deliver results
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            We&apos;ve partnered with startups and enterprises to create digital
            experiences that drive growth.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={cn(
                'project-card group relative overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]'
              )}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                <div
                  className="project-image absolute inset-0 bg-center bg-cover bg-no-repeat"
                  style={{
                    backgroundImage: `url(${project.image})`,
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6 md:p-7 bg-[#9EFF00]">
                <h3 className="text-lg md:text-xl font-semibold text-slate-800 mb-3 text-center">
                  {project.title}
                </h3>
                <p className="text-slate-700 text-sm md:text-base leading-relaxed text-center max-h-0 opacity-0 translate-y-2 overflow-hidden transition-all duration-300 group-hover:max-h-32 group-hover:opacity-100 group-hover:translate-y-0">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 md:mt-16">
          <button className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-colors">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  )
}
