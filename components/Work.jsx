'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from './ui/SectionLabel'
import AnimatedText from './ui/AnimatedText'
import useGsap from '../hooks/useGsap'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { title: 'Candor', description: 'A judgment-free space for candid peer feedback in remote teams.', tags: ['React', 'Node.js', 'WebSocket'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Lens', description: 'Real-time token usage and cost monitor for multi-agent AI workflows.', tags: ['Node.js', 'Ink', 'Proxy', 'SQLite'], liveUrl: null, githubUrl: 'https://github.com/KingImperio/lens' },
  { title: 'Strand', description: 'Collaborative writing environment with version tracking for distributed teams.', tags: ['Next.js', 'Supabase', 'TipTap'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Kurs', description: 'Course platform with interactive code exercises and progress tracking.', tags: ['React', 'Express', 'PostgreSQL'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Vox', description: 'Voice-enabled note-taking app with real-time transcription.', tags: ['Next.js', 'WebRTC', 'AI'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Chroma', description: 'Design system manager with live component previews and export.', tags: ['React', 'Tailwind', 'Storybook'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Inkwell', description: 'Minimal writing app with focus mode and markdown export.', tags: ['React', 'LocalFirst', 'PWA'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Vital', description: 'Health metrics dashboard aggregating data from wearable devices.', tags: ['Next.js', 'D3', 'API'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Interval', description: 'Time-blocking calendar for deep work scheduling.', tags: ['React', 'Node.js', 'PostgreSQL'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Cipher', description: 'End-to-end encrypted messaging with zero-knowledge architecture.', tags: ['React', 'Crypto', 'WebSocket'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Skye', description: 'Weather visualization app with beautiful animated maps.', tags: ['React', 'D3', 'Mapbox'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Folio', description: 'Minimal portfolio builder for developers in a single config file.', tags: ['Next.js', 'MDX', 'Tailwind'], liveUrl: null, githubUrl: 'https://github.com/KingImperio' },
  { title: 'Oracule', description: 'Agency storefront with AI-powered project scoping.', tags: ['Next.js', 'NVIDIA NIM', 'GSAP', 'Spline'], liveUrl: 'https://oracule.dev', githubUrl: 'https://github.com/KingImperio/oracule' },
]

export default function Work() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('vanilla-tilt').then((mod) => {
        const VanillaTilt = mod.default
        cardsRef.current.forEach((el) => {
          if (el) VanillaTilt.init(el, { max: 4, speed: 400, glare: false })
        })
      })
    }
  }, [])

  const section = useGsap(() => {
    gsap.from(cardsRef.current, {
      y: 24,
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
    <section
      id="work"
      ref={section}
      className="bg-surface-base py-30 md:py-[120px] px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <SectionLabel>Selected Work</SectionLabel>
        <h2 className="font-accent text-4xl md:text-5xl text-text-primary mb-12">
          <AnimatedText>Things I have built.</AnimatedText>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <article
              key={project.title}
              ref={(el) => { cardsRef.current[i] = el }}
              className="bg-surface-raised border border-surface-border rounded-lg overflow-hidden group"
            >
              <div className="h-60 overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${project.title.toLowerCase()}/600/240`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium text-text-primary font-primary">{project.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed mt-1 font-primary">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-surface-overlay text-text-muted text-xs px-2.5 py-1.5 rounded font-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent font-primary"
                    >
                      Live
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent font-primary"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
