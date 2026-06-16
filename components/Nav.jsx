'use client'

import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Scope a Project', href: '#scope', cta: true },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const overlayRef = useRef(null)
  const linksRef = useRef([])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      )
      gsap.fromTo(
        linksRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.4, stagger: 0.08,
          ease: 'power3.out'
        }
      )
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full h-16 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(248,246,242,0.95)] backdrop-blur-[12px]'
            : 'bg-transparent'
        }`}
      >
        <button
          onClick={scrollToTop}
          className="font-accent text-lg text-accent"
        >
          Oracule
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-xs tracking-[0.08em] uppercase transition-colors duration-200 ${
                link.cta
                  ? 'text-accent'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-5 h-[1.5px] bg-text-primary" />
          <span className="block w-5 h-[1.5px] bg-text-primary" />
          <span className="block w-5 h-[1.5px] bg-text-primary" />
        </button>
      </nav>

      {menuOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center"
        >
          <button
            className="absolute top-6 right-6 text-2xl text-text-primary"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            X
          </button>

          <div className="flex flex-col items-center gap-8">
            {links.map((link, i) => (
              <a
                key={link.label}
                ref={(el) => { linksRef.current[i] = el }}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`font-accent text-4xl ${
                  link.cta ? 'text-accent' : 'text-text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
