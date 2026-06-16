'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import SectionLabel from './ui/SectionLabel'
import AnimatedText from './ui/AnimatedText'

const PLACEHOLDER_SVG = (
  <div className="flex items-center justify-center w-full h-full">
    <svg
      viewBox="0 0 400 400"
      className="w-64 h-64 md:w-80 md:h-80 opacity-20"
      style={{ animation: 'spin 60s linear infinite' }}
    >
      <circle cx="200" cy="150" r="80" fill="none" stroke="#1B3A5C" strokeWidth="1" />
      <circle cx="150" cy="250" r="80" fill="none" stroke="#1B3A5C" strokeWidth="1" />
      <circle cx="250" cy="250" r="80" fill="none" stroke="#1B3A5C" strokeWidth="1" />
    </svg>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
)

export default function Hero() {
  const sectionRef = useRef(null)
  const labelRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descriptionRef = useRef(null)
  const buttonsRef = useRef(null)
  const statsRef = useRef(null)
  const splineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
      tl.from(labelRef.current, { opacity: 0, y: 16 }, 0.1)
        .from(subtitleRef.current, { opacity: 0, y: 12 }, 0.5)
        .from(descriptionRef.current, { opacity: 0, y: 12 }, 0.6)
        .from(buttonsRef.current?.children, { opacity: 0, y: 12, stagger: 0.1 }, 0.7)
        .from(statsRef.current?.children, { opacity: 0, y: 8, stagger: 0.08 }, 0.9)
        .from(splineRef.current, { opacity: 0, scale: 0.9 }, 0.4)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center px-6 md:px-10 pt-16"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div ref={labelRef}>
            <SectionLabel>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-[#22C55E] rounded-full" />
                Available for projects
              </span>
            </SectionLabel>
          </div>

          <h1 ref={titleRef} className="font-accent text-[clamp(40px,6vw,72px)] text-text-primary leading-tight">
            <AnimatedText scrollTrigger={false} delay={0.2}>
              Agbalaya Adam
            </AnimatedText>
          </h1>

          <p ref={subtitleRef} className="text-lg text-text-muted font-primary">
            Frontend Developer
          </p>

          <p ref={descriptionRef} className="text-base text-text-muted leading-relaxed max-w-md font-primary">
            I build fast, considered web products for startups and businesses that need their digital presence to work as hard as they do.
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
            <a
              href="#scope"
              onClick={(e) => { e.preventDefault(); document.querySelector('#scope')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center justify-center px-7 py-4 bg-accent text-text-on-dark text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 transition-all duration-200 font-primary"
            >
              Scope a Project
            </a>
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="inline-flex items-center justify-center px-7 py-4 border border-accent text-accent text-xs uppercase tracking-[0.06em] rounded-lg hover:-translate-y-0.5 transition-all duration-200 font-primary"
            >
              View Work
            </a>
          </div>

          <div
            ref={statsRef}
            className="hidden md:flex gap-8 mt-4"
          >
            <div>
              <p className="font-accent text-2xl text-accent">10+</p>
              <p className="text-xs text-text-faint font-primary">Projects</p>
            </div>
            <div>
              <p className="font-accent text-2xl text-accent">1</p>
              <p className="text-xs text-text-faint font-primary">Years</p>
            </div>
            <div>
              <p className="font-accent text-2xl text-accent">5+</p>
              <p className="text-xs text-text-faint font-primary">Clients</p>
            </div>
          </div>
        </div>

        <div ref={splineRef} className="h-[40vh] md:h-full flex items-center justify-center">
          {PLACEHOLDER_SVG}
        </div>
      </div>
    </section>
  )
}
