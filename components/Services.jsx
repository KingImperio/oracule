'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from './ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Frontend Development',
    description: 'UI implementation, component systems, performance optimization, responsive design.',
    tags: ['React', 'Next.js', 'Tailwind', 'GSAP'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="10" height="16" rx="1" />
        <rect x="18" y="4" width="10" height="24" rx="1" />
      </svg>
    ),
  },
  {
    title: 'Full-Stack Development',
    description: 'End-to-end product builds, API design, database architecture, deployment.',
    tags: ['Node.js', 'Supabase', 'PostgreSQL', 'Vercel'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="4" y1="8" x2="28" y2="8" />
        <line x1="4" y1="16" x2="28" y2="16" />
        <line x1="4" y1="24" x2="28" y2="24" />
      </svg>
    ),
  },
  {
    title: 'AI Integration',
    description: 'LLM-powered features, RAG systems, agent workflows, AI product development.',
    tags: ['Anthropic', 'NVIDIA NIM', 'LangChain', 'Vectors'],
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#1B3A5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="8" r="3" />
        <circle cx="8" cy="22" r="3" />
        <circle cx="24" cy="22" r="3" />
        <line x1="14" y1="11" x2="10" y2="19" />
        <line x1="18" y1="11" x2="22" y2="19" />
      </svg>
    ),
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.from(cardsRef.current, {
      y: 20,
      opacity: 0,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
      },
    })
  }, [])

  return (
    <section id="services" ref={sectionRef} className="bg-surface-raised py-30 md:py-[120px] px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>Services</SectionLabel>
        <h2 className="font-accent text-4xl md:text-5xl text-text-primary mb-12">What I do.</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <article
              key={service.title}
              ref={(el) => { cardsRef.current[i] = el }}
              className="bg-surface-overlay border border-surface-border rounded-lg p-7 group hover:-translate-y-0.5 hover:border-[rgba(27,58,92,0.2)] hover:border-l-[3px] hover:border-l-accent transition-all duration-250"
            >
              <div className="mb-5">{service.icon}</div>
              <h3 className="text-lg font-medium text-text-primary font-primary">{service.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed mt-2 font-primary">{service.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {service.tags.map((tag) => (
                  <span key={tag} className="bg-surface-overlay text-text-muted text-xs px-2.5 py-1.5 rounded font-primary">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="#scope"
                onClick={(e) => { e.preventDefault(); document.querySelector('#scope')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="inline-block text-sm text-accent mt-5 font-primary"
              >
                Let us talk →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
