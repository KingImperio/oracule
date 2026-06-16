'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from './ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(imgRef.current, {
        x: -32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
      gsap.from(textRef.current, {
        x: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('vanilla-tilt').then((mod) => {
        if (imgRef.current) mod.default.init(imgRef.current, { max: 6, speed: 300, glare: true, 'max-glare': 0.08 })
      })
    }
  }, [])

  return (
    <section id="about" ref={sectionRef} className="bg-surface-overlay py-30 md:py-[120px] px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div ref={imgRef} className="aspect-square overflow-hidden rounded-lg">
          <img src="https://picsum.photos/seed/portrait/600/600" alt="Portrait" className="w-full h-full object-cover" />
        </div>
        <div ref={textRef}>
          <SectionLabel>About</SectionLabel>
          <h2 className="font-accent text-4xl text-text-primary mb-6">I build with intention.</h2>
          <div className="text-base text-text-muted leading-relaxed space-y-4 font-primary">
            <p>
              I started building things on the web out of curiosity and never stopped. What began with static pages became web apps, then full products. I care about how things feel when you use them, not just how they work.
            </p>
            <p>
              Every project is an opportunity to make something that respects the user's time and attention. I look for work where craft and purpose align.
            </p>
          </div>
          <div className="flex gap-8 mt-8">
            <div>
              <p className="font-accent text-2xl text-accent">Lagos, NG</p>
              <p className="text-xs text-text-faint">Location</p>
            </div>
            <div>
              <p className="font-accent text-2xl text-accent">Self-taught</p>
              <p className="text-xs text-text-faint">Path</p>
            </div>
            <div>
              <p className="font-accent text-2xl text-accent">Remote-ready</p>
              <p className="text-xs text-text-faint">Availability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
