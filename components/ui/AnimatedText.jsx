'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedText({ children, className = '', delay = 0, scrollTrigger = true }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let ctx
    const initAnimation = async () => {
      const Splitting = (await import('splitting')).default
      Splitting({ target: el, by: 'chars' })

      const chars = el.querySelectorAll('.char')
      if (!chars.length) return

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          delay,
          scrollTrigger: scrollTrigger ? {
            trigger: el,
            start: 'top 85%',
            once: true
          } : undefined
        })

        tl.from(chars, {
          opacity: 0,
          y: 32,
          rotateX: -20,
          stagger: 0.025,
          duration: 0.7,
          ease: 'power3.out'
        })
      }, el)
    }

    initAnimation()
    return () => { ctx?.revert() }
  }, [delay, scrollTrigger])

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  )
}
